// src/components/layout/GlobalSettings.tsx
"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { Shield } from "lucide-react";

// Simple global settings UI for platform admins.
export default function GlobalSettings() {
  const { settings, updatePlatformSettings } = useStore(); // assume store exposes these
  const [trialLength, setTrialLength] = useState<number>(settings?.defaultTrialLength ?? 14);
  const [smtpHost, setSmtpHost] = useState<string>(settings?.smtpHost ?? "");
  const [smtpPort, setSmtpPort] = useState<number>(settings?.smtpPort ?? 587);
  const [smtpUser, setSmtpUser] = useState<string>(settings?.smtpUser ?? "");
  const [smtpPass, setSmtpPass] = useState<string>(settings?.smtpPass ?? "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      defaultTrialLength: trialLength,
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass,
    };
    try {
      // Using store action if available, otherwise direct fetch
      if (updatePlatformSettings) {
        await updatePlatformSettings(payload);
      } else {
        await fetch('/api/platform/settings', {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
    } catch (e) {
      console.error("Failed to save settings", e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: "24px", background: "var(--bg)" }}>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, color: "var(--text)" }}>
        Global Platform Settings
      </h2>
      <div style={{ marginTop: 20, maxWidth: 500 }}>
        <label style={labelStyle}>Default Trial Length (days)</label>
        <input
          type="number"
          min={1}
          value={trialLength}
          onChange={(e) => setTrialLength(Number(e.target.value))}
          style={inputStyle}
        />
        <label style={labelStyle}>SMTP Host</label>
        <input value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} style={inputStyle} />
        <label style={labelStyle}>SMTP Port</label>
        <input type="number" value={smtpPort} onChange={(e) => setSmtpPort(Number(e.target.value))} style={inputStyle} />
        <label style={labelStyle}>SMTP User</label>
        <input value={smtpUser} onChange={(e) => setSmtpUser(e.target.value)} style={inputStyle} />
        <label style={labelStyle}>SMTP Password</label>
        <input type="password" value={smtpPass} onChange={(e) => setSmtpPass(e.target.value)} style={inputStyle} />
        <button
          onClick={handleSave}
          disabled={saving}
          style={saveBtnStyle}
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  marginTop: 12,
  marginBottom: 4,
  color: "var(--text-muted)",
  fontSize: 14,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: 6,
  border: "1px solid var(--border)",
  background: "var(--bg-card2)",
  color: "var(--text)",
};

const saveBtnStyle: React.CSSProperties = {
  marginTop: 20,
  padding: "10px 20px",
  background: "var(--orange)",
  color: "white",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};
