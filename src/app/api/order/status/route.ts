import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Public API — poll order status by orderId
// GET /api/order/status?orderId=ORD-QR-xxx&cafe=restaurantId

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("orderId");
  const cafeId = searchParams.get("cafe");

  if (!orderId || !cafeId) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  // ── OFFLINE FALLBACK ─────────────────────────────────────────────────────────
  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({ status: "preparing", items: [] });
  }

  // ── SUPABASE PATH ────────────────────────────────────────────────────────────
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  try {
    const { data: order, error } = await supabase
      .from("orders")
      .select("status, id, created_at, order_items(*)")
      .eq("id", orderId)
      .eq("restaurant_id", cafeId)
      .single();

    if (error || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({
      orderId: order.id,
      status: order.status,
      createdAt: order.created_at,
      items: (order.order_items || []).map((oi: any) => ({
        name: oi.name,
        qty: oi.qty,
        price: oi.price,
      })),
    });
  } catch (err) {
    console.error("Order status API error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
