"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle, X, ArrowRight, Zap, Building, Globe } from "lucide-react";

const plans = [
  {
    id: "starter",
    name: "Starter",
    icon: Zap,
    price: 999,
    yearlyPrice: 799,
    desc: "Perfect for single-outlet cafés & QSRs",
    color: "#3B82F6",
    features: [
      "POS Billing (unlimited bills)",
      "KOT Printing",
      "Menu Management",
      "Basic Inventory Tracking",
      "Daily Sales Reports",
      "Up to 3 Staff Accounts",
      "1 Outlet",
      "Email Support",
      "Android Captain App",
      "Swiggy / Zomato Integration",
    ],
    notIncluded: [
      "Advanced Analytics",
      "CRM & Loyalty",
      "Multi-Location",
      "Employee Management",
      "Custom Reports",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    icon: Building,
    price: 1999,
    yearlyPrice: 1599,
    desc: "For growing restaurants that need everything",
    color: "#FF6B2C",
    features: [
      "Everything in Starter",
      "Advanced Inventory (wastage, purchase orders)",
      "CRM & Loyalty Programs",
      "SMS Campaigns",
      "Employee Management",
      "Advanced Reports & Analytics",
      "Up to 10 Staff Accounts",
      "1 Outlet",
      "24×7 Phone + Chat Support",
      "Offline Mode",
      "Custom Receipt Templates",
      "Feedback Management",
    ],
    notIncluded: [
      "Multi-Location",
      "Franchise Management",
      "White-label Options",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Globe,
    price: null,
    yearlyPrice: null,
    desc: "For chains, franchises, and large operations",
    color: "#A855F7",
    features: [
      "Everything in Professional",
      "Unlimited Outlets",
      "Unlimited Staff Accounts",
      "Centralized Multi-Location Dashboard",
      "Inter-outlet Inventory Transfer",
      "Franchise Management",
      "Custom Branding per Outlet",
      "Dedicated Account Manager",
      "API Access",
      "Custom Integrations",
      "SLA-backed 99.9% Uptime",
      "On-site Training & Onboarding",
      "White-label Options",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
  },
];

const addons = [
  { name: "WhatsApp Ordering", price: 499, desc: "Let customers order directly via WhatsApp" },
  { name: "Advanced Analytics", price: 299, desc: "Predictive reports, cohort analysis, and more" },
  { name: "SMS Credits Pack", price: 199, desc: "5,000 SMS credits for campaigns" },
  { name: "Extra Outlet", price: 799, desc: "Add an additional outlet to your plan" },
  { name: "Customer Feedback Portal", price: 249, desc: "Branded feedback collection & analysis" },
  { name: "Tally Integration", price: 349, desc: "Sync all accounting data to Tally automatically" },
];

const faqs = [
  { q: "Is there a free trial?", a: "Yes! Every plan comes with a 14-day free trial. No credit card required to start." },
  { q: "Can I switch plans later?", a: "Absolutely. You can upgrade or downgrade your plan at any time from your account settings." },
  { q: "Does it work without internet?", a: "Yes. Our offline mode keeps you running during internet outages and syncs automatically when reconnected." },
  { q: "How long does setup take?", a: "Most restaurants are fully set up within 2 hours. Our team provides free onboarding assistance." },
  { q: "Is GST billing included?", a: "Yes. All plans include GST-compliant billing with automatic tax calculation and GSTIN management." },
  { q: "What hardware do I need?", a: "RestroPOS runs on any Windows PC, Mac, Android tablet, or iPad. We also support thermal receipt printers and barcode scanners." },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: "center", padding: "80px 24px 60px", background: "radial-gradient(ellipse 60% 40% at 50% 0%, #FF6B2C18, transparent)" }}>
        <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>Simple, Transparent Pricing</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", marginBottom: 16 }}>Plans for Every Restaurant</h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18, marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>
          No hidden fees. No surprise charges. Pick a plan and scale as you grow.
        </p>
        {/* Toggle */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 100, padding: "6px 8px" }}>
          <button onClick={() => setYearly(false)} style={{
            padding: "8px 20px", borderRadius: 100, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "Syne, sans-serif",
            background: !yearly ? "var(--orange)" : "transparent",
            color: !yearly ? "white" : "var(--text-muted)",
            transition: "all 0.2s"
          }}>Monthly</button>
          <button onClick={() => setYearly(true)} style={{
            padding: "8px 20px", borderRadius: 100, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "Syne, sans-serif",
            background: yearly ? "var(--orange)" : "transparent",
            color: yearly ? "white" : "var(--text-muted)",
            transition: "all 0.2s"
          }}>Yearly <span style={{ background: "var(--green)", color: "white", borderRadius: 4, padding: "2px 6px", fontSize: 11, marginLeft: 4 }}>Save 20%</span></button>
        </div>
      </section>

      {/* Plans */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {plans.map((plan) => (
            <div key={plan.id} style={{
              background: "var(--bg-card)", border: plan.popular ? `2px solid var(--orange)` : "1px solid var(--border)",
              borderRadius: 20, padding: 32, position: "relative", transition: "transform 0.2s",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              {plan.popular && (
                <div style={{
                  position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                  background: "var(--orange)", color: "white", borderRadius: 100,
                  padding: "4px 16px", fontSize: 12, fontWeight: 700, fontFamily: "Syne, sans-serif",
                  whiteSpace: "nowrap"
                }}>Most Popular</div>
              )}
              <div style={{ width: 44, height: 44, borderRadius: 12, background: plan.color + "22", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <plan.icon size={22} style={{ color: plan.color }} />
              </div>
              <h3 style={{ fontSize: 22, marginBottom: 4 }}>{plan.name}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 20 }}>{plan.desc}</p>
              <div style={{ marginBottom: 28 }}>
                {plan.price ? (
                  <div>
                    <span style={{ fontSize: 42, fontFamily: "Syne, sans-serif", fontWeight: 800, color: plan.color }}>
                      ₹{yearly ? plan.yearlyPrice : plan.price}
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: 14 }}>/month</span>
                    {yearly && <p style={{ color: "var(--green)", fontSize: 12, marginTop: 4 }}>Billed ₹{(plan.yearlyPrice! * 12).toLocaleString("en-IN")}/year</p>}
                  </div>
                ) : (
                  <div>
                    <span style={{ fontSize: 32, fontFamily: "Syne, sans-serif", fontWeight: 800, color: plan.color }}>Custom</span>
                    <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>Pricing based on outlets</p>
                  </div>
                )}
              </div>
              <Link href={plan.id === "enterprise" ? "/contact" : "/register"} className="btn-primary"
                style={{ width: "100%", justifyContent: "center", background: plan.popular ? "var(--orange)" : "transparent", color: plan.popular ? "white" : "var(--text)", border: `1px solid ${plan.popular ? "var(--orange)" : "var(--border-light)"}`, marginBottom: 24 }}>
                {plan.cta} <ArrowRight size={16} />
              </Link>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {plan.features.map((f) => (
                  <div key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <CheckCircle size={15} style={{ color: "#22C55E", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{f}</span>
                  </div>
                ))}
                {plan.notIncluded.map((f) => (
                  <div key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <X size={15} style={{ color: "var(--text-dim)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 13, color: "var(--text-dim)" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", marginBottom: 12 }}>Add-On Modules</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 16 }}>Extend your plan with powerful add-ons</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {addons.map((addon) => (
              <div key={addon.name} className="card" style={{ background: "var(--bg)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: 15, marginBottom: 4 }}>{addon.name}</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: 13 }}>{addon.desc}</p>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}>
                  <p style={{ fontSize: 18, fontFamily: "Syne, sans-serif", fontWeight: 700, color: "var(--orange)" }}>₹{addon.price}</p>
                  <p style={{ color: "var(--text-dim)", fontSize: 11 }}>/mo</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "80px 24px" }}>
        <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", textAlign: "center", marginBottom: 48 }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden"
            }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                width: "100%", padding: "18px 20px", background: "none", border: "none", cursor: "pointer",
                display: "flex", justifyContent: "space-between", alignItems: "center", color: "var(--text)", textAlign: "left"
              }}>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 15 }}>{faq.q}</span>
                <span style={{ fontSize: 20, color: "var(--orange)", flexShrink: 0, marginLeft: 16 }}>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div style={{ padding: "0 20px 18px", color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          section > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
