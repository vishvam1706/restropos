"use client";
import { usePathname } from "next/navigation";
import { Bell, Search, RefreshCw } from "lucide-react";
import { useStore } from "@/lib/store";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Overview of today's performance" },
  "/dashboard/pos": { title: "POS & Billing", subtitle: "Create and manage orders" },
  "/dashboard/orders": { title: "Orders", subtitle: "Track all incoming orders" },
  "/dashboard/menu": { title: "Menu Management", subtitle: "Manage items, categories and pricing" },
  "/dashboard/inventory": { title: "Inventory", subtitle: "Track stock levels and usage" },
  "/dashboard/reports": { title: "Reports & Analytics", subtitle: "Sales insights and trends" },
  "/dashboard/customers": { title: "Customers", subtitle: "CRM and loyalty management" },
  "/dashboard/employees": { title: "Employees", subtitle: "Staff and attendance management" },
  "/dashboard/settings": { title: "Settings", subtitle: "Configure your restaurant" },
  "/dashboard/admin": { title: "Admin Panel", subtitle: "SaaS platform management & tenant directory" },
};

export default function DashboardHeader() {
  const pathname = usePathname();
  const page = pageTitles[pathname] || { title: "Dashboard", subtitle: "" };
  const settings = useStore((s) => s.settings);
  const subscription = useStore((s) => s.subscription);

  const initialLetter = settings.restaurantName ? settings.restaurantName[0] : "S";

  return (
    <header style={{
      height: 64, borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", background: "var(--bg)", flexShrink: 0,
      position: "sticky", top: 0, zIndex: 30,
    }}>
      <div>
        <h1 style={{ fontSize: 18, fontFamily: "Syne, sans-serif", fontWeight: 700, lineHeight: 1 }}>{page.title}</h1>
        <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{page.subtitle}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ position: "relative" }}>
          <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
          <input placeholder="Search..." style={{ paddingLeft: 32, width: 200, height: 36, fontSize: 13 }} />
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 8, background: "var(--bg-card)",
          border: "1px solid var(--border)", display: "flex", alignItems: "center",
          justifyContent: "center", cursor: "pointer", color: "var(--text-muted)", position: "relative"
        }}>
          <Bell size={16} />
          <span style={{
            position: "absolute", top: 6, right: 6, width: 8, height: 8,
            borderRadius: "50%", background: "var(--orange)", border: "2px solid var(--bg)"
          }} />
        </button>
        <button style={{
          width: 36, height: 36, borderRadius: 8, background: "var(--bg-card)",
          border: "1px solid var(--border)", display: "flex", alignItems: "center",
          justifyContent: "center", cursor: "pointer", color: "var(--text-muted)"
        }}>
          <RefreshCw size={15} />
        </button>

        {/* SaaS Plan & Trial Badges */}
        {subscription && (
          <div style={{
            display: "flex", alignItems: "center", gap: 6, padding: "0 12px", height: 36,
            borderRadius: 8, fontSize: 12, fontWeight: 600, border: "1px solid transparent",
            fontFamily: "Syne, sans-serif",
            ...(subscription.status === "trial" ? {
              background: "rgba(234, 179, 8, 0.1)",
              borderColor: "rgba(234, 179, 8, 0.25)",
              color: "#EAB308"
            } : subscription.status === "active" ? {
              background: "rgba(34, 197, 94, 0.1)",
              borderColor: "rgba(34, 197, 94, 0.25)",
              color: "#22C55E"
            } : {
              background: "rgba(239, 68, 68, 0.1)",
              borderColor: "rgba(239, 68, 68, 0.25)",
              color: "#EF4444"
            })
          }}>
            <span style={{ textTransform: "uppercase", fontSize: 10, letterSpacing: "0.05em" }}>
              {subscription.plan === "trial" ? "Trial" : subscription.plan === "starter" ? "Starter Plan" : "Pro Plan"}
            </span>
            {subscription.status === "trial" && (
              <span style={{ color: "white", background: "rgba(255,255,255,0.06)", padding: "2px 6px", borderRadius: 4, fontSize: 10 }}>
                {Math.max(0, Math.ceil((new Date(subscription.trialEndsAt).getTime() - Date.now()) / 86400000))} days left
              </span>
            )}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 12px", height: 36, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--orange)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "white", fontWeight: 700 }}>
            {initialLetter}
          </div>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
            {settings.restaurantName || "Spice Garden"}
          </span>
        </div>
      </div>
    </header>
  );
}
