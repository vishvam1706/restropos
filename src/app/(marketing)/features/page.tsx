"use client";
import Link from "next/link";
import {
  Zap, Package, ShoppingBag, BarChart3, Users, Globe,
  Utensils, UserCheck, Wifi, Monitor, ArrowRight,
  CheckCircle, Bell, FileText, Printer, Smartphone
} from "lucide-react";

const featureGroups = [
  {
    id: "billing",
    icon: Zap,
    color: "#FF6B2C",
    title: "POS & Billing",
    subtitle: "Lightning-fast billing built for peak hours",
    items: [
      "Generate bills in under 10 seconds",
      "Kitchen Order Ticket (KOT) printing",
      "Split & merge tables",
      "Apply discounts, combos & offers",
      "Offline mode — works without internet",
      "Barcode & QR scanning",
      "Bill number sequencing (online + offline)",
      "Customizable receipt templates",
      "Multiple tax profiles (GST compliant)",
      "Takeaway & delivery billing",
    ],
  },
  {
    id: "orders",
    icon: Utensils,
    color: "#3B82F6",
    title: "Order Management",
    subtitle: "Never miss an order, never confuse a table",
    items: [
      "Dine-in, takeaway, and delivery orders",
      "Floor plan & table occupancy view",
      "Captain ordering app (Android)",
      "KOT to kitchen printer routing",
      "Order status tracking (pending → served)",
      "Real-time order notifications",
      "Modify orders after KOT",
      "Table reservation management",
      "Priority order flagging",
      "Order history & reorder",
    ],
  },
  {
    id: "inventory",
    icon: Package,
    color: "#22C55E",
    title: "Inventory Management",
    subtitle: "Zero wastage. Zero stockouts.",
    items: [
      "Auto-deduct stock on every sale",
      "Raw material consumption tracking",
      "Low-stock alerts & notifications",
      "Purchase order management",
      "Wastage & spoilage tracking",
      "Supplier management & history",
      "Inventory valuation reports",
      "Multi-unit support (kg, litre, piece)",
      "Batch & expiry tracking",
      "Centralised inventory for chains",
    ],
  },
  {
    id: "menu",
    icon: FileText,
    color: "#A855F7",
    title: "Menu Management",
    subtitle: "Update once, reflect everywhere",
    items: [
      "Create categories, sub-categories & items",
      "Add-ons, modifiers & combo builder",
      "Toggle item availability (on/off) in 1 click",
      "Price management per outlet",
      "Push menu changes to Swiggy & Zomato",
      "Veg/Non-veg tagging",
      "Seasonal & time-based menus",
      "Item photos & descriptions",
      "Nutrition & allergen info",
      "Menu PDF export for printing",
    ],
  },
  {
    id: "reports",
    icon: BarChart3,
    color: "#EAB308",
    title: "Reports & Analytics",
    subtitle: "Data-driven decisions, every single day",
    items: [
      "Real-time sales dashboard",
      "Daily, weekly & monthly sales reports",
      "Item-wise sales analysis",
      "Category & channel performance",
      "Sales trend analysis & forecasting",
      "Labor cost & efficiency reports",
      "Inventory usage reports",
      "Export to Excel / PDF",
      "Scheduled email reports",
      "Multi-outlet consolidated reports",
    ],
  },
  {
    id: "online",
    icon: ShoppingBag,
    color: "#EC4899",
    title: "Online Order Integration",
    subtitle: "All aggregators, one screen",
    items: [
      "Swiggy order integration",
      "Zomato order integration",
      "Dunzo delivery integration",
      "Manage all online orders from POS",
      "Auto-accept orders option",
      "Edit prices from POS dashboard",
      "Toggle menu availability for each platform",
      "Order status sync to aggregator",
      "Delivery partner tracking",
      "Online sales analytics",
    ],
  },
  {
    id: "crm",
    icon: Users,
    color: "#06B6D4",
    title: "CRM & Customer Engagement",
    subtitle: "Turn one-time visitors into loyal regulars",
    items: [
      "Customer database & profiles",
      "Full order history per customer",
      "Loyalty points program",
      "SMS campaign management",
      "Feedback collection & analysis",
      "Birthday & anniversary offers",
      "Promotion & discount management",
      "Customer segments & tags",
      "Re-engagement campaigns",
      "WhatsApp ordering (add-on)",
    ],
  },
  {
    id: "employees",
    icon: UserCheck,
    color: "#F97316",
    title: "Employee Management",
    subtitle: "Your team, perfectly organized",
    items: [
      "Staff roles & permissions",
      "Daily attendance tracking",
      "Shift management (morning/evening/both)",
      "Labor cost per shift reports",
      "Role-based access control",
      "Captain app for waiters",
      "Performance metrics per staff",
      "Leave management",
      "Staff activity logs",
      "Multi-outlet staff management",
    ],
  },
  {
    id: "multilocation",
    icon: Globe,
    color: "#84CC16",
    title: "Multi-Location Management",
    subtitle: "Run 1 or 100 outlets from your phone",
    items: [
      "Centralised dashboard for all outlets",
      "Outlet-wise performance comparison",
      "Push menu updates to all branches",
      "Inter-outlet inventory transfer",
      "Branch-level user permissions",
      "Consolidated financial reports",
      "Cloud kitchen support",
      "Franchise management",
      "Custom branding per outlet",
      "Unified customer database",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{
        background: "radial-gradient(ellipse 60% 40% at 50% 0%, #FF6B2C18, transparent)",
        padding: "80px 24px 60px", textAlign: "center"
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div className="badge badge-orange" style={{ display: "inline-flex", marginBottom: 16 }}>Complete Feature Set</div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", marginBottom: 20 }}>
            Every Feature Your<br />Restaurant Needs
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 18, lineHeight: 1.7 }}>
            90+ features across 9 modules — billing, inventory, orders, CRM, analytics, and more. All in one platform.
          </p>
        </div>
      </section>

      {/* Quick Nav */}
      <div style={{ position: "sticky", top: 68, zIndex: 50, background: "rgba(13,13,13,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: 4, padding: "12px 0", minWidth: "max-content" }}>
            {featureGroups.map((g) => (
              <a key={g.id} href={`#${g.id}`} style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                color: "var(--text-muted)", textDecoration: "none", transition: "all 0.2s",
                whiteSpace: "nowrap"
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--orange)"; (e.currentTarget as HTMLElement).style.background = "var(--orange-dim)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                {g.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Sections */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {featureGroups.map((group, idx) => (
          <section key={group.id} id={group.id} style={{
            padding: "80px 0",
            borderBottom: idx < featureGroups.length - 1 ? "1px solid var(--border)" : "none"
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
              <div style={{ order: idx % 2 === 0 ? 0 : 1 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: group.color + "22",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20
                }}>
                  <group.icon size={26} style={{ color: group.color }} />
                </div>
                <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", marginBottom: 10 }}>{group.title}</h2>
                <p style={{ color: "var(--text-muted)", fontSize: 17, marginBottom: 32, lineHeight: 1.7 }}>{group.subtitle}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {group.items.map((item) => (
                    <div key={item} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <CheckCircle size={15} style={{ color: group.color, flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Visual card */}
              <div style={{
                background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20,
                padding: 32, order: idx % 2 === 0 ? 1 : 0,
                borderTop: `4px solid ${group.color}`
              }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 24, alignItems: "center" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: group.color }} />
                  <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "Syne, sans-serif", fontWeight: 600 }}>
                    {group.title} Module
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {group.items.slice(0, 6).map((item, i) => (
                    <div key={i} style={{
                      background: "var(--bg-card2)", borderRadius: 10, padding: "12px 14px",
                      fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5,
                      border: "1px solid var(--border)"
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: group.color, marginBottom: 8 }} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{
          maxWidth: 700, margin: "0 auto",
          background: "linear-gradient(135deg, #FF6B2C15, #FF8C5A08)",
          border: "1px solid var(--orange-glow)", borderRadius: 24, padding: "56px 40px"
        }}>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", marginBottom: 16 }}>Ready to See It in Action?</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 32, fontSize: 16 }}>Book a free demo and we'll walk you through every feature your restaurant needs.</p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: 16, padding: "14px 36px" }}>
            Book Free Demo <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          section > div > div[style*="order: 1"] { order: 0 !important; }
          section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
