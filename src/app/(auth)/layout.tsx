import Link from "next/link";
import { ChefHat } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
      {/* Left Panel */}
      <div style={{
        background: "linear-gradient(135deg, #FF6B2C22, #FF8C5A11)",
        borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: 48,
        position: "relative", overflow: "hidden"
      }}>
        {/* Grid bg */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "40px 40px", opacity: 0.4
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 36, height: 36, background: "var(--orange)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChefHat size={20} color="white" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: "var(--text)" }}>
              Restro<span style={{ color: "var(--orange)" }}>POS</span>
            </span>
          </Link>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 44px)", marginBottom: 20, lineHeight: 1.2 }}>
            Manage your restaurant<br />
            <span className="gradient-text">smarter, faster.</span>
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Join 1,00,000+ restaurants already running on RestroPOS.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { value: "1,00,000+", label: "Restaurants" },
              { value: "200+", label: "Cities" },
              { value: "24×7", label: "Support" },
            ].map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: "var(--orange)", minWidth: 90 }}>{s.value}</span>
                <span style={{ color: "var(--text-muted)", fontSize: 14 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ color: "var(--text-dim)", fontSize: 12, position: "relative", zIndex: 1 }}>
          © {new Date().getFullYear()} RestroPOS Technologies Pvt. Ltd.
        </p>
      </div>

      {/* Right Panel */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 48, background: "var(--bg)" }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          {children}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: 1fr 1fr"] > div:first-child { display: none !important; }
        }
      `}</style>
    </div>
  );
}
