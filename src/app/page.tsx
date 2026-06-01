"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Zap, BarChart3, Package, Users, ShoppingBag, Star,
  CheckCircle, Globe, Clock, TrendingUp, Award,
  ChevronRight, Play, Shield, Wifi, Monitor
} from "lucide-react";

const stats = [
  { value: "1,00,000+", label: "Restaurants Served" },
  { value: "200+", label: "Cities in India" },
  { value: "24×7", label: "Customer Support" },
  { value: "200+", label: "Integrations" },
];

const features = [
  { icon: Zap, title: "Fast Billing & KOT", desc: "Generate bills and kitchen order tickets in seconds. Handle peak hours effortlessly.", color: "#FF6B2C" },
  { icon: Package, title: "Inventory Management", desc: "Auto-deduct stock on every sale. Get low-stock alerts before you run out.", color: "#22C55E" },
  { icon: ShoppingBag, title: "Online Order Integration", desc: "Manage Swiggy & Zomato orders directly from your POS. One dashboard for all.", color: "#3B82F6" },
  { icon: BarChart3, title: "Reports & Analytics", desc: "Real-time sales reports, item analysis, and trend insights at your fingertips.", color: "#EAB308" },
  { icon: Users, title: "CRM & Loyalty", desc: "Know your regulars. Run SMS campaigns and loyalty programs to retain customers.", color: "#A855F7" },
  { icon: Globe, title: "Multi-Location", desc: "Manage all your outlets from a single dashboard. Centralized menu and reports.", color: "#EC4899" },
];

const brands = ["La Pino'z", "Hocco Eatery", "Jumbo King", "Apsara Ice Cream", "Giani's", "TGIF", "Beer Cafe", "Honest", "Yum Yum Cha", "Kailash Parbat"];

const testimonials = [
  { name: "Ankit Sharma", role: "Owner, Spice Garden", rating: 5, text: "RestroPOS transformed our operations. Billing time dropped by 60% and inventory wastage is almost zero." },
  { name: "Priyanka Mehta", role: "Manager, The Biryani House", rating: 5, text: "The Swiggy & Zomato integration is seamless. We handle 200+ online orders daily from a single screen." },
  { name: "Rahul Gupta", role: "Director, Gupta Chain (8 outlets)", rating: 5, text: "Managing 8 outlets was a nightmare before. Now with centralized menu and reports, I run everything from my phone." },
];

const businessTypes = [
  { icon: "🍽️", label: "Fine Dining" },
  { icon: "☕", label: "Café" },
  { icon: "🍕", label: "QSR" },
  { icon: "🏠", label: "Cloud Kitchen" },
  { icon: "🎂", label: "Bakery" },
  { icon: "🍦", label: "Dessert Outlet" },
  { icon: "🍺", label: "Bar & Lounge" },
  { icon: "🛒", label: "Food Court" },
];

export default function HomePage() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <div>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(13,13,13,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: "var(--orange)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🍽️</div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18 }}>Restro<span style={{ color: "var(--orange)" }}>POS</span></span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[["Features", "/features"], ["Pricing", "/pricing"], ["Integrations", "/integrations"], ["About", "/about"]].map(([label, href]) => (
              <Link key={href} href={href} style={{ padding: "7px 12px", borderRadius: 7, fontSize: 13, color: "var(--text-muted)", textDecoration: "none" }}>{label}</Link>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/login" className="btn-ghost" style={{ padding: "7px 16px", fontSize: 13 }}>Login</Link>
            <Link href="/register" className="btn-primary" style={{ padding: "7px 16px", fontSize: 13 }}>Start Free Trial</Link>
          </div>
        </div>
      </nav>

      <div style={{ paddingTop: 64 }}>
        {/* HERO */}
        <section style={{ minHeight: "92vh", display: "flex", alignItems: "center", background: "radial-gradient(ellipse 80% 60% at 50% 0%, #FF6B2C18 0%, transparent 60%)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.3 }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", position: "relative", zIndex: 1, textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s ease" }}>
            <div className="badge badge-orange" style={{ marginBottom: 24, display: "inline-flex" }}>
              <Star size={12} fill="currentColor" /> Trusted by 1,00,000+ Restaurants
            </div>
            <h1 style={{ fontSize: "clamp(36px, 6vw, 76px)", fontWeight: 800, marginBottom: 24, lineHeight: 1.1 }}>
              The Only POS Your<br /><span className="gradient-text">Restaurant Needs</span>
            </h1>
            <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "var(--text-muted)", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7 }}>
              Billing, inventory, online orders, CRM — everything in one powerful platform. Built for Indian restaurants, loved by 1 lakh+ outlets.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/register" className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }}>Start Free Trial <ArrowRight size={18} /></Link>
              <Link href="/contact" className="btn-ghost" style={{ fontSize: 16, padding: "14px 32px" }}><Play size={16} /> Watch Demo</Link>
            </div>
            <p style={{ color: "var(--text-dim)", fontSize: 13, marginTop: 16 }}>No credit card required · Free setup · 24×7 support</p>

            {/* Dashboard mock */}
            <div style={{ marginTop: 60, background: "var(--bg-card)", border: "1px solid var(--border-light)", borderRadius: 16, padding: 24, maxWidth: 900, margin: "60px auto 0", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {["#FF5F57","#FFBD2E","#28C840"].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
                <div style={{ flex: 1, background: "var(--bg-card2)", borderRadius: 6, padding: "6px 12px", margin: "0 20px" }}>
                  <span style={{ color: "var(--text-dim)", fontSize: 12 }}>app.restropos.com/dashboard</span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
                {[{ l: "Today's Revenue", v: "₹29,400", c: "#FF6B2C" }, { l: "Orders Today", v: "73", c: "#22C55E" }, { l: "Active Tables", v: "8/12", c: "#3B82F6" }, { l: "Avg Order", v: "₹403", c: "#EAB308" }].map((s) => (
                  <div key={s.l} style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14 }}>
                    <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{s.l}</p>
                    <p style={{ fontSize: 20, fontFamily: "Syne, sans-serif", fontWeight: 700, color: s.c }}>{s.v}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
                <div style={{ background: "var(--bg-card2)", borderRadius: 10, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "var(--text-dim)", fontSize: 13 }}>📊 Sales Chart</span>
                </div>
                <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14 }}>
                  <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>Recent Orders</p>
                  {["ORD-073 · ₹840", "ORD-072 · ₹420", "ORD-071 · ₹620"].map((o) => (
                    <div key={o} style={{ padding: "5px 0", borderBottom: "1px solid var(--border)", fontSize: 11, color: "var(--text-muted)" }}>{o}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-card)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <p style={{ fontSize: "clamp(28px, 4vw, 42px)", fontFamily: "Syne, sans-serif", fontWeight: 800, color: "var(--orange)" }}>{s.value}</p>
                <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>Everything You Need</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", marginBottom: 16 }}>One Platform, Infinite Possibilities</h2>
            <p style={{ color: "var(--text-muted)", maxWidth: 500, margin: "0 auto", fontSize: 17 }}>From the first order to end-of-day reports — we handle it all.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {features.map((f) => (
              <div key={f.title} className="card" style={{ transition: "all 0.3s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = f.color + "66"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 10, background: f.color + "22", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 style={{ fontSize: 17, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
                <Link href="/features" style={{ display: "inline-flex", alignItems: "center", gap: 4, color: f.color, fontSize: 13, textDecoration: "none", marginTop: 16, fontWeight: 600 }}>
                  Learn more <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/features" className="btn-ghost">View All Features <ArrowRight size={16} /></Link>
          </div>
        </section>

        {/* BUSINESS TYPES */}
        <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", marginBottom: 12 }}>Made for Every Food Business</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: 48, fontSize: 16 }}>Whether you run a small café or a multi-chain restaurant, we've got you covered.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12 }}>
              {businessTypes.map((b) => (
                <div key={b.label} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 8px", textAlign: "center", transition: "all 0.2s", cursor: "default" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--orange)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
                >
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{b.icon}</div>
                  <p style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>{b.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", padding: "100px 24px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 12 }}>Loved by Restaurateurs</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
              {testimonials.map((t) => (
                <div key={t.name} className="card" style={{ background: "var(--bg)" }}>
                  <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                    {Array(t.rating).fill(0).map((_, i) => <Star key={i} size={14} style={{ color: "#EAB308" }} fill="#EAB308" />)}
                  </div>
                  <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--orange)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, color: "white" }}>{t.name[0]}</div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</p>
                      <p style={{ color: "var(--text-dim)", fontSize: 12 }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BRANDS */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
          <p style={{ color: "var(--text-dim)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 32 }}>Trusted by leading restaurant brands</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {brands.map((b) => <div key={b} style={{ padding: "10px 20px", border: "1px solid var(--border)", borderRadius: 100, fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>{b}</div>)}
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "0 24px 100px" }}>
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", background: "linear-gradient(135deg, #FF6B2C15, #FF8C5A08)", border: "1px solid var(--orange-glow)", borderRadius: 24, padding: "64px 40px" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 16 }}>Ready to Transform Your Restaurant?</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 17, marginBottom: 32, maxWidth: 500, margin: "0 auto 32px" }}>Join 1,00,000+ restaurants already running smarter operations with RestroPOS.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/register" className="btn-primary" style={{ fontSize: 16, padding: "14px 36px" }}>Start Free Trial <ArrowRight size={18} /></Link>
              <Link href="/pricing" className="btn-ghost" style={{ fontSize: 16, padding: "14px 36px" }}>View Pricing</Link>
            </div>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
              {["Free 14-day trial", "No credit card needed", "24×7 support"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontSize: 13 }}>
                  <CheckCircle size={14} style={{ color: "var(--green)" }} /> {t}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", padding: "32px 24px", textAlign: "center" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 28, height: 28, background: "var(--orange)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🍽️</div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16 }}>Restro<span style={{ color: "var(--orange)" }}>POS</span></span>
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {[["Features", "/features"], ["Pricing", "/pricing"], ["About", "/about"], ["Contact", "/contact"], ["Blog", "/blog"]].map(([l, h]) => (
                <Link key={h} href={h} style={{ color: "var(--text-muted)", fontSize: 13, textDecoration: "none" }}>{l}</Link>
              ))}
            </div>
            <p style={{ color: "var(--text-dim)", fontSize: 12 }}>© {new Date().getFullYear()} RestroPOS Technologies Pvt. Ltd.</p>
          </div>
        </footer>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
          div[style*="repeat(4, 1fr)"] { grid-template-columns: 1fr 1fr !important; }
          div[style*="repeat(8, 1fr)"] { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
