"use client";
import { useState, useEffect, useMemo } from "react";
import { TrendingUp, ShoppingCart, Users, Package, Download } from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

const COLORS = ["#FF6B2C", "#3B82F6", "#22C55E", "#EAB308", "#A855F7", "#EC4899"];

export default function ReportsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { orders, inventory, customers, employees, menuItems } = useStore();
  const [dateRange, setDateRange] = useState<"7d" | "30d" | "90d">("7d");

  const rangeDays = dateRange === "7d" ? 7 : dateRange === "30d" ? 30 : 90;

  const filteredOrders = useMemo(() => {
    const cutoff = Date.now() - rangeDays * 86400000;
    return orders.filter((o) => o.status !== "cancelled" && new Date(o.createdAt).getTime() >= cutoff);
  }, [orders, rangeDays]);

  const totalRevenue = useMemo(() => filteredOrders.reduce((s, o) => s + o.total, 0), [filteredOrders]);
  const totalOrders = filteredOrders.length;
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const categoryLookup = useMemo(() =>
    Object.fromEntries(menuItems.map((m) => [m.name, m.category])),
    [menuItems]
  );

  const dailySalesData = useMemo(() => {
    const map: Record<string, { revenue: number; orders: number }> = {};
    for (const o of filteredOrders) {
      const d = new Date(o.createdAt);
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      if (!map[key]) map[key] = { revenue: 0, orders: 0 };
      map[key].revenue += o.total;
      map[key].orders += 1;
    }
    return Object.entries(map)
      .map(([date, v]) => ({ date, ...v }))
      .sort((a, b) => new Date(a.date + " 2024").getTime() - new Date(b.date + " 2024").getTime());
  }, [filteredOrders]);

  const topItems = useMemo(() => {
    const map: Record<string, number> = {};
    for (const o of filteredOrders) {
      for (const item of o.items) {
        map[item.name] = (map[item.name] || 0) + item.qty;
      }
    }
    return Object.entries(map)
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);
  }, [filteredOrders]);

  const sourceData = useMemo(() => {
    const map: Record<string, { count: number; revenue: number }> = {};
    for (const o of filteredOrders) {
      const src = o.source || "dine-in";
      if (!map[src]) map[src] = { count: 0, revenue: 0 };
      map[src].count += 1;
      map[src].revenue += o.total;
    }
    return Object.entries(map)
      .map(([name, v]) => ({ name, ...v }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [filteredOrders]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    let total = 0;
    for (const o of filteredOrders) {
      for (const item of o.items) {
        const cat = categoryLookup[item.name] || "Other";
        const val = item.price * item.qty;
        map[cat] = (map[cat] || 0) + val;
        total += val;
      }
    }
    return Object.entries(map)
      .map(([name, val]) => ({ name, value: total > 0 ? Math.round((val / total) * 100) : 0, raw: val }))
      .sort((a, b) => b.value - a.value);
  }, [filteredOrders, categoryLookup]);

  const newCustomers = useMemo(() => {
    const cutoff = new Date(Date.now() - rangeDays * 86400000).toISOString().split("T")[0];
    return customers.filter((c) => c.lastVisit >= cutoff).length;
  }, [customers, rangeDays]);

  const inventoryValue = useMemo(() => inventory.reduce((s, i) => s + i.stock * i.cost, 0), [inventory]);
  const lowStockCount = useMemo(() => inventory.filter((i) => i.stock <= i.minStock).length, [inventory]);
  const outOfStockCount = useMemo(() => inventory.filter((i) => i.stock === 0).length, [inventory]);
  const activeEmployees = useMemo(() => employees.filter((e) => e.status === "active").length, [employees]);
  const totalPayroll = useMemo(() => employees.filter((e) => e.status === "active").reduce((s, e) => s + e.salary, 0), [employees]);

  if (!mounted) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button key={r} onClick={() => setDateRange(r)} style={{
              padding: "8px 18px", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              fontFamily: "Syne, sans-serif", transition: "all 0.2s",
              background: dateRange === r ? "var(--orange)" : "transparent",
              color: dateRange === r ? "white" : "var(--text-muted)",
            }}>{r === "7d" ? "7 Days" : r === "30d" ? "30 Days" : "90 Days"}</button>
          ))}
        </div>
        <button className="btn-ghost" style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => alert("Report downloaded!")}>
          <Download size={14} /> Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Total Revenue", value: formatCurrency(totalRevenue), color: "#FF6B2C", icon: TrendingUp },
          { label: "Total Orders", value: String(totalOrders), color: "#3B82F6", icon: ShoppingCart },
          { label: "Avg Order Value", value: formatCurrency(avgOrderValue), color: "#22C55E", icon: Users },
          { label: "Active Customers", value: String(newCustomers), color: "#A855F7", icon: Users },
        ].map((s) => (
          <div key={s.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: s.color + "22", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <p style={{ fontSize: 26, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color, marginBottom: 2 }}>{s.value}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
        <h3 style={{ fontSize: 15, marginBottom: 4 }}>Revenue Trend</h3>
        <p style={{ color: "var(--text-dim)", fontSize: 12, marginBottom: 20 }}>Daily revenue over selected period</p>
        <ResponsiveContainer width="100%" height={240}>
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

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Top Items */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, marginBottom: 4 }}>Top 5 Items (by qty sold)</h3>
          <p style={{ color: "var(--text-dim)", fontSize: 12, marginBottom: 20 }}>Most popular items</p>
          {topItems.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={topItems} layout="vertical" margin={{ left: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: "#999", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                <Tooltip contentStyle={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="qty" fill="#FF6B2C" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-dim)" }}>No sales data</div>
          )}
        </div>

        {/* Sales by Source */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, marginBottom: 4 }}>Sales by Source</h3>
          <p style={{ color: "var(--text-dim)", fontSize: 12, marginBottom: 20 }}>Revenue breakdown by channel</p>
          {sourceData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={sourceData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="revenue">
                    {sourceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} formatter={(v: any) => [formatCurrency(Number(v || 0)), "Revenue"]} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                {sourceData.map((s, i) => (
                  <div key={s.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS[i % COLORS.length] }} />
                      <span style={{ color: "var(--text-muted)", textTransform: "capitalize" }}>{s.name}</span>
                    </div>
                    <div style={{ display: "flex", gap: 12 }}>
                      <span style={{ color: "var(--text-dim)" }}>{s.count} orders</span>
                      <span style={{ fontWeight: 600, color: COLORS[i % COLORS.length] }}>{formatCurrency(s.revenue)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-dim)" }}>No source data</div>
          )}
        </div>
      </div>

      {/* Category Revenue + Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Category breakdown */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, marginBottom: 16 }}>Revenue by Category</h3>
          {categoryData.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {categoryData.map((cat, i) => (
                <div key={cat.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                    <span style={{ color: "var(--text-muted)" }}>{cat.name}</span>
                    <span style={{ fontWeight: 600, color: COLORS[i % COLORS.length] }}>{cat.value}% · {formatCurrency(cat.raw)}</span>
                  </div>
                  <div style={{ width: "100%", height: 6, borderRadius: 3, background: "var(--border)" }}>
                    <div style={{ width: `${cat.value}%`, height: "100%", borderRadius: 3, background: COLORS[i % COLORS.length], transition: "width 0.5s" }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-dim)" }}>No category data</div>
          )}
        </div>

        {/* Business Summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
            <h3 style={{ fontSize: 15, marginBottom: 14 }}>Inventory Summary</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#22C55E" }}>{formatCurrency(inventoryValue)}</p>
                <p style={{ fontSize: 11, color: "var(--text-dim)" }}>Total Value</p>
              </div>
              <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#EAB308" }}>{lowStockCount}</p>
                <p style={{ fontSize: 11, color: "var(--text-dim)" }}>Low Stock</p>
              </div>
              <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#EF4444" }}>{outOfStockCount}</p>
                <p style={{ fontSize: 11, color: "var(--text-dim)" }}>Out of Stock</p>
              </div>
            </div>
          </div>

          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
            <h3 style={{ fontSize: 15, marginBottom: 14 }}>Team Summary</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#3B82F6" }}>{activeEmployees}</p>
                <p style={{ fontSize: 11, color: "var(--text-dim)" }}>Active Staff</p>
              </div>
              <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#FF6B2C" }}>{formatCurrency(totalPayroll)}</p>
                <p style={{ fontSize: 11, color: "var(--text-dim)" }}>Monthly Payroll</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
