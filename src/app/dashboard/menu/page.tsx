"use client";
import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, X, ToggleLeft, ToggleRight } from "lucide-react";
import { useStore } from "@/lib/store";
import Head from "next/head";
import type { MenuItem, MenuCategory } from "@/lib/store";

export default function MenuPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const {
    menuItems,
    menuCategories,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuItemAvailability,
    addMenuCategory,
    deleteMenuCategory,
  } = useStore();

  const [selectedCat, setSelectedCat] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState({
    name: "",
    category: "Starters",
    price: "",
    cost: "",
    veg: true,
    image: "🍽️",
  });
  const [showCatModal, setShowCatModal] = useState(false);
  const [catName, setCatName] = useState("");

  if (!mounted) return null;

  const filtered = menuItems.filter((item) => {
    const matchCat = selectedCat === "All" || item.category === selectedCat;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openAdd = () => {
    setEditItem(null);
    setForm({ name: "", category: menuCategories[0]?.name ?? "Starters", price: "", cost: "", veg: true, image: "🍽️" });
    setShowModal(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({ name: item.name, category: item.category, price: String(item.price), cost: String(item.cost), veg: item.veg, image: item.image });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price) return;
    if (editItem) {
      updateMenuItem(editItem.id, {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        cost: Number(form.cost),
        veg: form.veg,
        image: form.image,
      });
    } else {
      addMenuItem({
        name: form.name,
        category: form.category,
        price: Number(form.price),
        cost: Number(form.cost),
        veg: form.veg,
        image: form.image,
        available: true,
      });
    }
    setShowModal(false);
  };

  const handleAddCategory = () => {
    if (!catName.trim()) return;
    addMenuCategory(catName.trim());
    setCatName("");
  };

  const icons = ["🍽️", "🍗", "🧀", "🍚", "🍛", "🥬", "🫕", "🍜", "🍢", "☕", "🥭", "🎁", "🍮", "🥢", "🫓", "🌾", "🍕", "🥗", "🍖", "🧆"];
  return (
    <>
      <Head>
        <title>Menu - Admin Dashboard | RestroPOS</title>
        <meta name="description" content="Manage menu items in the RestroPOS admin dashboard." />
        <meta property="og:title" content="Menu - RestroPOS" />
        <meta property="og:description" content="Admin menu page for RestroPOS." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://example.com/dashboard/menu" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Total Items", value: menuItems.length, color: "#3B82F6" },
          { label: "Available", value: menuItems.filter((i) => i.available).length, color: "#22C55E" },
          { label: "Unavailable", value: menuItems.filter((i) => !i.available).length, color: "#EF4444" },
          { label: "Categories", value: menuCategories.length, color: "#FF6B2C" },
        ].map((s) => (
          <div key={s.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }}>
            <p style={{ fontSize: 26, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, justifyContent: "space-between", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
          <div style={{ position: "relative", minWidth: 220 }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
            <input placeholder="Search items..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32, height: 36, fontSize: 13 }} />
          </div>
          <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
            {["All", ...menuCategories.map((c) => c.name)].map((cat) => (
              <button key={cat} onClick={() => setSelectedCat(cat)} style={{
                padding: "0 14px", height: 36, borderRadius: 8, border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", fontFamily: "Syne, sans-serif",
                transition: "all 0.15s",
                background: selectedCat === cat ? "var(--orange)" : "var(--bg-card)",
                color: selectedCat === cat ? "white" : "var(--text-muted)",
                outline: selectedCat !== cat ? "1px solid var(--border)" : "none",
              }}>{cat}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowCatModal(true)} className="btn-ghost" style={{ height: 36, padding: "0 14px", fontSize: 13 }}>
            Manage Categories
          </button>
          <button onClick={openAdd} className="btn-primary" style={{ height: 36, padding: "0 18px", fontSize: 13 }}>
            <Plus size={15} /> Add Item
          </button>
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
        {filtered.map((item) => (
          <div key={item.id} style={{
            background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14,
            overflow: "hidden", opacity: item.available ? 1 : 0.6, transition: "all 0.2s"
          }}>
            <div style={{ background: "var(--bg-card2)", height: 90, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, position: "relative" }}>
              {item.image}
              <div style={{
                position: "absolute", top: 8, left: 8, width: 10, height: 10, borderRadius: "50%",
                background: item.veg ? "var(--green)" : "var(--red)",
                border: `2px solid ${item.veg ? "#22c55e55" : "#ef444455"}`
              }} />
            </div>
            <div style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <h4 style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>{item.name}</h4>
                <button onClick={() => toggleMenuItemAvailability(item.id)} style={{ background: "none", border: "none", cursor: "pointer", flexShrink: 0, marginLeft: 4, color: item.available ? "var(--green)" : "var(--text-dim)" }}>
                  {item.available ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                </button>
              </div>
              <p style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 8 }}>{item.category}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16, color: "var(--orange)" }}>₹{item.price}</span>
                <span style={{ fontSize: 11, color: "var(--text-dim)" }}>Cost: ₹{item.cost}</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => openEdit(item)} style={{ flex: 1, height: 30, borderRadius: 6, background: "var(--bg-card2)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 12, color: "var(--text-muted)" }}>
                  <Edit2 size={12} /> Edit
                </button>
                <button onClick={() => deleteMenuItem(item.id)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--red-dim)", border: "1px solid var(--red)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--red)" }}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: "var(--text-dim)" }}>
            <p style={{ fontSize: 36, marginBottom: 8 }}>🍽️</p>
            <p>No items found</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, width: "100%", maxWidth: 500 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 20 }}>{editItem ? "Edit Menu Item" : "Add Menu Item"}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div><label>Item Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Paneer Tikka" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {menuCategories.map((c) => <option key={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div><label>Type</label>
                  <select value={form.veg ? "veg" : "non-veg"} onChange={(e) => setForm({ ...form, veg: e.target.value === "veg" })}>
                    <option value="veg">Vegetarian</option>
                    <option value="non-veg">Non-Vegetarian</option>
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label>Selling Price (₹) *</label><input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0" /></div>
                <div><label>Cost Price (₹)</label><input type="number" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} placeholder="0" /></div>
              </div>
              <div>
                <label>Item Icon</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {icons.map((icon) => (
                    <button key={icon} onClick={() => setForm({ ...form, image: icon })} style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: form.image === icon ? "var(--orange-dim)" : "var(--bg-card2)",
                      border: form.image === icon ? "2px solid var(--orange)" : "1px solid var(--border)",
                      cursor: "pointer", fontSize: 18
                    }}>{icon}</button>
                  ))}
                </div>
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

      {/* Category Modal */}
      {showCatModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, width: "100%", maxWidth: 420 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 20 }}>Manage Categories</h2>
              <button onClick={() => setShowCatModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <input value={catName} onChange={(e) => setCatName(e.target.value)} placeholder="New category name..." style={{ flex: 1 }} onKeyDown={(e) => e.key === "Enter" && handleAddCategory()} />
              <button onClick={handleAddCategory} className="btn-primary" style={{ padding: "0 16px" }}><Plus size={15} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 300, overflowY: "auto" }}>
              {menuCategories.map((cat) => (
                <div key={cat.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-card2)", borderRadius: 8, padding: "10px 14px" }}>
                  <span style={{ fontSize: 14 }}>{cat.name}</span>
                  <button onClick={() => deleteMenuCategory(cat.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--red)" }}><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
