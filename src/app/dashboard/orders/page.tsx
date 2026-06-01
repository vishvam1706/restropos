"use client";
import { useState, useEffect } from "react";
import { Search, RefreshCw, Clock, ChevronDown, X as XIcon } from "lucide-react";
import { useStore } from "@/lib/store";
import type { OrderStatus } from "@/lib/store";
import { formatCurrency, formatTime } from "@/lib/utils";
import Head from "next/head";

const statusOptions: OrderStatus[] = ["pending", "preparing", "served", "ready", "out-for-delivery", "billed", "cancelled"];
const typeOptions = ["All", "dine-in", "takeaway", "delivery"];
const sourceOptions = ["All", "dine-in", "swiggy", "zomato", "takeaway", "delivery"];

const statusColors: Record<string, string> = {
  pending: "#EAB308", preparing: "#3B82F6", served: "#22C55E",
  billed: "#888", "out-for-delivery": "#FF6B2C", ready: "#A855F7", cancelled: "#EF4444"
};

const sourceIcons: Record<string, string> = {
  "dine-in": "🍽️", swiggy: "🟠", zomato: "🔴", takeaway: "📦", delivery: "🛵"
};

export default function OrdersPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { orders, updateOrderStatus, cancelOrder } = useStore();

  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  if (!mounted) return null;

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === "All" || o.status === statusFilter;
    const matchType = typeFilter === "All" || o.type === typeFilter;
    const matchSource = sourceFilter === "All" || o.source === sourceFilter;
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      (o.customer ?? "").toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchType && matchSource && matchSearch;
  });

  const counts = {
    pending: orders.filter((o) => o.status === "pending").length,
    preparing: orders.filter((o) => o.status === "preparing").length,
    "out-for-delivery": orders.filter((o) => o.status === "out-for-delivery").length,
    ready: orders.filter((o) => o.status === "ready").length,
  };

  const activeCount = orders.filter((o) => o.status !== "billed" && o.status !== "cancelled").length;

  return (
  <>
    <Head>
      <title>Orders - Admin Dashboard | RestroPOS</title>
      <meta name="description" content="Manage orders in the RestroPOS admin dashboard." />
      <meta property="og:title" content="Orders - RestroPOS" />
      <meta property="og:description" content="Admin orders page for RestroPOS." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://example.com/dashboard/orders" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Pending", count: counts.pending, color: "#EAB308" },
          { label: "Preparing", count: counts.preparing, color: "#3B82F6" },
          { label: "Out for Delivery", count: counts["out-for-delivery"], color: "#FF6B2C" },
          { label: "Ready", count: counts.ready, color: "#A855F7" },
        ].map((s) => (
          <button key={s.label} onClick={() => setStatusFilter(s.label === "Out for Delivery" ? "out-for-delivery" : s.label.toLowerCase())}
            style={{
              background: statusFilter === (s.label === "Out for Delivery" ? "out-for-delivery" : s.label.toLowerCase()) ? s.color + "22" : "var(--bg-card)",
              border: `1px solid ${statusFilter === (s.label === "Out for Delivery" ? "out-for-delivery" : s.label.toLowerCase()) ? s.color + "66" : "var(--border)"}`,
              borderRadius: 12, padding: "16px", cursor: "pointer", textAlign: "left", transition: "all 0.15s"
            }}>
            <p style={{ fontSize: 28, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.count}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</p>
          </button>
        ))}
      </div>

      {/* Filters bar */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
          <input placeholder="Search order ID or customer..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32, height: 36, fontSize: 13 }} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: 140, height: 36, fontSize: 13 }}>
          <option value="All">All Statuses</option>
          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ width: 130, height: 36, fontSize: 13 }}>
          {typeOptions.map((t) => <option key={t} value={t}>{t === "All" ? "All Types" : t}</option>)}
        </select>
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} style={{ width: 120, height: 36, fontSize: 13 }}>
          {sourceOptions.map((s) => <option key={s} value={s}>{s === "All" ? "All Sources" : s}</option>)}
        </select>
        <button onClick={() => { setStatusFilter("All"); setTypeFilter("All"); setSourceFilter("All"); setSearch(""); }}
          style={{ height: 36, padding: "0 14px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
          <RefreshCw size={13} /> Reset
        </button>
      </div>

      {/* Orders Table */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: 15 }}>Orders ({filtered.length})</h3>
          <span className="badge badge-orange">{activeCount} Active</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Source</th>
                <th>Type</th>
                <th>Customer / Table</th>
                <th>Items</th>
                <th>Total</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <>
                  <tr key={order.id}>
                    <td>
                      <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13 }}>{order.id}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: 14 }}>{sourceIcons[order.source] || "📋"} </span>
                      <span style={{ fontSize: 13, color: "var(--text-muted)", textTransform: "capitalize" }}>{order.source}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "capitalize" }}>{order.type}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: 13 }}>{order.customer ?? order.tableId ?? "—"}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{order.items.length} items</span>
                    </td>
                    <td>
                      <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "var(--orange)" }}>
                        {formatCurrency(order.total)}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                        <Clock size={11} /> {formatTime(new Date(order.createdAt))}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100,
                        background: (statusColors[order.status] || "#888") + "22",
                        color: statusColors[order.status] || "#888", textTransform: "capitalize"
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                        style={{ background: "none", border: "1px solid var(--border)", borderRadius: 6, padding: "4px 10px", cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}>
                        Details <ChevronDown size={12} style={{ transform: expandedOrder === order.id ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                      </button>
                    </td>
                  </tr>
                  {expandedOrder === order.id && (
                    <tr key={order.id + "-expanded"}>
                      <td colSpan={9} style={{ background: "var(--bg-card2)", padding: "0 20px 16px" }}>
                        <div style={{ paddingTop: 12 }}>
                          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Order Items</p>
                          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            {order.items.map((item) => (
                              <div key={item.itemId} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "8px 12px", background: "var(--bg-card)", borderRadius: 8 }}>
                                <span>{item.name} <span style={{ color: "var(--text-dim)" }}>×{item.qty}</span></span>
                                <span style={{ color: "var(--orange)", fontWeight: 600 }}>{formatCurrency(item.price * item.qty)}</span>
                              </div>
                            ))}
                          </div>
                          {/* Bill breakdown */}
                          <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: 12, color: "var(--text-muted)" }}>
                            <span>Subtotal: {formatCurrency(order.subtotal)}</span>
                            {order.discount > 0 && <span style={{ color: "var(--green)" }}>Discount: -{formatCurrency(order.discount)}</span>}
                            <span>GST: {formatCurrency(order.gst)}</span>
                            <span style={{ fontWeight: 700, color: "var(--orange)" }}>Total: {formatCurrency(order.total)}</span>
                          </div>
                          <div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center" }}>
                            {order.status !== "billed" && order.status !== "cancelled" && (
                              <>
                                <select
                                  value={order.status}
                                  onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                                  style={{ height: 32, fontSize: 12, width: 180 }}
                                >
                                  {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                                </select>
                                <button onClick={() => cancelOrder(order.id)} style={{
                                  height: 32, padding: "0 12px", borderRadius: 6,
                                  background: "var(--red-dim)", border: "1px solid var(--red)",
                                  cursor: "pointer", color: "var(--red)", fontSize: 12,
                                  display: "flex", alignItems: "center", gap: 4
                                }}>
                                  <XIcon size={12} /> Cancel Order
                                </button>
                              </>
                            )}
                            {order.status === "cancelled" && (
                              <span style={{ fontSize: 12, color: "var(--red)", fontWeight: 600 }}>❌ This order was cancelled</span>
                            )}
                            {order.status === "billed" && (
                              <span style={{ fontSize: 12, color: "var(--green)", fontWeight: 600 }}>✅ This order is completed</span>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} style={{ textAlign: "center", padding: "48px", color: "var(--text-dim)" }}>
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
  );
}
