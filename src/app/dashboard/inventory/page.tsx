"use client";
import { useState, useEffect } from "react";
import { Plus, Search, AlertTriangle, Package, Edit2, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import type { InventoryItem } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import Head from "next/head";

export default function InventoryPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem, adjustStock } = useStore();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<InventoryItem | null>(null);
  const [form, setForm] = useState({ name: "", unit: "kg", stock: "", minStock: "", cost: "", category: "Vegetables" });
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [adjustItemId, setAdjustItemId] = useState("");
  const [adjustDelta, setAdjustDelta] = useState("");

  if (!mounted) return null;

  const categories = ["All", ...Array.from(new Set(inventory.map((i) => i.category)))];

  const filtered = inventory.filter((item) => {
    const matchCat = categoryFilter === "All" || item.category === categoryFilter;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const lowStock = inventory.filter((i) => i.stock <= i.minStock);
  const totalValue = inventory.reduce((s, i) => s + i.stock * i.cost, 0);

  const openAdd = () => { setEditItem(null); setForm({ name: "", unit: "kg", stock: "", minStock: "", cost: "", category: "Vegetables" }); setShowModal(true); };
  const openEdit = (item: InventoryItem) => { setEditItem(item); setForm({ name: item.name, unit: item.unit, stock: String(item.stock), minStock: String(item.minStock), cost: String(item.cost), category: item.category }); setShowModal(true); };

  const handleSave = () => {
    if (!form.name) return;
    if (editItem) {
      updateInventoryItem(editItem.id, { name: form.name, unit: form.unit, stock: Number(form.stock), minStock: Number(form.minStock), cost: Number(form.cost), category: form.category });
    } else {
      addInventoryItem({ name: form.name, unit: form.unit, stock: Number(form.stock), minStock: Number(form.minStock), cost: Number(form.cost), category: form.category });
    }
    setShowModal(false);
  };

  const openAdjust = (item: InventoryItem) => {
    setAdjustItemId(item.id);
    setAdjustDelta("");
    setShowAdjustModal(true);
  };

  const handleAdjust = () => {
    if (!adjustDelta) return;
    adjustStock(adjustItemId, Number(adjustDelta));
    setShowAdjustModal(false);
  };

  const adjustItem = inventory.find((i) => i.id === adjustItemId);

  return (
    <>
      <Head>
        <title>Inventory - Admin Dashboard | RestroPOS</title>
        <meta name="description" content="Manage inventory items in the RestroPOS admin dashboard." />
        <meta property="og:title" content="Inventory - RestroPOS" />
        <meta property="og:description" content="Admin inventory page for RestroPOS." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://example.com/dashboard/inventory" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* KPI */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Total Items", value: inventory.length, color: "#3B82F6", icon: "📦" },
          { label: "Low Stock Alerts", value: lowStock.length, color: "#EAB308", icon: "⚠️" },
          { label: "Out of Stock", value: inventory.filter((i) => i.stock === 0).length, color: "#EF4444", icon: "❌" },
          { label: "Inventory Value", value: formatCurrency(totalValue), color: "#22C55E", icon: "💰" },
        ].map((s) => (
          <div key={s.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
            </div>
            <p style={{ fontSize: 24, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color, marginBottom: 2 }}>{s.value}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Low stock warning */}
      {lowStock.length > 0 && (
        <div style={{ background: "var(--yellow-dim)", border: "1px solid #EAB30866", borderRadius: 12, padding: "14px 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <AlertTriangle size={16} style={{ color: "var(--yellow)" }} />
            <span style={{ fontWeight: 600, fontSize: 14, color: "var(--yellow)" }}>Low Stock Alert — {lowStock.length} items need restocking</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {lowStock.map((item) => (
              <span key={item.id} style={{ background: "#EAB30822", border: "1px solid #EAB30844", borderRadius: 6, padding: "4px 10px", fontSize: 12, color: "var(--text-muted)" }}>
                {item.name}: <strong style={{ color: "var(--yellow)" }}>{item.stock} {item.unit}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, justifyContent: "space-between", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
          <div style={{ position: "relative", minWidth: 220 }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
            <input placeholder="Search items..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32, height: 36, fontSize: 13 }} />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={{ height: 36, fontSize: 13 }}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={openAdd} className="btn-primary" style={{ height: 36, padding: "0 18px", fontSize: 13 }}>
          <Plus size={15} /> Add Item
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Min Stock</th>
                <th>Unit Cost</th>
                <th>Stock Value</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const isLow = item.stock <= item.minStock;
                const isOut = item.stock === 0;
                return (
                  <tr key={item.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Package size={14} style={{ color: "var(--text-dim)" }} />
                        <span style={{ fontWeight: 500, fontSize: 13 }}>{item.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-blue" style={{ fontSize: 11 }}>{item.category}</span></td>
                    <td>
                      <span style={{ fontWeight: 700, color: isOut ? "var(--red)" : isLow ? "var(--yellow)" : "var(--text)" }}>
                        {item.stock} {item.unit}
                      </span>
                    </td>
                    <td><span style={{ fontSize: 13, color: "var(--text-muted)" }}>{item.minStock} {item.unit}</span></td>
                    <td><span style={{ fontSize: 13 }}>₹{item.cost}/{item.unit}</span></td>
                    <td><span style={{ fontSize: 13, fontWeight: 600, color: "var(--green)" }}>{formatCurrency(item.stock * item.cost)}</span></td>
                    <td>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100,
                        background: isOut ? "var(--red-dim)" : isLow ? "var(--yellow-dim)" : "var(--green-dim)",
                        color: isOut ? "var(--red)" : isLow ? "var(--yellow)" : "var(--green)"
                      }}>
                        {isOut ? "Out of Stock" : isLow ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td><span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.lastUpdated}</span></td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => openAdjust(item)} style={{ height: 30, borderRadius: 6, background: "var(--blue-dim)", border: "1px solid var(--blue)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 11, color: "var(--blue)", padding: "0 8px" }}>
                          ±
                        </button>
                        <button onClick={() => openEdit(item)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--bg-card2)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => deleteInventoryItem(item.id)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--red-dim)", border: "1px solid var(--red)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--red)" }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ textAlign: "center", padding: 40, color: "var(--text-dim)" }}>No items found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, width: "100%", maxWidth: 480 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 20 }}>{editItem ? "Edit Item" : "Add Inventory Item"}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div><label>Item Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Tomatoes" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {["Meat", "Dairy", "Grains", "Vegetables", "Oils", "Spices", "Others"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label>Unit</label>
                  <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                    {["kg", "litre", "piece", "gram", "ml", "dozen"].map((u) => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <div><label>Current Stock</label><input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="0" /></div>
                <div><label>Min Stock</label><input type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} placeholder="0" /></div>
                <div><label>Cost per Unit (₹)</label><input type="number" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} placeholder="0" /></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button onClick={() => setShowModal(false)} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
              <button onClick={handleSave} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                {editItem ? "Save Changes" : "Add Item"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Adjust Stock Modal */}
      {showAdjustModal && adjustItem && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, width: "100%", maxWidth: 400 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 18 }}>Adjust Stock</h2>
              <button onClick={() => setShowAdjustModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{adjustItem.name}</p>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Current: <strong style={{ color: "var(--orange)" }}>{adjustItem.stock} {adjustItem.unit}</strong></p>
            </div>
            <div>
              <label>Adjustment (use negative to deduct)</label>
              <input type="number" value={adjustDelta} onChange={(e) => setAdjustDelta(e.target.value)} placeholder="e.g. 5 or -3" style={{ marginBottom: 8 }} />
              {adjustDelta && (
                <p style={{ fontSize: 12, color: Number(adjustDelta) >= 0 ? "var(--green)" : "var(--red)" }}>
                  New stock will be: {Math.max(0, adjustItem.stock + Number(adjustDelta))} {adjustItem.unit}
                </p>
              )}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => setShowAdjustModal(false)} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
              <button onClick={handleAdjust} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>Update Stock</button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
