import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import StoreInitializer from "@/components/layout/StoreInitializer";
import AccessGuard from "@/components/layout/AccessGuard";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--bg)" }}>
      <StoreInitializer />
      <DashboardSidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <DashboardHeader />
        <main style={{ flex: 1, overflowY: "auto", padding: 24 }}>
          <AccessGuard>{children}</AccessGuard>
        </main>
      </div>
    </div>
  );
}
