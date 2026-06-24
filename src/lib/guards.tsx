import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

/**
 * AdminRouteGuard – wraps a component and ensures the current user has admin/manager role.
 * If not, redirects to /login.
 */
export function useAdminGuard() {
  const router = useRouter();
  // The store tracks `activeEmployee` (the PIN-unlocked staff member) for role checks.
  const activeEmployee = useStore((s) => s.activeEmployee);

  useEffect(() => {
    if (!activeEmployee || !["Manager", "Owner"].includes(activeEmployee.role)) {
      router.replace("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeEmployee?.role]);
}

export function AccessDenied() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg)",
      color: "var(--text-muted)",
      fontFamily: "DM Sans, sans-serif",
    }}>
      <h1 style={{ fontSize: "2rem", color: "var(--red)" }}>Access Denied</h1>
    </div>
  );
}
