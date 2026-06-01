"use client";
import { useState, useEffect } from "react";
import { Search, Plus, Edit2, Trash2, X, Star, Phone, Mail, TrendingUp } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Customer, LoyaltyTier } from "@/lib/store";
import Head from "next/head";
import { formatCurrency } from "@/lib/utils";
const loyaltyColors: Record<LoyaltyTier, { bg: string; color: string }> = {
  Bronze: { bg: "#EAB30822", color: "#EAB308" },
  Silver: { bg: "#3B82F622", color: "#3B82F6" },
  Gold: { bg: "#FF6B2C22", color: "#FF6B2C" },
  Platinum: { bg: "#A855F722", color: "#A855F7" },
};

export default function CustomersPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { customers, addCustomer, updateCustomer, deleteCustomer } = useStore();

  const [search, setSearch] = useState("");
  const [loyaltyFilter, setLoyaltyFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editCust, setEditCust] = useState<Customer | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  if (!mounted) return null;

  const today = new Date().toISOString().split("T")[0];

  const filtered = customers.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search);
    const matchLoyalty = loyaltyFilter === "All" || c.loyalty === loyaltyFilter;
    return matchSearch && matchLoyalty;
  });

  const totalSpentAll = customers.reduce((s, c) => s + c.totalSpent, 0);
  const avgSpend = customers.length > 0 ? Math.round(totalSpentAll / customers.length) : 0;
  const premiumCount = customers.filter((c) => c.loyalty === "Gold" || c.loyalty === "Platinum").length;
  const activeToday = customers.filter((c) => c.lastVisit === today).length;

  const openAdd = () => { setEditCust(null); setForm({ name: "", phone: "", email: "" }); setShowModal(true); };
  const openEdit = (c: Customer) => { setEditCust(c); setForm({ name: c.name, phone: c.phone, email: c.email }); setShowModal(true); };

  const handleSave = () => {
    if (!form.name || !form.phone) return;
    if (editCust) {
      updateCustomer(editCust.id, { name: form.name, phone: form.phone, email: form.email });
    } else {
      addCustomer({ name: form.name, phone: form.phone, email: form.email });
    }
    setShowModal(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Total Customers", value: customers.length, color: "#3B82F6", icon: "👥" },
          { label: "Gold & Platinum", value: premiumCount, color: "#FF6B2C", icon: "⭐" },
          { label: "Avg Spend", value: formatCurrency(avgSpend), color: "#22C55E", icon: "💰" },
          { label: "Active Today", value: activeToday, color: "#A855F7", icon: "🟢" },
        ].map((s) => (
          <div key={s.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>
            <span style={{ fontSize: 22, display: "block", marginBottom: 8 }}>{s.icon}</span>
            <p style={{ fontSize: 24, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color, marginBottom: 2 }}>{s.value}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <Head>
  <title>Customers - Admin Dashboard | RestroPOS</title>
  <meta name="description" content="Manage customers in the RestroPOS admin dashboard." />
  <meta property="og:title" content="Customers - RestroPOS" />
  <meta property="og:description" content="Admin customers page for RestroPOS." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://example.com/dashboard/customers" />
  <meta name="twitter:card" content="summary_large_image" />
</Head>

      <div style={{ display: "flex", gap: 10, justifyContent: "space-between", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
          <div style={{ position: "relative", minWidth: 220 }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
            <input placeholder="Search name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32, height: 36, fontSize: 13 }} />
          </div>
          <select value={loyaltyFilter} onChange={(e) => setLoyaltyFilter(e.target.value)} style={{ height: 36, fontSize: 13 }}>
            {["All", "Bronze", "Silver", "Gold", "Platinum"].map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <button onClick={openAdd} className="btn-primary" style={{ height: 36, padding: "0 18px", fontSize: 13 }}>
          <Plus size={15} /> Add Customer
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Visits</th>
                <th>Total Spent</th>
                <th>Last Visit</th>
                <th>Loyalty</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const lc = loyaltyColors[c.loyalty];
                return (
                  <tr key={c.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: "50%", background: lc.color + "33",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontWeight: 700, fontSize: 13, color: lc.color, flexShrink: 0
                        }}>{c.name[0]}</div>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</span>
                      </div>
                    </td>
                    <td><span style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}><Phone size={11} /> {c.phone}</span></td>
                    <td><span style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}><Mail size={11} /> {c.email}</span></td>
                    <td><span style={{ fontSize: 13, fontWeight: 600 }}>{c.visits}</span></td>
                    <td><span style={{ fontSize: 13, fontWeight: 700, color: "var(--orange)" }}>{formatCurrency(c.totalSpent)}</span></td>
                    <td><span style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.lastVisit}</span></td>
                    <td>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100,
                        background: lc.bg, color: lc.color
                      }}>
                        {c.loyalty === "Gold" || c.loyalty === "Platinum" ? "⭐ " : ""}{c.loyalty}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => openEdit(c)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--bg-card2)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => deleteCustomer(c.id)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--red-dim)", border: "1px solid var(--red)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--red)" }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: "center", padding: 40, color: "var(--text-dim)" }}>No customers found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, width: "100%", maxWidth: 460 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 20 }}>{editCust ? "Edit Customer" : "Add Customer"}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div><label>Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" /></div>
              <div><label>Phone *</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="e.g. 9876543210" /></div>
              <div><label>Email</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" /></div>
              {editCust && (
                <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 14 }}>
                  <p style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 6 }}>Customer Stats (auto-tracked)</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                    <div><p style={{ fontSize: 16, fontWeight: 700, color: "var(--orange)" }}>{editCust.visits}</p><p style={{ fontSize: 11, color: "var(--text-dim)" }}>Visits</p></div>
                    <div><p style={{ fontSize: 16, fontWeight: 700, color: "var(--green)" }}>{formatCurrency(editCust.totalSpent)}</p><p style={{ fontSize: 11, color: "var(--text-dim)" }}>Spent</p></div>
                    <div><p style={{ fontSize: 16, fontWeight: 700, color: loyaltyColors[editCust.loyalty].color }}>{editCust.loyalty}</p><p style={{ fontSize: 11, color: "var(--text-dim)" }}>Tier</p></div>
                  </div>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button onClick={() => setShowModal(false)} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
              <button onClick={handleSave} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                {editCust ? "Save Changes" : "Add Customer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
