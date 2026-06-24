"use client";
import { useState, useEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Plus, Trash2, Download, QrCode, Users, Edit2, Check, X, TableProperties, RefreshCw } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Table, TableStatus } from "@/lib/store";
import { supabase } from "@/lib/supabase";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getOrderUrl(tableId: string, restaurantId: string): string {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}/order/${tableId}?cafe=${restaurantId}`;
}

const STATUS_COLORS: Record<TableStatus, { bg: string; border: string; text: string; label: string }> = {
  available: { bg: "#22C55E18", border: "#22C55E44", text: "#22C55E", label: "Available" },
  occupied:  { bg: "#FF6B2C18", border: "#FF6B2C44", text: "#FF6B2C",  label: "Occupied"  },
  reserved:  { bg: "#3B82F618", border: "#3B82F644", text: "#3B82F6",  label: "Reserved"  },
};

// ─── QR Modal ─────────────────────────────────────────────────────────────────
function QRModal({ table, restaurantId, onClose }: { table: Table; restaurantId: string; onClose: () => void }) {
  const qrRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const url = mounted ? getOrderUrl(table.id, restaurantId) : "";

  const downloadQR = () => {
    const svg = qrRef.current?.querySelector("svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const size = 400;
    canvas.width = size;
    canvas.height = size + 80;
    const ctx = canvas.getContext("2d")!;
    // White background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Draw SVG
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 40, 20, size - 80, size - 80);
      // Table label
      ctx.fillStyle = "#111";
      ctx.font = "bold 22px Syne, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(table.name, size / 2, size - 30);
      ctx.font = "14px DM Sans, sans-serif";
      ctx.fillStyle = "#555";
      ctx.fillText("Scan to order", size / 2, size - 8);
      // Download
      const a = document.createElement("a");
      a.download = `qr-${table.id}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={onClose}
    >
      <div
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: "28px", maxWidth: 400, width: "100%", animation: "fadeUp 0.3s ease forwards" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, marginBottom: 2 }}>{table.name}</h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>QR Code for customer ordering</p>
          </div>
          <button onClick={onClose} style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: "var(--text-muted)", display: "flex" }}>
            <X size={16} />
          </button>
        </div>

        {/* QR Code */}
        <div
          ref={qrRef}
          style={{
            background: "white", borderRadius: 16, padding: 20,
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 16,
          }}
        >
          {mounted && url ? (
            <QRCodeSVG
              value={url}
              size={220}
              level="H"
              includeMargin={false}
              fgColor="#111111"
              bgColor="#ffffff"
            />
          ) : (
            <div style={{ width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center", color: "#ccc" }}>
              Generating…
            </div>
          )}
        </div>

        {/* Table label under QR */}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16 }}>{table.name}</p>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Scan to place your order</p>
        </div>

        {/* URL */}
        <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", marginBottom: 16, wordBreak: "break-all" }}>
          <p style={{ fontSize: 11, color: "var(--text-dim)", marginBottom: 4 }}>Order URL</p>
          <p style={{ fontSize: 12, color: "var(--orange)", fontFamily: "monospace" }}>{url}</p>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={downloadQR}
            style={{
              flex: 1, background: "var(--orange)", border: "none", borderRadius: 10,
              padding: "12px", cursor: "pointer", color: "white",
              fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              boxShadow: "0 4px 16px var(--orange-glow)",
            }}
          >
            <Download size={15} /> Download PNG
          </button>
          <button
            onClick={() => { if (mounted) window.open(url, "_blank"); }}
            style={{
              padding: "12px 16px", background: "var(--bg-card2)", border: "1px solid var(--border)",
              borderRadius: 10, cursor: "pointer", color: "var(--text-muted)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <QrCode size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Add Table Modal ──────────────────────────────────────────────────────────
function AddTableModal({ onClose, onAdd }: { onClose: () => void; onAdd: (name: string, capacity: number) => Promise<void> }) {
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState(4);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    await onAdd(name.trim(), capacity);
    setSaving(false);
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, maxWidth: 380, width: "100%", animation: "fadeUp 0.3s ease forwards" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18 }}>Add New Table</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label>Table Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Table 13" required />
          </div>
          <div>
            <label>Capacity (seats)</label>
            <input type="number" min={1} max={20} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
          </div>
          <button type="submit" className="btn-primary" disabled={saving} style={{ justifyContent: "center" }}>
            {saving ? "Adding..." : "Add Table"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function TablesPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { tables, restaurantId, setTableStatus } = useStore();

  const [qrTable, setQrTable] = useState<Table | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  if (!mounted) return null;

  const stats = {
    total: tables.length,
    available: tables.filter((t) => t.status === "available").length,
    occupied: tables.filter((t) => t.status === "occupied").length,
    reserved: tables.filter((t) => t.status === "reserved").length,
  };

  // ── Add table ────────────────────────────────────────────────────────────────
  const handleAddTable = async (name: string, capacity: number) => {
    const newId = `T${tables.length + 1}`;
    // Optimistic update via setTableStatus pattern (add to store)
    // For now we insert directly to Supabase and then reload
    if (supabase && restaurantId) {
      await supabase.from("tables").insert({
        id: newId,
        name,
        capacity,
        status: "available",
        waiter: null,
        order_id: null,
        restaurant_id: restaurantId,
      });
      // Trigger a soft refresh by toggling state
      window.location.reload();
    } else {
      // Offline: just show a message
      alert(`Table "${name}" would be added. Connect Supabase to persist.`);
    }
  };

  // ── Delete table ─────────────────────────────────────────────────────────────
  const handleDeleteTable = async (tableId: string) => {
    if (!confirm("Delete this table and its QR code?")) return;
    if (supabase && restaurantId) {
      await supabase.from("tables").delete().eq("id", tableId).eq("restaurant_id", restaurantId);
      window.location.reload();
    }
  };

  // ── Update table status ──────────────────────────────────────────────────────
  const handleStatusChange = async (tableId: string, status: TableStatus) => {
    await setTableStatus(tableId, status, null, null);
  };

  return (
    <>
      {qrTable && restaurantId && (
        <QRModal table={qrTable} restaurantId={restaurantId} onClose={() => setQrTable(null)} />
      )}
      {showAddModal && (
        <AddTableModal onClose={() => setShowAddModal(false)} onAdd={handleAddTable} />
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Page Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, marginBottom: 4 }}>
              Tables &amp; QR Codes
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-muted)" }}>
              Generate QR codes for each table so customers can self-order
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => window.location.reload()}
              style={{ padding: "10px 14px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
            >
              <RefreshCw size={14} /> Refresh
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary"
            >
              <Plus size={15} /> Add Table
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[
            { label: "Total Tables", value: stats.total, color: "#888" },
            { label: "Available",    value: stats.available, color: "#22C55E" },
            { label: "Occupied",     value: stats.occupied,  color: "#FF6B2C" },
            { label: "Reserved",     value: stats.reserved,  color: "#3B82F6" },
          ].map((s) => (
            <div key={s.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: "16px 20px" }}>
              <p style={{ fontSize: 28, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</p>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        {!restaurantId && (
          <div style={{ background: "var(--yellow-dim)", border: "1px solid var(--yellow)", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "var(--yellow)" }}>
            ⚠️ Running in offline mode. QR codes will be generated but orders won't sync to a backend. Connect Supabase to enable live ordering.
          </div>
        )}

        {/* QR Info Banner */}
        <div style={{ background: "var(--orange-dim)", border: "1px solid var(--orange-glow)", borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
          <QrCode size={20} style={{ color: "var(--orange)", flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--orange)", marginBottom: 2 }}>How it works</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
              Click <strong style={{ color: "var(--text)" }}>Show QR</strong> on any table → Download the QR PNG → Print and place it on the physical table → Customers scan it with their phone and order directly.
            </p>
          </div>
        </div>

        {/* Tables Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
          {tables.map((table) => {
            const sc = STATUS_COLORS[table.status];
            const isEditing = editingId === table.id;
            const orderUrl = restaurantId ? getOrderUrl(table.id, restaurantId) : "";

            return (
              <div
                key={table.id}
                style={{
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: 16, padding: 20, transition: "all 0.2s",
                  position: "relative", overflow: "hidden",
                }}
              >
                {/* Status stripe */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: sc.text, borderRadius: "16px 16px 0 0" }} />

                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ flex: 1 }}>
                    {isEditing ? (
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          style={{ height: 32, fontSize: 14, padding: "0 10px", flex: 1 }}
                          autoFocus
                        />
                        <button
                          onClick={async () => {
                            if (supabase && restaurantId) {
                              await supabase.from("tables").update({ name: editName }).eq("id", table.id).eq("restaurant_id", restaurantId);
                              window.location.reload();
                            }
                            setEditingId(null);
                          }}
                          style={{ width: 30, height: 30, borderRadius: 6, background: "var(--green-dim)", border: "1px solid var(--green)", cursor: "pointer", color: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          <Check size={14} />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          style={{ width: 30, height: 30, borderRadius: 6, background: "var(--red-dim)", border: "1px solid var(--red)", cursor: "pointer", color: "var(--red)", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18 }}>{table.name}</span>
                        <button
                          onClick={() => { setEditingId(table.id); setEditName(table.name); }}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-dim)", display: "flex", padding: 2 }}
                        >
                          <Edit2 size={12} />
                        </button>
                      </div>
                    )}
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                      <Users size={12} style={{ color: "var(--text-dim)" }} />
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{table.capacity} seats</span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <span style={{
                    padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 600,
                    background: sc.bg, border: `1px solid ${sc.border}`, color: sc.text,
                    fontFamily: "Syne, sans-serif",
                  }}>
                    {sc.label}
                  </span>
                </div>

                {/* Mini QR preview */}
                <div style={{
                  background: "white", borderRadius: 10, padding: 10,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 14, cursor: "pointer",
                }}
                  onClick={() => setQrTable(table)}
                >
                  {restaurantId ? (
                    <QRCodeSVG value={orderUrl || "https://restropos.com"} size={80} level="M" fgColor="#111" bgColor="#fff" />
                  ) : (
                    <div style={{ width: 80, height: 80, display: "flex", alignItems: "center", justifyContent: "center", color: "#ccc", fontSize: 12, textAlign: "center" }}>
                      Connect Supabase for QR
                    </div>
                  )}
                </div>

                {/* Status changer */}
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 11, marginBottom: 4 }}>Change Status</label>
                  <select
                    value={table.status}
                    onChange={(e) => handleStatusChange(table.id, e.target.value as TableStatus)}
                    style={{ height: 34, fontSize: 13 }}
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="reserved">Reserved</option>
                  </select>
                </div>

                {/* Action buttons */}
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => setQrTable(table)}
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: "center", padding: "9px 0", fontSize: 13 }}
                  >
                    <QrCode size={14} /> Show QR
                  </button>
                  <button
                    onClick={() => handleDeleteTable(table.id)}
                    style={{
                      padding: "9px 12px", background: "var(--red-dim)", border: "1px solid var(--red)",
                      borderRadius: 8, cursor: "pointer", color: "var(--red)", display: "flex", alignItems: "center",
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Occupied info */}
                {table.status === "occupied" && table.orderId && (
                  <div style={{ marginTop: 10, padding: "8px 10px", background: "var(--orange-dim)", border: "1px solid var(--orange-glow)", borderRadius: 8 }}>
                    <p style={{ fontSize: 11, color: "var(--orange)", fontWeight: 600 }}>Active Order: {table.orderId}</p>
                    {table.waiter && <p style={{ fontSize: 11, color: "var(--text-muted)" }}>Waiter: {table.waiter}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {tables.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text-dim)" }}>
            <TableProperties size={40} style={{ margin: "0 auto 12px", color: "var(--text-dim)" }} />
            <p style={{ fontSize: 15 }}>No tables yet</p>
            <p style={{ fontSize: 13, marginTop: 4 }}>Click "Add Table" to create your first table and generate a QR code for it.</p>
          </div>
        )}
      </div>
    </>
  );
}
