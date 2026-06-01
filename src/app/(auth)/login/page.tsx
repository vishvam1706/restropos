"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (supabase) {
        const { data, error: authError } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        });

        if (authError) {
          setError(authError.message);
        } else {
          router.push("/dashboard");
        }
      } else {
        // Simulate auth for offline sandbox
        await new Promise((r) => setTimeout(r, 800));
        if (form.email && form.password) {
          router.push("/dashboard");
        } else {
          setError("Please enter valid credentials.");
        }
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Welcome back</h1>
      <p style={{ color: "var(--text-muted)", fontSize: 15, marginBottom: 36 }}>
        Sign in to your RestroPOS account
      </p>

      {error && (
        <div style={{ background: "var(--red-dim)", border: "1px solid var(--red)", borderRadius: 8, padding: "10px 14px", color: "var(--red)", fontSize: 13, marginBottom: 20 }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <label>Email Address</label>
          <input type="email" required placeholder="you@restaurant.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label>Password</label>
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              required placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={{ paddingRight: 44 }}
            />
            <button type="button" onClick={() => setShowPass(!showPass)} style={{
              position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", display: "flex"
            }}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <a href="#" style={{ fontSize: 13, color: "var(--orange)", textDecoration: "none" }}>Forgot password?</a>
        </div>
        <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: "center", padding: "13px", fontSize: 15, opacity: loading ? 0.7 : 1 }}>
          {loading ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid white", borderTopColor: "transparent", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
              Signing in...
            </span>
          ) : (
            <><LogIn size={16} /> Sign In</>
          )}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: 28, color: "var(--text-muted)", fontSize: 14 }}>
        Don't have an account?{" "}
        <Link href="/register" style={{ color: "var(--orange)", textDecoration: "none", fontWeight: 600 }}>
          Create one free
        </Link>
      </p>

      <div style={{ marginTop: 36, padding: "16px", background: "var(--bg-card)", borderRadius: 10, border: "1px solid var(--border)" }}>
        <p style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 6 }}>Demo credentials:</p>
        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Email: <span style={{ color: "var(--orange)" }}>demo@restropos.com</span></p>
        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Password: <span style={{ color: "var(--orange)" }}>any password</span></p>
      </div>
    </div>
  );
}
