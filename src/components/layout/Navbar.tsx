"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChefHat } from "lucide-react";

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/integrations", label: "Integrations" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        transition: "all 0.3s",
        background: scrolled ? "rgba(13,13,13,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{
              width: 36, height: 36, background: "var(--orange)", borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <ChefHat size={20} color="white" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: "var(--text)" }}>
              Restro<span style={{ color: "var(--orange)" }}>POS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} style={{
                padding: "8px 14px", borderRadius: 8, textDecoration: "none",
                fontSize: 14, fontWeight: 500,
                color: pathname === link.href ? "var(--orange)" : "var(--text-muted)",
                background: pathname === link.href ? "var(--orange-dim)" : "transparent",
                transition: "all 0.2s",
              }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link href="/login" className="btn-ghost" style={{ padding: "8px 18px", fontSize: 13 }}>
              Login
            </Link>
            <Link href="/register" className="btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>
              Get Free Demo
            </Link>
            <button
              onClick={() => setOpen(!open)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text)", padding: 4, display: "none" }}
              className="mobile-menu-btn"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div style={{
            padding: "16px 0 20px", borderTop: "1px solid var(--border)",
            display: "flex", flexDirection: "column", gap: 4,
          }}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  padding: "10px 14px", borderRadius: 8, textDecoration: "none",
                  fontSize: 15, fontWeight: 500,
                  color: pathname === link.href ? "var(--orange)" : "var(--text)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <Link href="/login" className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Login</Link>
              <Link href="/register" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>Get Demo</Link>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
