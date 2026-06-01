"use client";
"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from "lucide-react";

const offices = [
  { city: "Ahmedabad (HQ)", address: "5th Floor, GIFT City Tower, Gandhinagar, Gujarat 382355", phone: "+91 79692 23344" },
  { city: "Mumbai", address: "WeWork, BKC, Bandra Kurla Complex, Mumbai 400051", phone: "+91 22 6900 1234" },
  { city: "Bengaluru", address: "91springboard, Koramangala, Bengaluru 560034", phone: "+91 80 4600 5678" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", outlets: "1", message: "", type: "demo" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: "center", padding: "80px 24px 60px", background: "radial-gradient(ellipse 60% 40% at 50% 0%, #FF6B2C18, transparent)" }}>
        <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>Get In Touch</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", marginBottom: 16 }}>Let's Get Your Restaurant Started</h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18, maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
          Book a free demo or reach out with any questions. Our team responds within 2 minutes.
        </p>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          {/* Form */}
          <div>
            <h2 style={{ fontSize: 24, marginBottom: 8 }}>Book a Free Demo</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>Fill in your details and we'll reach out within the hour.</p>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "48px 24px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16 }}>
                <CheckCircle size={48} style={{ color: "var(--green)", margin: "0 auto 16px" }} />
                <h3 style={{ fontSize: 22, marginBottom: 8 }}>We'll be in touch soon!</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Our team typically responds within 30 minutes during business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label>Full Name *</label>
                    <input required placeholder="Ramesh Patel" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label>Phone Number *</label>
                    <input required placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label>Email Address *</label>
                  <input required type="email" placeholder="ramesh@restaurant.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label>Number of Outlets</label>
                  <select value={form.outlets} onChange={(e) => setForm({ ...form, outlets: e.target.value })}>
                    <option value="1">1 Outlet</option>
                    <option value="2-5">2-5 Outlets</option>
                    <option value="6-20">6-20 Outlets</option>
                    <option value="20+">20+ Outlets</option>
                  </select>
                </div>
                <div>
                  <label>What are you looking for?</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option value="demo">Free Demo</option>
                    <option value="pricing">Pricing Information</option>
                    <option value="support">Technical Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label>Message (optional)</label>
                  <textarea rows={3} placeholder="Tell us about your restaurant..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center", padding: "14px" }}>
                  <Send size={16} /> Submit Request
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 28 }}>
              <h3 style={{ fontSize: 16, marginBottom: 20 }}>Contact Us Directly</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <a href="tel:+917969223344" style={{ display: "flex", gap: 12, alignItems: "center", textDecoration: "none" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--orange-dim)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Phone size={18} style={{ color: "var(--orange)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Sales & Support</p>
                    <p style={{ fontWeight: 600, fontSize: 15 }}>+91 79692 23344</p>
                  </div>
                </a>
                <a href="mailto:support@restropos.com" style={{ display: "flex", gap: 12, alignItems: "center", textDecoration: "none" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--orange-dim)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Mail size={18} style={{ color: "var(--orange)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Email Support</p>
                    <p style={{ fontWeight: 600, fontSize: 15 }}>support@restropos.com</p>
                  </div>
                </a>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--orange-dim)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Clock size={18} style={{ color: "var(--orange)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Support Hours</p>
                    <p style={{ fontWeight: 600, fontSize: 15 }}>24×7, 365 days</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 28 }}>
              <h3 style={{ fontSize: 16, marginBottom: 20 }}>Our Offices</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {offices.map((office) => (
                  <div key={office.city} style={{ display: "flex", gap: 12 }}>
                    <MapPin size={16} style={{ color: "var(--orange)", flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{office.city}</p>
                      <p style={{ color: "var(--text-muted)", fontSize: 12, lineHeight: 1.6 }}>{office.address}</p>
                      <p style={{ color: "var(--orange)", fontSize: 12, marginTop: 4 }}>{office.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          form > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
