"use client";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import PinLockScreen from "./PinLockScreen";
import PaywallOverlay from "./PaywallOverlay";
import { AlertTriangle, Lock, ShieldAlert } from "lucide-react";

// Route lists by role permission
const WAITER_PERMITTED = ["/dashboard/pos", "/dashboard/orders", "/dashboard/customers", "/dashboard"];
const CHEF_PERMITTED = ["/dashboard/orders", "/dashboard/menu", "/dashboard/inventory", "/dashboard"];

export default function AccessGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const subscription = useStore((s) => s.subscription);
  const activeEmployee = useStore((s) => s.activeEmployee);
  const lockScreen = useStore((s) => s.lockScreen);
  const activeUser = useStore((s) => s.activeUser);

  const SUPER_ADMIN_EMAILS = ["admin@restropos.com", "vishvamctrivedi@gmail.com"];
  const isSuperAdmin = activeUser && SUPER_ADMIN_EMAILS.includes(activeUser.email);

  // 1. Super Admin bypasses security restrictions for management
  if (pathname === "/dashboard/admin") {
    if (!isSuperAdmin) {
      return (
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          height: "60vh", background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: 16, padding: 32, textAlign: "center", color: "white", marginTop: 40
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: "50%", background: "var(--red-dim)",
            border: "1px solid var(--red)", display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 20
          }}>
            <ShieldAlert size={24} style={{ color: "var(--red)" }} />
          </div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Access Denied
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 14, maxWidth: 380, lineHeight: 1.6, marginBottom: 20 }}>
            You must be signed in as a platform **Super-Admin** to access the Super-Admin panel.
          </p>
        </div>
      );
    }
    return <>{children}</>;
  }

  // 2. Subscription Check (Paywall has top priority)
  if (subscription && subscription.status === "expired" && !isSuperAdmin) {
    // Only allow Settings page so they can change billing details
    if (pathname !== "/dashboard/settings") {
      return (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <PaywallOverlay />
          <div style={{ filter: "blur(8px)", pointerEvents: "none" }}>{children}</div>
        </div>
      );
    }
  }

  // 3. Active Employee Switcher / PIN Lockout Check
  if (lockScreen && !isSuperAdmin) {
    return (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <PinLockScreen />
        <div style={{ filter: "blur(8px)", pointerEvents: "none" }}>{children}</div>
      </div>
    );
  }

  // 4. Role-Based Permissions Checking
  if (activeEmployee && !isSuperAdmin) {
    const role = activeEmployee.role;
    let hasAccess = true;

    if (role === "Waiter") {
      hasAccess = WAITER_PERMITTED.some(route => pathname === route || pathname.startsWith(route + "/"));
    } else if (role === "Chef") {
      hasAccess = CHEF_PERMITTED.some(route => pathname === route || pathname.startsWith(route + "/"));
    }

    if (!hasAccess) {
      return (
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          height: "60vh", background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: 16, padding: 32, textAlign: "center", color: "white", marginTop: 40
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: "50%", background: "var(--red-dim)",
            border: "1px solid var(--red)", display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 20
          }}>
            <ShieldAlert size={24} style={{ color: "var(--red)" }} />
          </div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Access Denied
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 14, maxWidth: 380, lineHeight: 1.6, marginBottom: 20 }}>
            Your employee account role (<strong style={{ color: "var(--orange)" }}>{role}</strong>) does not have authorization permissions to access <code style={{ color: "white", background: "rgba(255,255,255,0.06)", padding: "2px 6px", borderRadius: 4 }}>{pathname}</code>.
          </p>
          <p style={{ fontSize: 13, color: "var(--text-dim)" }}>
            Please ask an Owner or Manager to unlock the terminal or navigate to permitted tools.
          </p>
        </div>
      );
    }
  }

  return <>{children}</>;
}
