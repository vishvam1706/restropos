// src/components/layout/StripeBilling.tsx
"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Shield } from "lucide-react";

// Simple billing view showing current plan and allowing plan change (mock implementation)
export default function StripeBilling() {
  const { activeTenant } = useStore(); // assume store holds current tenant id
  const [plan, setPlan] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [price, setPrice] = useState<number>(0);

  useEffect(() => {
    if (!activeTenant) return;
    // Fetch plan details from API (placeholder – using fetch directly)
    fetch(`/api/billing/${activeTenant}/plan`)
      .then((res) => res.json())
      .then((data) => {
        setPlan(data.plan ?? "Free");
        setStatus(data.subscription_status ?? "canceled");
        setPrice(data.amount ? Number(data.amount) : 0);
      })
      .catch(() => {
        setPlan("Free");
        setStatus("canceled");
        setPrice(0);
      });
  }, [activeTenant]);

  const handleUpgrade = async () => {
    if (!activeTenant) return;
    // Simple upgrade mock – POST to same endpoint with new plan
    const newPlan = "Pro";
    const response = await fetch(`/api/billing/${activeTenant}/plan`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: newPlan, amount: 1999 }),
    });
    if (response.ok) {
      setPlan(newPlan);
      setStatus("active");
      setPrice(1999);
    }
  };

  return (
    <div style={{ padding: "24px", background: "var(--bg)" }}>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, color: "var(--text)" }}>Stripe Billing</h2>
      <div style={{ marginTop: 20 }}>
        <StatCard title="Current Plan" value={plan} />
        <StatCard title="Status" value={status} />
        <StatCard title="Monthly Amount" value={formatCurrency(price)} />
      </div>
      {status !== "active" && (
        <button
          onClick={handleUpgrade}
          style={{
            marginTop: 20,
            padding: "10px 20px",
            background: "var(--orange)",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Upgrade to Pro – {formatCurrency(1999)} / mo
        </button>
      )}
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div style={{ background: "var(--bg-card2)", borderRadius: 12, padding: "12px 16px", marginBottom: 12 }}>
      <p style={{ fontSize: 14, color: "var(--text-muted)" }}>{title}</p>
      <p style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 600, color: "var(--orange)" }}>{value}</p>
    </div>
  );
}
