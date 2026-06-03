"use client";
import { useState, useEffect } from "react";
import { Plus, Minus, Trash2, Printer, Search, Tag, CheckCircle, X } from "lucide-react";
import { useStore } from "@/lib/store";
import type { OrderItem } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

type CartItem = { id: string; name: string; price: number; qty: number; veg: boolean };

export default function POSPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const {
    menuItems, menuCategories, tables, customers, settings,
    placeOrder,
  } = useStore();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway" | "delivery">("dine-in");
  const [selectedTable, setSelectedTable] = useState("");
  const [discount, setDiscount] = useState(0);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [kotPrinted, setKotPrinted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!mounted) return null;

  const filtered = menuItems.filter((item) => {
    const matchCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch && item.available;
  });

  const addToCart = (item: typeof menuItems[0]) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1, veg: item.veg }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const taxRate = settings?.taxRate ?? 5;
  const gst = Math.round(subtotal * (taxRate / 100));
  const discountAmt = Math.round(subtotal * (discount / 100));
  const total = subtotal + gst - discountAmt;

  const clearCart = () => {
    setCart([]);
    setKotPrinted(false);
    setDiscount(0);
    setSelectedTable("");
    setSelectedCustomerId("");
  };

  const buildOrderItems = (): OrderItem[] =>
    cart.map((c) => ({ itemId: c.id, name: c.name, qty: c.qty, price: c.price }));

  const customerName = customers.find((c) => c.id === selectedCustomerId)?.name;

  const handleKOT = () => {
    if (cart.length === 0) return;
    if (orderType === "dine-in" && !selectedTable) return;
    placeOrder({
      type: orderType,
      tableId: orderType === "dine-in" ? selectedTable : null,
      items: buildOrderItems(),
      subtotal,
      gst,
      discount: discountAmt,
      total,
      waiter: null,
      source: orderType === "dine-in" ? "dine-in" : orderType,
      status: "preparing",
      customerId: selectedCustomerId || null,
      customer: customerName,
    });
    setKotPrinted(true);
    // Trigger browser print for KOT
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleBill = () => {
    if (cart.length === 0) return;
    if (!kotPrinted) {
      // Direct billing without KOT
      placeOrder({
        type: orderType,
        tableId: orderType === "dine-in" ? selectedTable || null : null,
        items: buildOrderItems(),
        subtotal,
        gst,
        discount: discountAmt,
        total,
        waiter: null,
        source: orderType === "dine-in" ? "dine-in" : orderType,
        status: "billed",
        customerId: selectedCustomerId || null,
        customer: customerName,
      });
    }
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      clearCart();
    }, 2000);
  };

  const availableTables = tables.filter((t) => t.status === "available");

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20, height: "calc(100vh - 140px)" }}>
      {kotPrinted && (
        <div className="ticket-container no-print" style={{ position: "absolute", left: "-9999px", top: "-9999px" }}>
            <h2>KOT</h2>
            <p>Table: {selectedTable}</p>
            <p>Customer: {customerName}</p>
            <ul>
              {cart.map(item => (
                <li key={item.id}>{item.qty} x {item.name} - ₹{item.price * item.qty}</li>
              ))}
            </ul>
            <p>Total: ₹{total}</p>
          </div>
        )}
        {/* Success overlay */}
      {/* Success overlay */}
      {showSuccess && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.8)",
          zIndex: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 16,
        }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "#22C55E22",
            border: "3px solid var(--green)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "fadeUp 0.4s ease forwards",
          }}>
            <CheckCircle size={40} style={{ color: "var(--green)" }} />
          </div>
          <h2 style={{ fontSize: 24, fontFamily: "Syne, sans-serif", color: "var(--green)" }}>Order Placed!</h2>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Bill generated & inventory updated</p>
        </div>
      )}
      {/* LEFT: MENU */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
        {/* Order type + table + customer */}
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
            {(["dine-in", "takeaway", "delivery"] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setOrderType(t); setSelectedTable(""); }}
                style={{
                  padding: "8px 18px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "Syne, sans-serif",
                  transition: "all 0.2s",
                  textTransform: "capitalize",
                  background: orderType === t ? "var(--orange)" : "transparent",
                  color: orderType === t ? "white" : "var(--text-muted)",
                }}
              >
                {t}
              </button>
            ))}
          </div>
          {orderType === "dine-in" && (
            <select value={selectedTable} onChange={(e) => setSelectedTable(e.target.value)} style={{ width: 160, height: 38 }}>
              <option value="">Select Table</option>
              {availableTables.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.capacity} seats)
                </option>
              ))}
            </select>
          )}
          <select value={selectedCustomerId} onChange={(e) => setSelectedCustomerId(e.target.value)} style={{ width: 180, height: 38 }}>
            <option value="">Walk-in Customer</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.phone.slice(-4)})
              </option>
            ))}
          </select>
        </div>
        {/* Search */}
        <div style={{ position: "relative" }}>
          <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
          <input placeholder="Search menu items..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
        </div>
        {/* Category tabs */}
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
          {["All", ...menuCategories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "6px 14px",
                borderRadius: 100,
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "Syne, sans-serif",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
                background: selectedCategory === cat ? "var(--orange)" : "var(--bg-card)",
                color: selectedCategory === cat ? "white" : "var(--text-muted)",
                border: selectedCategory === cat ? "1px solid var(--orange)" : "1px solid var(--border)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Menu Items Grid */}
        <div style={{ flex: 1, overflowY: "auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, alignContent: "start" }}>
          {filtered.map((item) => {
            const inCart = cart.find((c) => c.id === item.id);
            return (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                style={{
                  background: inCart ? "var(--orange-dim)" : "var(--bg-card)",
                  border: inCart ? "1px solid var(--orange-glow)" : "1px solid var(--border)",
                  borderRadius: 12,
                  padding: "14px 12px",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!inCart) (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)";
                }}
                onMouseLeave={(e) => {
                  if (!inCart) (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                  <span style={{ fontSize: 22 }}>{item.image}</span>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      display: "block",
                      marginTop: 4,
                      flexShrink: 0,
                      background: item.veg ? "var(--green)" : "var(--red)",
                      border: `2px solid ${item.veg ? "var(--green)" : "var(--red)"}`,
                      boxShadow: `0 0 0 2px ${item.veg ? "#22c55e33" : "#ef444433"}`,
                    }}
                  />
                </div>
                <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 2, lineHeight: 1.3 }}>{item.name}</p>
                <p style={{ fontSize: 12, color: "var(--text-dim)" }}>{item.category}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                  <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "var(--orange)" }}>₹{item.price}</span>
                  {inCart && <span className="badge badge-orange" style={{ fontSize: 11, padding: "2px 8px" }}>×{inCart.qty}</span>}
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "48px 0", color: "var(--text-dim)" }}>
              <p style={{ fontSize: 32, marginBottom: 8 }}>🍽️</p>
              <p>No items found</p>
            </div>
          )}
        </div>
      </div>
      {/* RIGHT: CART / BILL */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Cart header */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ fontSize: 16 }}>Current Order</h3>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                style={{ background: "var(--red-dim)", border: "1px solid var(--red)", borderRadius: 6, padding: "4px 10px", color: "var(--red)", fontSize: 12, cursor: "pointer" }}
              >
                Clear
              </button>
            )}
          </div>
          {orderType === "dine-in" && selectedTable && (
            <p style={{ fontSize: 12, color: "var(--orange)", marginTop: 4 }}>📍 {selectedTable}</p>
          )}
          {selectedCustomerId && (
            <p style={{ fontSize: 12, color: "var(--blue)", marginTop: 2 }}>👤 {customerName}</p>
          )}
        </div>
        {/* Cart items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text-dim)" }}>
              <p style={{ fontSize: 40, marginBottom: 10 }}>🛒</p>
              <p style={{ fontSize: 14 }}>Cart is empty</p>
              <p style={{ fontSize: 12, marginTop: 4 }}>Click items from the menu</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--bg-card2)", borderRadius: 10, padding: "10px 12px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: item.veg ? "var(--green)" : "var(--red)", display: "block", flexShrink: 0 }} />
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</p>
                    </div>
                    <p style={{ fontSize: 12, color: "var(--orange)", marginTop: 2 }}>₹{item.price} × {item.qty} = <strong>₹{item.price * item.qty}</strong></p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      style={{ width: 26, height: 26, borderRadius: 6, background: "var(--bg)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ width: 20, textAlign: "center", fontSize: 13, fontWeight: 700 }}>{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      style={{ width: 26, height: 26, borderRadius: 6, background: "var(--orange)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Bill summary */}
        {cart.length > 0 && (
          <div style={{ borderTop: "1px solid var(--border)", padding: "16px 20px" }}>
            {/* Discount */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
                <Tag size={12} style={{ color: "var(--orange)" }} /> Discount (%)
              </label>
              <input type="number" min="0" max="100" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} placeholder="0" style={{ height: 34, fontSize: 13 }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--text-muted)" }}>
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discountAmt > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--green)" }}>
                  <span>Discount ({discount}%)</span>
                  <span>− {formatCurrency(discountAmt)}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--text-muted)" }}>
                <span>GST ({taxRate}%)</span>
                <span>{formatCurrency(gst)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: "var(--orange)", borderTop: "1px solid var(--border)", paddingTop: 10 }}>
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            {/* Action buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {!kotPrinted && (
                <button onClick={handleKOT} className="btn-ghost" style={{ justifyContent: "center", width: "100%" }}>
                  <Printer size={15} /> Print KOT
                </button>
              )}
              {kotPrinted && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", background: "var(--green-dim)", border: "1px solid var(--green)", borderRadius: 8, color: "var(--green)", fontSize: 13, fontWeight: 600 }}>
                  <CheckCircle size={14} /> KOT Sent to Kitchen
                </div>
              )}
              <button onClick={handleBill} className="btn-primary" style={{ justifyContent: "center", width: "100%", padding: "12px" }}>
                Generate Bill — {formatCurrency(total)}
              </button>
            </div>
            {/* Items count */}
            <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-dim)", marginTop: 10 }}>
              {cart.reduce((s, i) => s + i.qty, 0)} items · {cart.length} unique
            </p>
          </div>
        )}
      </div>
      {/* Print Area - hidden on screen, visible on print */}
      <div className="print-area" style={{ padding: 20 }}>
        <h2>Kitchen Order Ticket</h2>
        <p>Table: {selectedTable || "N/A"}</p>
        <p>Customer: {customerName || "Walk-in"}</p>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ borderBottom: "1px solid #000", textAlign: "left" }}>Qty</th>
              <th style={{ borderBottom: "1px solid #000", textAlign: "left" }}>Item</th>
              <th style={{ borderBottom: "1px solid #000", textAlign: "right" }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.qty}</td>
                <td>{item.name}</td>
                <td style={{ textAlign: "right" }}>{formatCurrency(item.price * item.qty)}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={2} style={{ borderTop: "1px solid #000", fontWeight: "bold" }}>Total</td>
              <td style={{ borderTop: "1px solid #000", textAlign: "right", fontWeight: "bold" }}>{formatCurrency(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <style jsx>{`
        @media print {
          .no-print, .btn, header, footer, nav, .print-area { display: block !important; }
          .print-area { display: block; }
          .no-print, .btn, header, footer, nav { display: none !important; }
          body, html { margin: 0; padding: 0; }
          @page { margin: 0; }
        }
        .print-area { display: none; }
      `}</style>
    </div>
  );
}
