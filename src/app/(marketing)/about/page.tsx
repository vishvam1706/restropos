"use client";
import Link from "next/link";
import { ArrowRight, Target, Heart, Zap, Globe } from "lucide-react";

const team = [
  { name: "Arjun Patel", role: "CEO & Co-founder", bio: "Ex-restaurateur who built RestroPOS to solve his own problems. Ran 3 restaurants before going full-time on software." },
  { name: "Meera Shah", role: "CTO & Co-founder", bio: "Built scalable systems at Flipkart and Ola. Obsessed with reliability and speed." },
  { name: "Rohan Gupta", role: "Head of Product", bio: "10 years in SaaS product management. Talks to 50+ restaurant owners every month." },
  { name: "Divya Nair", role: "Head of Customer Success", bio: "Ensures every restaurant partner grows with RestroPOS. 4.9/5 support rating." },
];

const milestones = [
  { year: "2016", event: "Founded in Ahmedabad by two restaurant owners tired of bad software" },
  { year: "2017", event: "First 100 restaurants onboarded in Gujarat" },
  { year: "2018", event: "Launched Swiggy & Zomato integration — first POS to do it in India" },
  { year: "2019", event: "Crossed 10,000 restaurants. Expanded to Maharashtra and Karnataka" },
  { year: "2020", event: "Launched offline mode — kept restaurants running during COVID" },
  { year: "2021", event: "50,000 restaurants. Expanded to UAE and South Africa" },
  { year: "2022", event: "Launched multi-location dashboard and chain management" },
  { year: "2023", event: "1,00,000 restaurants milestone. Present in 200+ cities" },
  { year: "2024", event: "Launched CRM 2.0, captain app, and advanced analytics module" },
];

const values = [
  { icon: Target, title: "Restaurant-First", desc: "Every feature we build starts with a real restaurant problem. We talk to 100+ owners every month.", color: "#FF6B2C" },
  { icon: Zap, title: "Reliability Above All", desc: "99.9% uptime SLA. We know your billing can't stop — so neither do we.", color: "#22C55E" },
  { icon: Heart, title: "Partners, Not Customers", desc: "We grow when you grow. Your success is our success — that's why we offer 24×7 support.", color: "#3B82F6" },
  { icon: Globe, title: "Built for India", desc: "GST, local languages, aggregator integrations — built for the unique Indian F&B ecosystem.", color: "#A855F7" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: "center", padding: "80px 24px 60px", background: "radial-gradient(ellipse 60% 40% at 50% 0%, #FF6B2C18, transparent)" }}>
        <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>Our Story</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", marginBottom: 20, maxWidth: 700, margin: "0 auto 20px" }}>
          We Built the POS We Wished We Had
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18, maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.8 }}>
          RestroPOS was born in a restaurant kitchen in Ahmedabad in 2016. Two frustrated restaurant owners. One big problem. Eight years later — 1,00,000+ restaurants across 4 countries.
        </p>
      </section>

      {/* Mission */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 24, padding: "56px 48px", textAlign: "center" }}>
          <p style={{ fontSize: "clamp(18px, 2.5vw, 28px)", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 700, margin: "0 auto", fontStyle: "italic" }}>
            "Our mission is to build a <span style={{ color: "var(--orange)", fontStyle: "normal", fontWeight: 700 }}>robust & reliable ecosystem</span> for restaurants in India — solving management worries for all our restaurant partners and enabling them to grow their businesses sustainably."
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(24px, 3vw, 40px)", marginBottom: 48 }}>What We Stand For</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {values.map((v) => (
            <div key={v.title} className="card" style={{ textAlign: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: v.color + "22", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <v.icon size={24} style={{ color: v.color }} />
              </div>
              <h3 style={{ fontSize: 16, marginBottom: 10 }}>{v.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.7 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: "clamp(24px, 3vw, 40px)", marginBottom: 56 }}>Our Journey</h2>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 60, top: 0, bottom: 0, width: 2, background: "var(--border)" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {milestones.map((m, i) => (
                <div key={m.year} style={{ display: "flex", gap: 24, position: "relative", paddingBottom: 36 }}>
                  <div style={{ width: 80, textAlign: "right", flexShrink: 0 }}>
                    <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "var(--orange)" }}>{m.year}</span>
                  </div>
                  <div style={{ position: "relative", display: "flex", alignItems: "flex-start" }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: "50%", background: "var(--orange)",
                      border: "3px solid var(--bg-card)", position: "relative", zIndex: 1, flexShrink: 0, marginTop: 4
                    }} />
                  </div>
                  <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7, paddingLeft: 12 }}>{m.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(24px, 3vw, 40px)", marginBottom: 12 }}>The Team Behind RestroPOS</h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: 48, fontSize: 16 }}>Restaurant obsessives building technology for restaurant obsessives</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {team.map((member) => (
            <div key={member.name} className="card" style={{ textAlign: "center" }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, var(--orange), #FF8C5A)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 16px",
                fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: "white"
              }}>
                {member.name[0]}
              </div>
              <h3 style={{ fontSize: 16, marginBottom: 4 }}>{member.name}</h3>
              <p style={{ color: "var(--orange)", fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{member.role}</p>
              <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.7 }}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 24px 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", background: "linear-gradient(135deg, #FF6B2C15, #FF8C5A08)", border: "1px solid var(--orange-glow)", borderRadius: 24, padding: "56px 40px" }}>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", marginBottom: 16 }}>Join the RestroPOS Family</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 32, fontSize: 16, lineHeight: 1.7 }}>
            Be part of India's largest restaurant management community.
          </p>
          <Link href="/register" className="btn-primary" style={{ fontSize: 16, padding: "14px 36px" }}>
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          section > div > div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
