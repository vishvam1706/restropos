"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, UserPlus, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

const steps = ["Account", "Restaurant", "Done"];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailVerificationRequired, setEmailVerificationRequired] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "",
    restaurantName: "", city: "", type: "dine-in", outlets: "1",
  });

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0) { setStep(1); return; }
    
    setLoading(true);
    setError("");

    try {
      if (supabase) {
        // 1. Sign up user
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            data: {
              name: form.name,
              phone: form.phone,
            }
          }
        });

        if (authError) {
          setError(authError.message);
          setLoading(false);
          return;
        }

        const user = authData?.user;
        const session = authData?.session;

        if (!user) {
          setError("Failed to create user session.");
          setLoading(false);
          return;
        }

        if (!session) {
          // Signup succeeded, but email confirmation is active on the Supabase project.
          // The database write to 'restaurants' table will fail under RLS because there is no active session yet.
          // The store's 'initializeStore' will auto-create the restaurant tenant upon their first successful login instead.
          setEmailVerificationRequired(true);
          setStep(2);
          return;
        }

        // 2. Create corresponding restaurant tenant (only possible if session exists)
        const { error: dbError } = await supabase.from("restaurants").insert({
          name: form.restaurantName,
          owner_id: user.id,
          city: form.city,
          type: form.type,
          outlets: form.outlets,
        });

        if (dbError) {
          setError(dbError.message);
          setLoading(false);
          return;
        }
      } else {
        // Simulate auth for offline sandbox
        await new Promise((r) => setTimeout(r, 1000));
      }
      
      setStep(2);
      setTimeout(() => router.push("/dashboard"), 2000);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  if (step === 2) {
    if (emailVerificationRequired) {
      return (
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255, 107, 44, 0.12)", border: "2px solid var(--orange)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <CheckCircle size={40} style={{ color: "var(--orange)" }} />
          </div>
          <h2 style={{ fontSize: 26, marginBottom: 10, fontFamily: "Syne, sans-serif", fontWeight: 700 }}>Confirm Your Email</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 16, lineHeight: 1.6, fontSize: 14 }}>
            Thanks for registering! We've sent a verification link to <strong style={{ color: "white" }}>{form.email}</strong>.
          </p>
          <p style={{ color: "var(--text-dim)", fontSize: 13, marginBottom: 28, lineHeight: 1.5 }}>
            Please click the link in the email to activate your account. Once verified, you can sign in to access your restaurant dashboard.
          </p>
          <Link href="/login" className="btn-primary" style={{ display: "inline-flex", justifyContent: "center", textDecoration: "none", width: "100%", padding: 12 }}>
            Go to Login
          </Link>
        </div>
      );
    }

    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "var(--green-dim)", border: "2px solid var(--green)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <CheckCircle size={40} style={{ color: "var(--green)" }} />
        </div>
        <h2 style={{ fontSize: 28, marginBottom: 10 }}>You're all set!</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 8 }}>Welcome to RestroPOS, {form.name}.</p>
        <p style={{ color: "var(--text-dim)", fontSize: 13 }}>Redirecting to your dashboard...</p>
        <div style={{ marginTop: 24, height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
          <div style={{ height: "100%", background: "var(--orange)", borderRadius: 2, animation: "progress 2s linear forwards" }} />
        </div>
        <style>{`@keyframes progress { from { width: 0 } to { width: 100% } }`}</style>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ fontSize: 30, marginBottom: 8 }}>Start for free</h1>
      <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>14-day trial · No credit card · Setup in 2 hrs</p>

      {error && (
        <div style={{ background: "var(--red-dim)", border: "1px solid var(--red)", borderRadius: 8, padding: "10px 14px", color: "var(--red)", fontSize: 13, marginBottom: 20 }}>
          {error}
        </div>
      )}

      {/* Step indicator */}
      <div style={{ display: "flex", gap: 8, marginBottom: 32, alignItems: "center" }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, flex: i < steps.length - 1 ? 1 : "auto" }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, fontFamily: "Syne, sans-serif",
              background: i <= step ? "var(--orange)" : "var(--bg-card2)",
              color: i <= step ? "white" : "var(--text-dim)",
              border: i === step ? "2px solid var(--orange-light)" : "2px solid transparent",
              transition: "all 0.3s"
            }}>{i + 1}</div>
            <span style={{ fontSize: 12, color: i === step ? "var(--text)" : "var(--text-dim)", fontWeight: i === step ? 600 : 400 }}>{s}</span>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: i < step ? "var(--orange)" : "var(--border)" }} />}
          </div>
        ))}
      </div>

      <form onSubmit={handleNext} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {step === 0 && (
          <>
            <div>
              <label>Your Name *</label>
              <input required placeholder="Ramesh Patel" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label>Email Address *</label>
              <input required type="email" placeholder="you@restaurant.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label>Phone Number *</label>
              <input required placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label>Password *</label>
              <div style={{ position: "relative" }}>
                <input required type={showPass ? "text" : "password"} placeholder="Min 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", display: "flex" }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <label>Restaurant Name *</label>
              <input required placeholder="Spice Garden" value={form.restaurantName} onChange={(e) => setForm({ ...form, restaurantName: e.target.value })} />
            </div>
            <div>
              <label>City *</label>
              <input required placeholder="Ahmedabad" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div>
              <label>Restaurant Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="dine-in">Dine-in Restaurant</option>
                <option value="qsr">Quick Service (QSR)</option>
                <option value="cafe">Café / Bakery</option>
                <option value="cloud">Cloud Kitchen</option>
                <option value="bar">Bar & Lounge</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label>Number of Outlets</label>
              <select value={form.outlets} onChange={(e) => setForm({ ...form, outlets: e.target.value })}>
                <option value="1">1 Outlet</option>
                <option value="2-5">2–5 Outlets</option>
                <option value="6-20">6–20 Outlets</option>
                <option value="20+">20+ Outlets</option>
              </select>
            </div>
          </>
        )}

        <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: "center", padding: "13px", fontSize: 15, marginTop: 4, opacity: loading ? 0.7 : 1 }}>
          {loading ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid white", borderTopColor: "transparent", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
              Setting up...
            </span>
          ) : step === 0 ? "Continue →" : (
            <><UserPlus size={16} /> Create Account</>
          )}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: 24, color: "var(--text-muted)", fontSize: 14 }}>
        Already have an account?{" "}
        <Link href="/login" style={{ color: "var(--orange)", textDecoration: "none", fontWeight: 600 }}>Sign in</Link>
      </p>
    </div>
  );
}
