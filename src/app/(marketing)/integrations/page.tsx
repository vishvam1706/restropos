"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

const integrationCategories = ["All", "Food Delivery", "Accounting", "Communication", "Analytics", "Hardware"];

const integrations = [
  { name: "Swiggy", category: "Food Delivery", icon: "🍜", desc: "Auto-accept orders and sync menu from POS", popular: true },
  { name: "Zomato", category: "Food Delivery", icon: "🍕", desc: "Manage Zomato orders and menu from dashboard", popular: true },
  { name: "Dunzo", category: "Food Delivery", icon: "🛵", desc: "Hyperlocal delivery integration", popular: false },
  { name: "Uber Eats", category: "Food Delivery", icon: "🚗", desc: "Uber Eats order management", popular: false },
  { name: "Tally", category: "Accounting", icon: "📊", desc: "Sync sales, GST, and accounts to Tally automatically", popular: true },
  { name: "Zoho Books", category: "Accounting", icon: "📒", desc: "Push daily sales summary to Zoho Books", popular: false },
  { name: "WhatsApp Business", category: "Communication", icon: "💬", desc: "Send order confirmations and offers via WhatsApp", popular: true },
  { name: "SMS Gateway", category: "Communication", icon: "📱", desc: "Bulk SMS for campaigns and loyalty programs", popular: false },
  { name: "Google Analytics", category: "Analytics", icon: "📈", desc: "Track online order funnels and conversions", popular: false },
  { name: "Thermal Printers", category: "Hardware", icon: "🖨️", desc: "Epson, Star, Bixolon and all major receipt printers", popular: true },
  { name: "Barcode Scanner", category: "Hardware", icon: "📷", desc: "USB and Bluetooth barcode scanners", popular: false },
  { name: "Customer Display", category: "Hardware", icon: "🖥️", desc: "Secondary display for customer-facing billing", popular: false },
  { name: "Kitchen Display", category: "Hardware", icon: "📟", desc: "Digital KOT display for kitchen stations", popular: false },
  { name: "Weighing Scale", category: "Hardware", icon: "⚖️", desc: "Auto-capture weight for billing by weight", popular: false },
  { name: "Email Reports", category: "Communication", icon: "📧", desc: "Scheduled daily/weekly reports via email", popular: false },
  { name: "MobiKwik", category: "Accounting", icon: "💳", desc: "Digital wallet integration — coming soon", popular: false },
];

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = integrations.filter((i) => {
    const matchCat = activeCategory === "All" || i.category === activeCategory;
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) || i.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: "center", padding: "80px 24px 60px", background: "radial-gradient(ellipse 60% 40% at 50% 0%, #3B82F618, transparent)" }}>
        <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>200+ Integrations</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", marginBottom: 16 }}>Connect Your Entire<br />Restaurant Ecosystem</h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18, maxWidth: 550, margin: "0 auto 40px", lineHeight: 1.7 }}>
          From food aggregators to accounting software — RestroPOS connects with the tools you already use.
        </p>
        <div style={{ maxWidth: 420, margin: "0 auto", position: "relative" }}>
          <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
          <input
            placeholder="Search integrations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 42, fontSize: 15 }}
          />
        </div>
      </section>

      {/* Category Filter */}
      <div style={{ borderBottom: "1px solid var(--border)", padding: "0 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: 4, padding: "12px 0", minWidth: "max-content" }}>
            {integrationCategories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: "8px 18px", borderRadius: 100, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "Syne, sans-serif", transition: "all 0.2s",
                background: activeCategory === cat ? "var(--orange)" : "transparent",
                color: activeCategory === cat ? "white" : "var(--text-muted)",
              }}>{cat}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Integrations Grid */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 80px" }}>
        {/* Popular first */}
        {activeCategory === "All" && search === "" && (
          <div style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 13, marginBottom: 20, color: "var(--text-muted)", fontFamily: "Syne, sans-serif", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              ⚡ Popular Integrations
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {integrations.filter((i) => i.popular).map((intg) => (
                <IntegrationCard key={intg.name} intg={intg} />
              ))}
            </div>
          </div>
        )}

        <div>
          {activeCategory !== "All" || search !== "" ? (
            <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 20 }}>{filtered.length} integrations found</p>
          ) : (
            <h2 style={{ fontSize: 13, marginBottom: 20, color: "var(--text-muted)", fontFamily: "Syne, sans-serif", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              All Integrations
            </h2>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {filtered.map((intg) => (
              <IntegrationCard key={intg.name} intg={intg} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-dim)" }}>
              <p style={{ fontSize: 40, marginBottom: 12 }}>🔍</p>
              <p>No integrations found for "{search}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Custom Integration CTA */}
      <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🔌</div>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", marginBottom: 12 }}>Don't See Your Tool?</h2>
          <p style={{ color: "var(--text-muted)", fontSize: 16, marginBottom: 32, lineHeight: 1.7 }}>
            We have an open API and a growing partner ecosystem. Reach out and we'll build it together — or connect via our REST API.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">Request Integration <ArrowRight size={16} /></Link>
            <a href="#" className="btn-ghost">View API Docs</a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          section > div > div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          section > div > div[style*="grid-template-columns: repeat(4"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function IntegrationCard({ intg }: { intg: typeof integrations[0] }) {
  return (
    <div className="card" style={{ transition: "all 0.2s", cursor: "default" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
    >
      <div style={{ fontSize: 32, marginBottom: 12 }}>{intg.icon}</div>
      <h3 style={{ fontSize: 15, marginBottom: 4 }}>{intg.name}</h3>
      <p style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 10 }}>{intg.category}</p>
      <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>{intg.desc}</p>
    </div>
  );
}
