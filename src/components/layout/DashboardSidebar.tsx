"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChefHat, LayoutDashboard, ShoppingCart, Package, UtensilsCrossed,
  BarChart3, Users, UserCheck, Settings, LogOut, ChevronLeft,
  ChevronRight, Store, Menu, Lock, Shield, QrCode
} from "lucide-react";
import { useStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";

const allNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["Manager", "Owner", "Waiter", "Chef", "Cashier", "Captain"] },
  { href: "/dashboard/pos", icon: ShoppingCart, label: "POS & Billing", roles: ["Manager", "Owner", "Waiter", "Cashier", "Captain"] },
  { href: "/dashboard/orders", icon: UtensilsCrossed, label: "Orders", roles: ["Manager", "Owner", "Waiter", "Chef", "Cashier", "Captain"] },
  { href: "/dashboard/tables", icon: QrCode, label: "Tables & QR", roles: ["Manager", "Owner"] },
  { href: "/dashboard/menu", icon: Menu, label: "Menu", roles: ["Manager", "Owner", "Chef"] },
  { href: "/dashboard/inventory", icon: Package, label: "Inventory", roles: ["Manager", "Owner"] },
  { href: "/dashboard/reports", icon: BarChart3, label: "Reports", roles: ["Manager", "Owner"] },
  { href: "/dashboard/customers", icon: Users, label: "Customers", roles: ["Manager", "Owner", "Waiter", "Captain"] },
  { href: "/dashboard/employees", icon: UserCheck, label: "Employees", roles: ["Manager", "Owner"] },
  { href: "/dashboard/settings", icon: Settings, label: "Settings", roles: ["Manager", "Owner"] },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [adminViewPOS, setAdminViewPOS] = useState(false); // Let admin view their personal POS
  
  const settings = useStore((s) => s.settings);
  const activeUser = useStore((s) => s.activeUser);
  const activeEmployee = useStore((s) => s.activeEmployee);
  const clearSessionState = useStore((s) => s.clearSessionState);
  const lockSession = useStore((s) => s.lockSession);
  
  const impersonatingId = useStore((s) => s.impersonatingId);
  const stopImpersonating = useStore((s) => s.stopImpersonating);

  const SUPER_ADMIN_EMAILS = ["admin@restropos.com", "vishvamctrivedi@gmail.com"];
  const isSuperAdmin = activeUser && SUPER_ADMIN_EMAILS.includes(activeUser.email);

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    clearSessionState();
    router.push("/login");
  };

  const handleLock = () => {
    lockSession();
  };

  const initialLetter = settings.restaurantName ? settings.restaurantName[0] : "S";
  const displayName = activeEmployee?.name || activeUser?.user_metadata?.name || activeUser?.email?.split("@")[0] || "Owner";
  const displayRole = activeEmployee?.role || "Owner";

  // Decide if we are actively viewing a restaurant POS (either impersonating or switched manually)
  const isCurrentlyInPOSView = impersonatingId || (isSuperAdmin && adminViewPOS);

  // Filter nav items by current role
  const currentRole = activeEmployee?.role || "Manager";
  
  let navItemsToRender = [];
  if (isSuperAdmin && !isCurrentlyInPOSView) {
    // SaaS Platform Cockpit Sidebar
    navItemsToRender = [
      { href: "/dashboard/admin", icon: Shield, label: "Platform Overview" },
    ];
  } else {
    // Single Restaurant Workspace Sidebar
    navItemsToRender = allNavItems.filter((item) => item.roles.includes(currentRole));
  }

  // Role badge colors
  const roleBadgeColors: Record<string, string> = {
    Manager: "#A855F7",
    Owner: "#A855F7",
    Chef: "#FF6B2C",
    Waiter: "#22C55E",
    Captain: "#3B82F6",
    Cashier: "#EAB308",
  };
  const badgeColor = roleBadgeColors[displayRole] || "var(--text-dim)";

  return (
    <aside style={{
      width: collapsed ? 68 : 240, flexShrink: 0,
      background: "var(--bg-card)", borderRight: "1px solid var(--border)",
      display: "flex", flexDirection: "column",
      transition: "width 0.25s ease",
      position: "sticky", top: 0, height: "100vh", overflowY: "auto", overflowX: "hidden",
      zIndex: 40,
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? "20px 0" : "20px 16px",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center",
        justifyContent: collapsed ? "center" : "space-between",
        gap: 10, minHeight: 68
      }}>
        <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, background: "var(--orange)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <ChefHat size={18} color="white" />
          </div>
          {!collapsed && (
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: "var(--text)", whiteSpace: "nowrap" }}>
              Restro<span style={{ color: "var(--orange)" }}>POS</span>
            </span>
          )}
        </Link>
        {!collapsed && (
          <button onClick={() => setCollapsed(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", display: "flex", padding: 4 }}>
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Outlet Selector (only in POS view) */}
      {!collapsed && isCurrentlyInPOSView && (
        <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ background: "var(--bg-card2)", borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <Store size={14} style={{ color: "var(--orange)" }} />
            <span style={{ fontSize: 13, color: "var(--text-muted)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {settings.restaurantName} - Main
            </span>
            <ChevronRight size={12} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
          </div>
        </div>
      )}

      {/* Impersonation Pulsing Header Banner */}
      {isSuperAdmin && impersonatingId && !collapsed && (
        <div style={{
          background: "rgba(255, 107, 44, 0.08)", border: "1px solid rgba(255, 107, 44, 0.3)",
          borderRadius: 8, padding: "12px", margin: "12px 10px 4px",
          textAlign: "center"
        }}>
          <p style={{ fontSize: 10, color: "var(--orange)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Impersonation Mode</p>
          <p style={{ fontSize: 12, color: "white", fontWeight: 600, marginBottom: 8, textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>{settings.restaurantName}</p>
          <button onClick={stopImpersonating} style={{
            width: "100%", padding: "6px 0", background: "var(--orange)", border: "none",
            borderRadius: 6, color: "white", fontSize: 11, fontWeight: 600, cursor: "pointer",
            boxShadow: "0 0 12px rgba(255, 107, 44, 0.4)"
          }}>Exit Impersonation</button>
        </div>
      )}

      {/* Admin standard POS View exit button */}
      {isSuperAdmin && !impersonatingId && adminViewPOS && !collapsed && (
        <button onClick={() => setAdminViewPOS(false)} style={{
          display: "flex", alignItems: "center", gap: 8,
          margin: "12px 10px 4px", padding: "8px 12px", borderRadius: 8,
          background: "var(--bg-card2)", border: "1px solid var(--border)",
          color: "var(--orange)", fontSize: 12, fontWeight: 600, cursor: "pointer",
          width: "calc(100% - 20px)"
        }}>
          <Shield size={14} /> Back to Cockpit
        </button>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: collapsed ? "12px 0" : "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItemsToRender.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}
              title={collapsed ? item.label : undefined}
              style={{
                display: "flex", alignItems: "center",
                gap: 10, padding: collapsed ? "10px 0" : "10px 12px",
                justifyContent: collapsed ? "center" : "flex-start",
                borderRadius: collapsed ? 0 : 8,
                textDecoration: "none", transition: "all 0.15s",
                background: active ? "var(--orange-dim)" : "transparent",
                color: active ? "var(--orange)" : "var(--text-muted)",
                borderRight: active && collapsed ? "3px solid var(--orange)" : "3px solid transparent",
              }}
              onMouseEnter={(e) => { if (!active) { (e.currentTarget as HTMLElement).style.background = "var(--bg-card2)"; (e.currentTarget as HTMLElement).style.color = "var(--text)"; } }}
              onMouseLeave={(e) => { if (!active) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; } }}
            >
              <item.icon size={18} style={{ flexShrink: 0 }} />
              {!collapsed && <span style={{ fontSize: 14, fontWeight: active ? 600 : 400, whiteSpace: "nowrap" }}>{item.label}</span>}
            </Link>
          );
        })}

        {/* Toggle Standard POS View button in Admin Cockpit mode */}
        {isSuperAdmin && !isCurrentlyInPOSView && !collapsed && (
          <button onClick={() => setAdminViewPOS(true)} style={{
            display: "flex", alignItems: "center", gap: 8,
            margin: "12px 8px 8px", padding: "10px 12px", borderRadius: 8,
            background: "linear-gradient(135deg, rgba(255, 107, 44, 0.08), rgba(255, 107, 44, 0.02))",
            border: "1px solid rgba(255, 107, 44, 0.25)",
            color: "var(--orange)", fontSize: 13, fontWeight: 600, cursor: "pointer",
            width: "calc(100% - 16px)", textAlign: "left"
          }}>
            <UtensilsCrossed size={14} /> Enter POS View
          </button>
        )}
      </nav>

      {/* Footer */}
      <div style={{ padding: collapsed ? "16px 0" : "16px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 6 }}>
        {/* Active Employee Badge */}
        {!collapsed && (
          <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: "12px", display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: badgeColor, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "white", flexShrink: 0 }}>
              {displayName[0]}
            </div>
            <div style={{ overflow: "hidden" }}>
              <p style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {displayName}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{
                  display: "inline-block", width: 6, height: 6, borderRadius: "50%",
                  background: badgeColor
                }} />
                <p style={{ fontSize: 11, color: badgeColor, whiteSpace: "nowrap", fontWeight: 600 }}>{displayRole}</p>
              </div>
            </div>
          </div>
        )}

        {/* Lock Terminal Button */}
        <button onClick={handleLock} style={{
          display: "flex", alignItems: "center", gap: 8,
          justifyContent: collapsed ? "center" : "flex-start",
          width: "100%", background: "none", border: "1px solid var(--border)", cursor: "pointer",
          padding: collapsed ? "8px 0" : "8px 12px", borderRadius: 8,
          color: "var(--text-muted)", fontSize: 13, transition: "all 0.15s",
          textAlign: "left"
        }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--orange)"; e.currentTarget.style.color = "var(--orange)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-muted)"; }}
        >
          <Lock size={14} />
          {!collapsed && "Lock Terminal"}
        </button>

        {/* Sign Out */}
        <button onClick={handleSignOut} style={{
          display: "flex", alignItems: "center", gap: 8,
          justifyContent: collapsed ? "center" : "flex-start",
          width: "100%", background: "none", border: "none", cursor: "pointer",
          padding: collapsed ? "8px 0" : "8px 12px", borderRadius: 8,
          color: "var(--text-dim)", fontSize: 13, transition: "color 0.15s",
          textAlign: "left"
        }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--red)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
        >
          <LogOut size={14} />
          {!collapsed && "Sign Out"}
        </button>

        {collapsed && (
          <button onClick={() => setCollapsed(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", display: "flex", justifyContent: "center", padding: "6px 0" }}>
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </aside>
  );
}
