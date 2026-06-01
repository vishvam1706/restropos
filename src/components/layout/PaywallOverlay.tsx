"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { CheckCircle, ShieldCheck, Zap, CreditCard, Lock, RefreshCw } from "lucide-react";

export default function PaywallOverlay() {
  const updateSubscriptionStatus = useStore((s) => s.updateSubscriptionStatus);
  const subscription = useStore((s) => s.subscription);
  const settings = useStore((s) => s.settings);

  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [form, setForm] = useState({ card: "", expiry: "", cvc: "" });

  const handleUpgrade = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate transaction processing
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    // Wait for victory tick, then trigger active state
    setTimeout(async () => {
      await updateSubscriptionStatus("active", checkoutPlan || "pro");
      setSuccess(false);
      setCheckoutPlan(null);
    }, 1800);
  };

  const planPrice = checkoutPlan === "starter" ? "₹1,999" : "₹4,999";

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9998,
      background: "rgba(10, 10, 10, 0.9)",
      backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px", color: "white"
    }}>
      {/* 1. Main Pricing Options Screen */}
      {!checkoutPlan && (
        <div style={{ maxWidth: 880, width: "100%", textAlign: "center" }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "var(--orange-dim)", border: "1px solid var(--orange-glow)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px"
          }}>
            <Zap size={22} style={{ color: "var(--orange)" }} />
          </div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 8 }}>
            Upgrade RestroPOS Subscription
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 15, marginBottom: 40, maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.5 }}>
            Your 14-day trial period for <strong style={{ color: "white" }}>{settings.restaurantName}</strong> has expired. Activate a plan to resume checkout billing, CRM, and kitchen operations.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, textAlign: "left" }}>
            {/* Starter Plan */}
            <div style={{
              background: "var(--bg-card)", border: "1px solid var(--border)",
              borderRadius: 16, padding: 32, display: "flex", flexDirection: "column", justifyContent: "space-between"
            }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Growth Plan</span>
                <p style={{ fontFamily: "Syne, sans-serif", fontSize: 36, fontWeight: 800, margin: "12px 0 6px", color: "white" }}>
                  ₹1,999<span style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 400 }}> / month</span>
                </p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>Perfect for small cafes and quick-service outlets.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                  {["1 Dynamic POS Terminal", "Standard Inventory Management", "Basic CRM Loyalty Tiers", "Cloud Sync Fallback Backup"].map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-muted)" }}>
                      <CheckCircle size={14} style={{ color: "var(--green)" }} /> {f}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setCheckoutPlan("starter")}
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", padding: 12, background: "none", border: "1px solid var(--border)", color: "white" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--orange)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                Select Growth Plan
              </button>
            </div>

            {/* Pro Plan (Highly Recommended) */}
            <div style={{
              background: "linear-gradient(145deg, var(--bg-card) 0%, rgba(255, 107, 44, 0.05) 100%)",
              border: "2px solid var(--orange)", borderRadius: 16, padding: 32, position: "relative"
            }}>
              <span style={{
                position: "absolute", top: 16, right: 16, background: "var(--orange)",
                color: "white", padding: "4px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700
              }}>RECOMMENDED</span>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--orange)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Enterprise Pro Plan</span>
                <p style={{ fontFamily: "Syne, sans-serif", fontSize: 36, fontWeight: 800, margin: "12px 0 6px", color: "var(--orange)" }}>
                  ₹4,999<span style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 400 }}> / month</span>
                </p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>Full multi-outlet catalog, role permissioning, and analytics.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                  {["Unlimited POS Terminals", "Staff PIN Switcher locks", "Automated Recipe Deductions", "Advanced CRM & Platinum Tiers", "Priority 24/7 Telephone Support"].map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-muted)" }}>
                      <CheckCircle size={14} style={{ color: "var(--orange)" }} /> {f}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setCheckoutPlan("pro")}
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", padding: 12 }}
              >
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Interactive Mock Checkout Screen */}
      {checkoutPlan && !success && (
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: 16, padding: 32, maxWidth: 440, width: "100%"
        }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
            Confirm Upgrading Plan
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 20 }}>
            Subscription details for <strong style={{ color: "white" }}>{settings.restaurantName}</strong>.
          </p>

          <div style={{
            background: "var(--bg-card2)", padding: "12px 16px", borderRadius: 8,
            border: "1px solid var(--border)", display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: 24
          }}>
            <div>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Active Plan: {checkoutPlan === "starter" ? "Growth" : "Pro"}</p>
              <p style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>Renews automatically next month</p>
            </div>
            <strong style={{ fontSize: 18, color: "var(--orange)", fontFamily: "Syne" }}>{planPrice}</strong>
          </div>

          <form onSubmit={handleUpgrade} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: "var(--text-dim)", marginBottom: 6 }}>Card Number</label>
              <div style={{ position: "relative" }}>
                <input required placeholder="4111 •••• •••• 8888" value={form.card} onChange={e => setForm({ ...form, card: e.target.value })} style={{ paddingLeft: 36 }} />
                <CreditCard size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, color: "var(--text-dim)", marginBottom: 6 }}>Expiry Date</label>
                <input required placeholder="MM/YY" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} maxLength={5} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, color: "var(--text-dim)", marginBottom: 6 }}>Security Code (CVC)</label>
                <input required placeholder="123" value={form.cvc} onChange={e => setForm({ ...form, cvc: e.target.value })} maxLength={3} />
              </div>
            </div>

            <p style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 4, lineHeight: 1.4 }}>
              💳 Secure Sandbox. Enter any card details to authorize upgrade testing.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10, marginTop: 12 }}>
              <button type="button" onClick={() => setCheckoutPlan(null)} style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: 8,
                color: "var(--text-dim)", cursor: "pointer", fontSize: 13
              }}>Back</button>
              
              <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: "center" }}>
                {loading ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid white", borderTopColor: "transparent", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                    Upgrading...
                  </span>
                ) : (
                  <>Activate Subscription</>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Transaction Success State */}
      {success && (
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%", background: "var(--green-dim)",
            border: "2px solid var(--green)", display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px"
          }}>
            <ShieldCheck size={36} style={{ color: "var(--green)" }} />
          </div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
            Payment Successful!
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 4 }}>
            SaaS subscription upgrade activated.
          </p>
          <p style={{ color: "var(--text-dim)", fontSize: 12 }}>
            Unlocking RestroPOS catalog workspace...
          </p>
        </div>
      )}
    </div>
  );
}
