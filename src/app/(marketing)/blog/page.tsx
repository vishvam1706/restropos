"use client";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";

const posts = [
  { slug: "reduce-food-wastage", title: "10 Proven Ways to Reduce Food Wastage in Your Restaurant", excerpt: "Food wastage costs the average Indian restaurant ₹15,000–₹40,000 every month. Here are 10 actionable strategies to cut waste and boost profitability.", category: "Operations", readTime: 8, author: "Rohan Gupta", date: "Jan 12, 2024", image: "🗑️" },
  { slug: "swiggy-zomato-tips", title: "How to Maximize Orders on Swiggy & Zomato in 2024", excerpt: "Online orders now make up 35% of restaurant revenue on average. Here's how to optimize your listing and dominate delivery platforms.", category: "Online Orders", readTime: 10, author: "Divya Nair", date: "Jan 8, 2024", image: "📱" },
  { slug: "inventory-management-guide", title: "The Complete Guide to Restaurant Inventory Management", excerpt: "From setting par levels to tracking wastage — this is the definitive guide to managing your restaurant's inventory like a pro.", category: "Inventory", readTime: 15, author: "Arjun Patel", date: "Jan 4, 2024", image: "📦" },
  { slug: "gst-restaurant-guide", title: "GST for Restaurants: Everything You Need to Know in 2024", excerpt: "AC vs non-AC, composite levy, input tax credit — GST for restaurants is complex. We've broken it down into plain English.", category: "Finance", readTime: 12, author: "Meera Shah", date: "Dec 28, 2023", image: "📋" },
  { slug: "customer-loyalty-programs", title: "Building a Loyalty Program That Actually Works", excerpt: "Points, cashback, tiered rewards — which loyalty strategy works best for restaurants? We analyzed data from 10,000+ restaurants.", category: "CRM", readTime: 7, author: "Divya Nair", date: "Dec 22, 2023", image: "⭐" },
  { slug: "cloud-kitchen-guide", title: "Starting a Cloud Kitchen in India: The 2024 Guide", excerpt: "Low capex, high margins, no front-of-house — cloud kitchens are booming. Here's everything you need to launch successfully.", category: "Business", readTime: 14, author: "Arjun Patel", date: "Dec 18, 2023", image: "☁️" },
  { slug: "staff-management-tips", title: "How to Reduce Staff Turnover in Your Restaurant", excerpt: "The restaurant industry has 70%+ annual turnover. Here are proven strategies to retain your best team members.", category: "HR", readTime: 9, author: "Rohan Gupta", date: "Dec 14, 2023", image: "👥" },
  { slug: "pos-selection-guide", title: "How to Choose the Right POS for Your Restaurant", excerpt: "Speed, features, integrations, price — what matters most when selecting a POS system? A clear framework to help you decide.", category: "Technology", readTime: 11, author: "Meera Shah", date: "Dec 10, 2023", image: "🖥️" },
];

const categories = ["All", "Operations", "Online Orders", "Inventory", "Finance", "CRM", "Business", "HR", "Technology"];

export default function BlogPage() {
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: "center", padding: "80px 24px 60px", background: "radial-gradient(ellipse 60% 40% at 50% 0%, #FF6B2C18, transparent)" }}>
        <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>Restaurant Insights</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", marginBottom: 16 }}>The RestroPOS Blog</h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18, maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
          Tips, guides, and stories from the world of restaurant management.
        </p>
      </section>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        {/* Featured */}
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20,
          padding: 40, marginBottom: 48, display: "grid", gridTemplateColumns: "1fr 2fr", gap: 40,
          alignItems: "center"
        }}>
          <div style={{
            background: "linear-gradient(135deg, var(--orange-dim), var(--bg-card2))",
            borderRadius: 16, height: 200, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 80
          }}>
            {featured.image}
          </div>
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <span className="badge badge-orange">{featured.category}</span>
              <span style={{ color: "var(--text-dim)", fontSize: 13, display: "flex", alignItems: "center", gap: 4 }}>
                <Clock size={12} /> {featured.readTime} min read
              </span>
            </div>
            <h2 style={{ fontSize: "clamp(20px, 2.5vw, 28px)", marginBottom: 12, lineHeight: 1.4 }}>{featured.title}</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{featured.excerpt}</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--orange)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", fontWeight: 700 }}>
                  {featured.author[0]}
                </div>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{featured.author} · {featured.date}</span>
              </div>
              <Link href={`/blog/${featured.slug}`} className="btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>
                Read Article <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <div className="card" style={{ transition: "all 0.2s", height: "100%" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
              >
                <div style={{
                  background: "var(--bg-card2)", borderRadius: 12, height: 100, display: "flex",
                  alignItems: "center", justifyContent: "center", fontSize: 48, marginBottom: 16
                }}>
                  {post.image}
                </div>
                <span className="badge badge-orange" style={{ marginBottom: 10 }}>{post.category}</span>
                <h3 style={{ fontSize: 15, lineHeight: 1.4, marginBottom: 8, marginTop: 8 }}>{post.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>
                  {post.excerpt.substring(0, 100)}...
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto" }}>
                  <Clock size={12} style={{ color: "var(--text-dim)" }} />
                  <span style={{ fontSize: 12, color: "var(--text-dim)" }}>{post.readTime} min · {post.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: 1fr 2fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
