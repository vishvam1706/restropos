// src/components/layout/RestaurantDirectory.tsx
"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { Shield } from "lucide-react";

// Simple directory showing all restaurants (tenants) with basic info and actions
export default function RestaurantDirectory() {
  const { restaurants, setActiveTenant } = useStore();
  const [search, setSearch] = useState("");
  const filtered = restaurants?.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "24px", background: "var(--bg)" }}>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, color: "var(--text)" }}>
        Restaurant Directory
      </h2>
      <div style={{ marginTop: 16, marginBottom: 12 }}>
        <input
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px 12px", width: "100%", maxWidth: 300, borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg-card2)", color: "var(--text)" }}
        />
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Plan</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered && filtered.length > 0 ? (
            filtered.map((r) => (
              <tr key={r.id} style={trStyle}>
                <td style={tdStyle}>{r.name}</td>
                <td style={tdStyle}>{r.subscription_status ?? "none"}</td>
                <td style={tdStyle}>{r.plan ?? "Free"}</td>
                <td style={tdStyle}>
                  <button
                    onClick={() => setActiveTenant(r.id)}
                    style={actionBtnStyle}
                  >
                    <Shield size={14} style={{ marginRight: 4 }} />
                    Switch to Workspace
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} style={{ ...tdStyle, textAlign: "center", padding: "24px" }}>
                No restaurants found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "8px",
  background: "var(--bg-card)",
  color: "var(--text-muted)",
  borderBottom: "1px solid var(--border)",
};
const trStyle: React.CSSProperties = {
  borderBottom: "1px solid var(--border)",
};
const tdStyle: React.CSSProperties = {
  padding: "8px",
  color: "var(--text)",
};
const actionBtnStyle: React.CSSProperties = {
  background: "var(--orange)",
  color: "white",
  border: "none",
  borderRadius: 4,
  padding: "6px 10px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
};
