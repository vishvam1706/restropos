"use client";
import { use, useState, useEffect, useCallback } from "react";
import { Plus, Minus, ShoppingCart, CheckCircle, Clock, ChefHat, Utensils, Loader2, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  veg: boolean;
  image: string;
  available: boolean;
};

type CartItem = MenuItem & { qty: number };

type PageData = {
  table: { id: string; name: string; capacity: number; status: string; orderId?: string };
  menu: MenuItem[];
  categories: { id: string; name: string }[];
  restaurantName: string;
  taxRate: number;
};

type OrderStatus = "pending" | "preparing" | "ready" | "served" | "billed" | "cancelled";

const STATUS_CONFIG: Record<OrderStatus, { label: string; icon: React.ReactNode; color: string; desc: string }> = {
  pending: {
    label: "Order Received",
    icon: <Clock size={28} />,
    color: "#EAB308",
    desc: "Your order has been sent to the kitchen. Please wait a moment.",
  },
  preparing: {
    label: "Being Prepared",
    icon: <ChefHat size={28} />,
    color: "#3B82F6",
    desc: "Our chefs are cooking your food with love. Almost there!",
  },
  ready: {
    label: "Ready to Serve",
    icon: <CheckCircle size={28} />,
    color: "#A855F7",
    desc: "Your order is ready! Staff will bring it to your table shortly.",
  },
  served: {
    label: "Served",
    icon: <Utensils size={28} />,
    color: "#22C55E",
    desc: "Your food has been served. Enjoy your meal! 🍽️",
  },
  billed: {
    label: "Bill Generated",
    icon: <CheckCircle size={28} />,
    color: "#22C55E",
    desc: "Your bill has been generated. Thank you for dining with us!",
  },
  cancelled: {
    label: "Order Cancelled",
    icon: <X size={28} />,
    color: "#EF4444",
    desc: "This order has been cancelled. Please speak to staff for help.",
  },
};

const STATUS_ORDER: OrderStatus[] = ["pending", "preparing", "ready", "served"];

// ─── Component ────────────────────────────────────────────────────────────────
export default function CustomerOrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ tableId: string }>;
  searchParams: Promise<{ cafe?: string }>;
}) {
  const { tableId } = use(params);
  const { cafe: cafeId } = use(searchParams);

  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [placing, setPlacing] = useState(false);

  // Post-order tracking state
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [statusItems, setStatusItems] = useState<{ name: string; qty: number; price: number }[]>([]);

  // ── Load page data ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (!cafeId) {
      setError("Invalid QR code — missing cafe information.");
      setLoading(false);
      return;
    }
    fetch(`/api/order/${tableId}?cafe=${cafeId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setPageData(data);
      })
      .catch((e) => setError(e.message || "Failed to load menu."))
      .finally(() => setLoading(false));
  }, [tableId, cafeId]);

  // ── Order status polling ─────────────────────────────────────────────────────
  const pollStatus = useCallback(async (oid: string) => {
    if (!cafeId) return;
    try {
      const r = await fetch(`/api/order/status?orderId=${oid}&cafe=${cafeId}`);
      const data = await r.json();
      if (data.status) setOrderStatus(data.status as OrderStatus);
      if (data.items) setStatusItems(data.items);
    } catch { /* silent */ }
  }, [cafeId]);

  useEffect(() => {
    if (!orderId) return;
    pollStatus(orderId);
    const interval = setInterval(() => pollStatus(orderId), 8000); // poll every 8s
    return () => clearInterval(interval);
  }, [orderId, pollStatus]);

  // ── Cart helpers ─────────────────────────────────────────────────────────────
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const ex = prev.find((c) => c.id === item.id);
      if (ex) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((c) => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c)
           .filter((c) => c.qty > 0)
    );
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const taxRate = pageData?.taxRate ?? 5;
  const gst = Math.round(cartTotal * (taxRate / 100));
  const total = cartTotal + gst;
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ── Place order ──────────────────────────────────────────────────────────────
  const placeOrder = async () => {
    if (cart.length === 0 || !cafeId) return;
    setPlacing(true);
    try {
      const res = await fetch(`/api/order/${tableId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cafeId,
          items: cart.map((c) => ({ itemId: c.id, name: c.name, qty: c.qty, price: c.price })),
          subtotal: cartTotal,
          gst,
          total,
          customerName: customerName || undefined,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setOrderId(data.orderId);
      setOrderStatus("pending");
      setCart([]);
      setShowCart(false);
    } catch (e: any) {
      alert(e.message || "Failed to place order. Please ask staff for help.");
    } finally {
      setPlacing(false);
    }
  };

  // ── Filtered menu ────────────────────────────────────────────────────────────
  const filteredMenu = pageData?.menu.filter(
    (m) => selectedCategory === "All" || m.category === selectedCategory
  ) ?? [];

  // ── SCREENS ──────────────────────────────────────────────────────────────────

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (!pageData) return null;

  // ── ORDER PLACED — tracker screen ───────────────────────────────────────────
  if (orderId && orderStatus) {
    const cfg = STATUS_CONFIG[orderStatus] ?? STATUS_CONFIG.pending;
    const currentStep = STATUS_ORDER.indexOf(orderStatus);
    const isDone = orderStatus === "served" || orderStatus === "billed";
    const isCancelled = orderStatus === "cancelled";

    return (
      <PageShell restaurantName={pageData.restaurantName} tableName={pageData.table.name}>
        <div style={{ maxWidth: 480, margin: "0 auto", padding: "24px 16px" }}>
          {/* Status hero */}
          <div style={{
            background: "var(--bg-card)", border: `1px solid ${cfg.color}44`,
            borderRadius: 20, padding: "32px 24px", textAlign: "center", marginBottom: 20,
            boxShadow: `0 0 40px ${cfg.color}22`,
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: cfg.color + "22", border: `2px solid ${cfg.color}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px", color: cfg.color,
              animation: isDone || isCancelled ? "none" : "pulse-orange 2s infinite",
            }}>
              {cfg.icon}
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, color: cfg.color, marginBottom: 8 }}>
              {cfg.label}
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.6 }}>{cfg.desc}</p>
            <div style={{
              display: "inline-flex", gap: 6, marginTop: 14, padding: "6px 14px",
              background: "var(--bg-card2)", borderRadius: 100,
            }}>
              <span style={{ fontSize: 12, color: "var(--text-dim)" }}>Order</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--orange)", fontFamily: "Syne, sans-serif" }}>
                {orderId}
              </span>
            </div>
          </div>

          {/* Progress steps */}
          {!isCancelled && (
            <div style={{
              background: "var(--bg-card)", border: "1px solid var(--border)",
              borderRadius: 16, padding: "20px 24px", marginBottom: 20,
            }}>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 16, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Order Progress
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                {STATUS_ORDER.map((s, i) => {
                  const done = i <= currentStep;
                  const active = i === currentStep;
                  const sCfg = STATUS_CONFIG[s];
                  return (
                    <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                      {i < STATUS_ORDER.length - 1 && (
                        <div style={{
                          position: "absolute", top: 14, left: "50%", width: "100%", height: 2,
                          background: i < currentStep ? "var(--orange)" : "var(--border)",
                          transition: "background 0.5s",
                          zIndex: 0,
                        }} />
                      )}
                      <div style={{
                        width: 28, height: 28, borderRadius: "50%", zIndex: 1,
                        background: done ? "var(--orange)" : "var(--bg-card2)",
                        border: `2px solid ${done ? "var(--orange)" : "var(--border)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: active ? "0 0 12px var(--orange-glow)" : "none",
                        transition: "all 0.4s",
                      }}>
                        {done ? <CheckCircle size={14} color="white" /> : null}
                      </div>
                      <p style={{ fontSize: 10, marginTop: 6, color: done ? "var(--orange)" : "var(--text-dim)", fontWeight: done ? 600 : 400, textAlign: "center" }}>
                        {sCfg.label.split(" ")[0]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Items summary */}
          {statusItems.length > 0 && (
            <div style={{
              background: "var(--bg-card)", border: "1px solid var(--border)",
              borderRadius: 16, padding: "16px 20px",
            }}>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Your Order
              </p>
              {statusItems.map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < statusItems.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <span style={{ fontSize: 14 }}>{item.name} <span style={{ color: "var(--text-dim)" }}>×{item.qty}</span></span>
                  <span style={{ fontSize: 14, color: "var(--orange)", fontWeight: 600 }}>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
          )}

          <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-dim)", marginTop: 16 }}>
            Checking for updates automatically...
          </p>
        </div>
      </PageShell>
    );
  }

  // ── MENU ORDERING SCREEN ─────────────────────────────────────────────────────
  return (
    <PageShell restaurantName={pageData.restaurantName} tableName={pageData.table.name}>
      {/* Category Pills */}
      <div style={{ overflowX: "auto", padding: "0 16px 12px" }}>
        <div style={{ display: "flex", gap: 8, width: "max-content" }}>
          {["All", ...pageData.categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "8px 18px", borderRadius: 100, border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 600, fontFamily: "Syne, sans-serif",
                whiteSpace: "nowrap", transition: "all 0.2s",
                background: selectedCategory === cat ? "var(--orange)" : "var(--bg-card)",
                color: selectedCategory === cat ? "white" : "var(--text-muted)",
                boxShadow: selectedCategory === cat ? "0 4px 14px var(--orange-glow)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div style={{ padding: "0 16px", paddingBottom: 100 }}>
        {filteredMenu.length === 0 && (
          <div style={{ textAlign: "center", padding: "64px 0", color: "var(--text-dim)" }}>
            <p style={{ fontSize: 40, marginBottom: 8 }}>🍽️</p>
            <p>No items in this category</p>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {filteredMenu.map((item) => {
            const cartItem = cart.find((c) => c.id === item.id);
            return (
              <div
                key={item.id}
                style={{
                  background: cartItem ? "var(--bg-card)" : "var(--bg-card)",
                  border: cartItem ? "1px solid var(--orange-glow)" : "1px solid var(--border)",
                  borderRadius: 16, padding: 16, transition: "all 0.2s",
                  boxShadow: cartItem ? "0 0 20px var(--orange-dim)" : "none",
                }}
              >
                {/* Image + veg indicator */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span style={{ fontSize: 36 }}>{item.image}</span>
                  <span style={{
                    width: 12, height: 12, borderRadius: "50%", marginTop: 4,
                    background: item.veg ? "#22C55E" : "#EF4444",
                    border: `2px solid ${item.veg ? "#22C55E" : "#EF4444"}`,
                    boxShadow: `0 0 0 3px ${item.veg ? "#22c55e22" : "#ef444422"}`,
                    display: "block", flexShrink: 0,
                  }} />
                </div>

                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 4, lineHeight: 1.3 }}>{item.name}</p>
                <p style={{ fontSize: 11, color: "var(--text-dim)", marginBottom: 10 }}>{item.category}</p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16, color: "var(--orange)" }}>
                    ₹{item.price}
                  </span>
                  {cartItem ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: "var(--bg)", border: "1px solid var(--border)",
                          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                          color: "var(--text-muted)",
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: 15, fontWeight: 700, minWidth: 16, textAlign: "center" }}>{cartItem.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: "var(--orange)", border: "none",
                          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                          color: "white",
                        }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item)}
                      style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: "var(--orange)", border: "none",
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                        color: "white", transition: "all 0.2s",
                        boxShadow: "0 4px 12px var(--orange-glow)",
                      }}
                    >
                      <Plus size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          zIndex: 100, width: "calc(100% - 32px)", maxWidth: 440,
        }}>
          <button
            onClick={() => setShowCart(true)}
            style={{
              width: "100%", background: "var(--orange)", border: "none",
              borderRadius: 16, padding: "16px 20px", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              color: "white", boxShadow: "0 8px 32px var(--orange-glow)",
              animation: "fadeUp 0.3s ease forwards",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                background: "rgba(255,255,255,0.2)", borderRadius: 8,
                padding: "4px 10px", fontSize: 13, fontWeight: 700,
              }}>
                {cartCount}
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>View Cart</span>
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16 }}>₹{total}</span>
          </button>
        </div>
      )}

      {/* Cart Sheet */}
      {showCart && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "flex-end",
        }}
          onClick={() => setShowCart(false)}
        >
          <div
            style={{
              width: "100%", background: "var(--bg-card)",
              borderRadius: "24px 24px 0 0", padding: "24px 20px",
              maxHeight: "85vh", overflowY: "auto",
              animation: "fadeUp 0.3s ease forwards",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle */}
            <div style={{ width: 40, height: 4, borderRadius: 2, background: "var(--border-light)", margin: "0 auto 20px" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20 }}>Your Cart</h3>
              <button
                onClick={() => setShowCart(false)}
                style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "var(--text-muted)", fontSize: 13 }}
              >
                Close
              </button>
            </div>

            {/* Cart Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {cart.map((item) => (
                <div key={item.id} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: "var(--bg-card2)", borderRadius: 12, padding: "12px 14px",
                }}>
                  <span style={{ fontSize: 28 }}>{item.image}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</p>
                    <p style={{ fontSize: 13, color: "var(--orange)", fontWeight: 600 }}>₹{item.price} × {item.qty}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--bg)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: 15, fontWeight: 700, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--orange)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Customer name (optional) */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 6, display: "block" }}>Your Name (optional)</label>
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Rahul"
                style={{ height: 44, fontSize: 14 }}
              />
            </div>

            {/* Bill Summary */}
            <div style={{
              background: "var(--bg-card2)", borderRadius: 12, padding: "14px 16px", marginBottom: 16,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-muted)", marginBottom: 6 }}>
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-muted)", marginBottom: 10 }}>
                <span>GST ({taxRate}%)</span>
                <span>₹{gst}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: "var(--orange)", borderTop: "1px solid var(--border)", paddingTop: 10 }}>
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            {/* Place Order */}
            <button
              onClick={placeOrder}
              disabled={placing}
              style={{
                width: "100%", background: "var(--orange)", border: "none",
                borderRadius: 14, padding: "16px", cursor: placing ? "not-allowed" : "pointer",
                color: "white", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                opacity: placing ? 0.7 : 1, transition: "all 0.2s",
                boxShadow: "0 8px 24px var(--orange-glow)",
              }}
            >
              {placing ? <><Loader2 size={18} style={{ animation: "spin 0.8s linear infinite" }} /> Placing Order...</> : <>Place Order — ₹{total}</>}
            </button>
            <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-dim)", marginTop: 10 }}>
              No payment needed here — pay at the counter after your meal.
            </p>
          </div>
        </div>
      )}
    </PageShell>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PageShell({ restaurantName, tableName, children }: { restaurantName: string; tableName: string; children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "DM Sans, sans-serif" }}>
      {/* Header */}
      <header style={{
        background: "var(--bg-card)", borderBottom: "1px solid var(--border)",
        padding: "16px 20px", position: "sticky", top: 0, zIndex: 50,
      }}>
        <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, background: "var(--orange)", borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <ChefHat size={18} color="white" />
            </div>
            <div>
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16, lineHeight: 1.1 }}>{restaurantName}</p>
              <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Self Ordering Menu</p>
            </div>
          </div>
          <div style={{
            background: "var(--orange-dim)", border: "1px solid var(--orange-glow)",
            borderRadius: 10, padding: "6px 14px",
          }}>
            <p style={{ fontSize: 12, color: "var(--orange)", fontWeight: 700, fontFamily: "Syne, sans-serif" }}>{tableName}</p>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 480, margin: "0 auto", paddingTop: 16 }}>
        {children}
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <div style={{ width: 56, height: 56, background: "var(--orange)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <ChefHat size={28} color="white" />
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", color: "var(--text-muted)" }}>
        <Loader2 size={16} style={{ animation: "spin 0.8s linear infinite", color: "var(--orange)" }} />
        <span style={{ fontSize: 14 }}>Loading menu...</span>
      </div>
    </div>
  );
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 24, textAlign: "center" }}>
      <div style={{ fontSize: 48 }}>😕</div>
      <h2 style={{ fontFamily: "Syne, sans-serif", color: "var(--red)", fontSize: 20 }}>Oops!</h2>
      <p style={{ color: "var(--text-muted)", fontSize: 14, maxWidth: 300 }}>{message}</p>
      <p style={{ color: "var(--text-dim)", fontSize: 13 }}>Please scan the QR code again or ask a staff member for help.</p>
    </div>
  );
}
