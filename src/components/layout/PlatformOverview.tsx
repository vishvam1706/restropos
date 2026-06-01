// src/components/layout/PlatformOverview.tsx
"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

// Simple overview showing total restaurants, active subscriptions, revenue today, etc.
export default function PlatformOverview() {
  const { restaurants } = useStore(); // Assuming store has restaurants list
  const [todayRevenue, setTodayRevenue] = useState(0);

  useEffect(() => {
    // Calculate today revenue from orders across all restaurants (placeholder logic)
    // In real app you would fetch from an API; here we just set dummy 0.
    setTodayRevenue(0);
  }, []);

  return (
    <div style={{ padding: "24px", background: "var(--bg)" }}>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, color: "var(--text)" }}>Platform Overview</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 24 }}>
        <StatCard title="Restaurants" value={restaurants?.length ?? 0} />
        <StatCard title="Active Subscriptions" value={restaurants?.filter((r) => r.subscription_status === "active").length ?? 0} />
        <StatCard title="Today's Revenue" value={formatCurrency(todayRevenue)} />
        {/* Add more cards as needed */}
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number | string }) {
  return (
    <div style={{ background: "var(--bg-card2)", borderRadius: 12, padding: "16px", textAlign: "center" }}>
      <p style={{ fontSize: 14, color: "var(--text-muted)" }}>{title}</p>
      <p style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 600, color: "var(--orange)" }}>{value}</p>
    </div>
  );
}
