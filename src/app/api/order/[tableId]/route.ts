import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Public API — no auth required. Used by the customer QR ordering page.
// GET /api/order/[tableId]?cafe=[restaurantId]

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ tableId: string }> }
) {
  const { tableId } = await params;
  const { searchParams } = new URL(request.url);
  const cafeId = searchParams.get("cafe");

  if (!cafeId) {
    return NextResponse.json({ error: "Missing cafe parameter" }, { status: 400 });
  }

  // ── OFFLINE FALLBACK (no Supabase keys) ─────────────────────────────────────
  if (!supabaseUrl || !supabaseAnonKey) {
    // Return seed data so the page still works in dev without Supabase
    const { menuItems, menuCategories, tables } = await import("@/lib/data");
    const table = tables.find((t) => t.id === tableId);
    return NextResponse.json({
      table: table ?? { id: tableId, name: `Table ${tableId}`, capacity: 4, status: "available" },
      menu: menuItems.filter((m) => m.available),
      categories: menuCategories,
      restaurantName: "Spice Garden",
      taxRate: 5,
    });
  }

  // ── SUPABASE PATH ────────────────────────────────────────────────────────────
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  try {
    // 1. Validate table belongs to this restaurant
    const { data: tableData, error: tableError } = await supabase
      .from("tables")
      .select("*")
      .eq("id", tableId)
      .eq("restaurant_id", cafeId)
      .single();

    if (tableError || !tableData) {
      return NextResponse.json({ error: "Table not found" }, { status: 404 });
    }

    // 2. Fetch restaurant settings (for name + tax rate)
    const { data: settings } = await supabase
      .from("settings")
      .select("restaurant_name, tax_rate")
      .eq("restaurant_id", cafeId)
      .single();

    // 3. Fetch menu categories
    const { data: categories } = await supabase
      .from("menu_categories")
      .select("*")
      .eq("restaurant_id", cafeId);

    // 4. Fetch available menu items
    const { data: menuItems } = await supabase
      .from("menu_items")
      .select("*")
      .eq("restaurant_id", cafeId)
      .eq("available", true);

    return NextResponse.json({
      table: {
        id: tableData.id,
        name: tableData.name,
        capacity: tableData.capacity,
        status: tableData.status,
        orderId: tableData.order_id,
      },
      menu: (menuItems || []).map((m) => ({
        id: m.id,
        name: m.name,
        category: m.category,
        price: Number(m.price),
        veg: m.veg,
        image: m.image,
        available: m.available,
      })),
      categories: (categories || []).map((c) => ({ id: c.id, name: c.name })),
      restaurantName: settings?.restaurant_name || "Our Restaurant",
      taxRate: Number(settings?.tax_rate || 5),
    });
  } catch (err) {
    console.error("Public order API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/order/[tableId] — place a new order from the customer QR page
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ tableId: string }> }
) {
  const { tableId } = await params;
  const body = await request.json();
  const { cafeId, items, subtotal, gst, total } = body;

  if (!cafeId || !items || items.length === 0) {
    return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
  }

  // Generate order ID
  const orderId = `ORD-QR-${Date.now()}`;

  // ── OFFLINE FALLBACK ─────────────────────────────────────────────────────────
  if (!supabaseUrl || !supabaseAnonKey) {
    // In offline mode, just echo back a confirmation (store not reachable from API)
    return NextResponse.json({ orderId, status: "pending" });
  }

  // ── SUPABASE PATH ────────────────────────────────────────────────────────────
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  try {
    // Insert order
    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      table_id: tableId,
      type: "dine-in",
      status: "pending",
      subtotal,
      gst,
      discount: 0,
      total,
      waiter: null,
      source: "qr-order",
      customer: body.customerName || null,
      restaurant_id: cafeId,
      created_at: new Date().toISOString(),
    });

    if (orderError) throw orderError;

    // Insert order items
    const orderItemsInsert = items.map((item: any) => ({
      order_id: orderId,
      item_id: item.itemId,
      name: item.name,
      qty: item.qty,
      price: item.price,
    }));

    const { error: itemsError } = await supabase.from("order_items").insert(orderItemsInsert);
    if (itemsError) throw itemsError;

    // Mark table as occupied
    await supabase
      .from("tables")
      .update({ status: "occupied", order_id: orderId })
      .eq("id", tableId)
      .eq("restaurant_id", cafeId);

    return NextResponse.json({ orderId, status: "pending" });
  } catch (err) {
    console.error("Order placement error:", err);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}

// GET status check: /api/order/[tableId]/status?orderId=ORD-QR-xxx&cafe=xxx
// Handled separately via a query param check in this same handler
