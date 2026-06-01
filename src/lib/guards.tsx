import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

/**
 * AdminRouteGuard – wraps a component and ensures the current user has admin role.
 * If not, redirects to /login and optionally displays an overlay.
 */
export function useAdminGuard() {
  const router = useRouter();
  const { user } = useStore(); // assume store has a `user` object with `role`

  useEffect(() => {
    if (!user || user.role !== "admin") {
      // Redirect to login page (or show access denied)
      router.replace("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role]);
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
      fontFamily: "Inter, sans-serif",
    }}>
      <h1 style={{ fontSize: "2rem", color: "var(--red)" }}>Access Denied</h1>
    </div>
  );
}
