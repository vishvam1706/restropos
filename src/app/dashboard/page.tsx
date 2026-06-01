"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  TrendingUp, ShoppingCart, Users, Zap, ArrowRight,
  AlertTriangle, CheckCircle
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

const COLORS = ["#FF6B2C", "#3B82F6", "#22C55E", "#EAB308", "#A855F7", "#EC4899"];

const statusColors: Record<string, string> = {
  pending: "#EAB308", preparing: "#3B82F6", served: "#22C55E",
  billed: "#888", "out-for-delivery": "#FF6B2C", ready: "#A855F7", cancelled: "#EF4444"
};

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { orders, inventory, tables, menuItems } = useStore();

  const today = new Date().toISOString().split("T")[0];

  const stats = useMemo(() => {
    const todayOrders = orders.filter(
      (o) => o.status !== "cancelled" && o.createdAt.startsWith(today)
    );
    const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
    const todayCount = todayOrders.length;
    const occupied = tables.filter((t) => t.status === "occupied").length;
    const pct = tables.length ? Math.round((occupied / tables.length) * 100) : 0;
    const avg = todayCount > 0 ? Math.round(todayRevenue / todayCount) : 0;
    return { todayRevenue, todayCount, occupied, pct, avg };
  }, [orders, tables, today]);

  const dailySalesData = useMemo(() => {
    const map: Record<string, { revenue: number; orders: number }> = {};
    const now = Date.now();
    for (const o of orders) {
      if (o.status === "cancelled") continue;
      const d = new Date(o.createdAt);
      if (now - d.getTime() > 7 * 86400000) continue;
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      if (!map[key]) map[key] = { revenue: 0, orders: 0 };
      map[key].revenue += o.total;
      map[key].orders += 1;
    }
    return Object.entries(map)
      .map(([date, v]) => ({ date, ...v }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [orders]);

  const categoryRevenueData = useMemo(() => {
    const lookup: Record<string, string> = {};
    menuItems.forEach((m) => { lookup[m.name] = m.category; });
    const map: Record<string, number> = {};
    let total = 0;
    for (const o of orders) {
      if (o.status === "cancelled") continue;
      for (const item of o.items) {
        const cat = lookup[item.name] || "Other";
        map[cat] = (map[cat] || 0) + item.price * item.qty;
        total += item.price * item.qty;
      }
    }
    return Object.entries(map)
      .map(([name, val]) => ({ name, value: total > 0 ? Math.round((val / total) * 100) : 0 }))
      .sort((a, b) => b.value - a.value);
  }, [orders, menuItems]);

  const activeOrders = useMemo(
    () => orders.filter((o) => !["billed", "cancelled"].includes(o.status)),
    [orders]
  );

  const lowStockItems = useMemo(
    () => inventory.filter((i) => i.stock <= i.minStock),
    [inventory]
  );

  if (!mounted) return null;

  const statCards = [
    { label: "Today's Revenue", value: formatCurrency(stats.todayRevenue), change: "+12.4%", icon: TrendingUp, color: "#FF6B2C" },
    { label: "Orders Today", value: String(stats.todayCount), change: "+8.2%", icon: ShoppingCart, color: "#3B82F6" },
    { label: "Tables Active", value: `${stats.occupied}/${tables.length}`, change: `${stats.pct}% occupied`, icon: Zap, color: "#22C55E" },
    { label: "Avg Order Value", value: formatCurrency(stats.avg), change: "+5.1%", icon: Users, color: "#EAB308" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Alerts */}
      {lowStockItems.length > 0 && (
        <div style={{ background: "var(--yellow-dim)", border: "1px solid var(--yellow)", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
          <AlertTriangle size={16} style={{ color: "var(--yellow)", flexShrink: 0 }} />
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <strong style={{ color: "var(--yellow)" }}>{lowStockItems.length} items</strong> are running low on stock —{" "}
            <Link href="/dashboard/inventory" style={{ color: "var(--yellow)", fontWeight: 600 }}>View Inventory</Link>
          </p>
        </div>
      )}

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {statCards.map((card) => (
          <div key={card.label} style={{
            background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20,
            transition: "border-color 0.2s"
          }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = card.color + "66")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: card.color + "22", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <card.icon size={18} style={{ color: card.color }} />
              </div>
              <span style={{ fontSize: 12, color: "var(--green)", fontWeight: 600 }}>{card.change}</span>
            </div>
            <p style={{ fontSize: 26, fontFamily: "Syne, sans-serif", fontWeight: 800, marginBottom: 2, color: card.color }}>{card.value}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{card.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* Revenue Chart */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 15, marginBottom: 2 }}>Revenue (Last 7 Days)</h3>
              <p style={{ color: "var(--text-dim)", fontSize: 12 }}>Daily sales trend</p>
            </div>
            <span className="badge badge-green">↑ 12.4% this week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="date" tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                formatter={(v: any) => [formatCurrency(Number(v || 0)), "Revenue"]}
              />
              <Line type="monotone" dataKey="revenue" stroke="#FF6B2C" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#FF6B2C" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, marginBottom: 4 }}>Revenue by Category</h3>
          <p style={{ color: "var(--text-dim)", fontSize: 12, marginBottom: 16 }}>Breakdown</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryRevenueData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {categoryRevenueData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} formatter={(v: any) => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 12 }}>
            {categoryRevenueData.slice(0, 6).map((item, i) => (
              <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name} {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Orders + Tables */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Live Orders */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15 }}>Live Orders</h3>
            <Link href="/dashboard/orders" style={{ fontSize: 12, color: "var(--orange)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
              View All <ArrowRight size={12} />
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {activeOrders.length === 0 && (
              <div style={{ textAlign: "center", padding: "24px 0", color: "var(--text-dim)" }}>
                <p style={{ fontSize: 13 }}>No active orders</p>
              </div>
            )}
            {activeOrders.slice(0, 5).map((order) => (
              <div key={order.id} style={{
                background: "var(--bg-card2)", borderRadius: 10, padding: "12px 14px",
                display: "flex", alignItems: "center", justifyContent: "space-between"
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{order.id}</span>
                    <span style={{ fontSize: 11, color: "var(--text-dim)" }}>{order.source}</span>
                  </div>
                  <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                    {order.items.length} items · {formatCurrency(order.total)}
                  </p>
                </div>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100,
                  background: (statusColors[order.status] || "#888") + "22",
                  color: statusColors[order.status] || "#888"
                }}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Table Status */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15 }}>Table Status</h3>
            <Link href="/dashboard/pos" style={{ fontSize: 12, color: "var(--orange)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
              Open POS <ArrowRight size={12} />
            </Link>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            {[
              { label: "Occupied", count: tables.filter((t) => t.status === "occupied").length, color: "#FF6B2C" },
              { label: "Available", count: tables.filter((t) => t.status === "available").length, color: "#22C55E" },
              { label: "Reserved", count: tables.filter((t) => t.status === "reserved").length, color: "#3B82F6" },
            ].map((s) => (
              <div key={s.label} style={{ flex: 1, background: s.color + "18", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
                <p style={{ fontSize: 22, fontFamily: "Syne, sans-serif", fontWeight: 700, color: s.color }}>{s.count}</p>
                <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.label}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {tables.map((table) => (
              <div key={table.id} style={{
                borderRadius: 8, padding: "8px 4px", textAlign: "center", cursor: "default",
                background: table.status === "occupied" ? "#FF6B2C22" : table.status === "reserved" ? "#3B82F622" : "#22C55E22",
                border: `1px solid ${table.status === "occupied" ? "#FF6B2C44" : table.status === "reserved" ? "#3B82F644" : "#22C55E44"}`,
              }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: table.status === "occupied" ? "var(--orange)" : table.status === "reserved" ? "var(--blue)" : "var(--green)" }}>
                  {table.id}
                </p>
                <p style={{ fontSize: 10, color: "var(--text-dim)" }}>{table.capacity}P</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions + Low Stock */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, marginBottom: 16 }}>Quick Actions</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "New Dine-in", href: "/dashboard/pos", color: "#FF6B2C", icon: "🍽️" },
              { label: "New Takeaway", href: "/dashboard/pos", color: "#3B82F6", icon: "📦" },
              { label: "Add Menu Item", href: "/dashboard/menu", color: "#22C55E", icon: "➕" },
              { label: "View Reports", href: "/dashboard/reports", color: "#EAB308", icon: "📊" },
            ].map((a) => (
              <Link key={a.label} href={a.href} style={{
                background: a.color + "18", border: `1px solid ${a.color}33`,
                borderRadius: 10, padding: "14px 12px",
                textDecoration: "none", display: "flex", alignItems: "center", gap: 10, transition: "all 0.2s"
              }}
                onMouseEnter={(e) => (e.currentTarget.style.background = a.color + "30")}
                onMouseLeave={(e) => (e.currentTarget.style.background = a.color + "18")}
              >
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: a.color }}>{a.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15 }}>Low Stock Alerts</h3>
            <Link href="/dashboard/inventory" style={{ fontSize: 12, color: "var(--orange)", textDecoration: "none" }}>View All</Link>
          </div>
          {lowStockItems.length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 0", color: "var(--text-dim)" }}>
              <CheckCircle size={32} style={{ color: "var(--green)", margin: "0 auto 8px" }} />
              <p style={{ fontSize: 13 }}>All items in stock</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {lowStockItems.map((item) => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--yellow-dim)", border: "1px solid #EAB30833", borderRadius: 8, padding: "10px 12px" }}>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</p>
                    <p style={{ fontSize: 11, color: "var(--text-muted)" }}>Min: {item.minStock} {item.unit}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--yellow)" }}>{item.stock} {item.unit}</p>
                    <p style={{ fontSize: 11, color: "var(--text-dim)" }}>in stock</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
