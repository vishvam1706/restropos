"use client";
import { useState } from "react";
import { Save, Store, Globe, Bell, Shield, Printer, ChevronRight } from "lucide-react";

const settingsTabs = [
  { id: "restaurant", label: "Restaurant Info", icon: Store },
  { id: "integrations", label: "Integrations", icon: Globe },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "printing", label: "Printing", icon: Printer },
];

const integrations = [
  { name: "Swiggy", desc: "Receive and manage Swiggy orders directly in your POS", icon: "🟠", connected: true },
  { name: "Zomato", desc: "Sync Zomato orders and manage menu from dashboard", icon: "🔴", connected: true },
  { name: "Dunzo", desc: "Hyperlocal delivery partner integration", icon: "🛵", connected: false },
  { name: "Tally", desc: "Automatically sync sales data to Tally accounting", icon: "📊", connected: false },
  { name: "WhatsApp Business", desc: "Send order confirmations and promotions via WhatsApp", icon: "💬", connected: false },
  { name: "SMS Gateway", desc: "Bulk SMS for loyalty campaigns and notifications", icon: "📱", connected: true },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("restaurant");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    restaurantName: "Spice Garden",
    ownerName: "Suresh Nair",
    phone: "+91 79692 23344",
    email: "contact@spicegarden.com",
    address: "123, CG Road, Navrangpura, Ahmedabad 380009",
    gstin: "24AABCS1429B1ZB",
    fssai: "12345678901234",
    currency: "INR",
    timezone: "Asia/Kolkata",
    tableCount: "12",
    kotPrinter: "Kitchen",
    billPrinter: "Counter",
  });

  const [notifications, setNotifications] = useState({
    lowStock: true, newOrder: true, dailyReport: true, smsAlerts: false, emailReports: true
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20, alignItems: "start" }}>
      {/* Sidebar */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        {settingsTabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            width: "100%", padding: "13px 16px", background: activeTab === tab.id ? "var(--orange-dim)" : "none",
            border: "none", borderRight: activeTab === tab.id ? "3px solid var(--orange)" : "3px solid transparent",
            cursor: "pointer", display: "flex", alignItems: "center", gap: 10, transition: "all 0.15s"
          }}>
            <tab.icon size={16} style={{ color: activeTab === tab.id ? "var(--orange)" : "var(--text-muted)" }} />
            <span style={{ fontSize: 14, fontWeight: activeTab === tab.id ? 600 : 400, color: activeTab === tab.id ? "var(--orange)" : "var(--text-muted)" }}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 28 }}>
        {/* Restaurant Info */}
        {activeTab === "restaurant" && (
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 24 }}>Restaurant Information</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div><label>Restaurant Name</label><input value={form.restaurantName} onChange={(e) => setForm({ ...form, restaurantName: e.target.value })} /></div>
                <div><label>Owner Name</label><input value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div><label>Phone Number</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                <div><label>Email Address</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              </div>
              <div><label>Full Address</label><textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div><label>GSTIN</label><input value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} /></div>
                <div><label>FSSAI License No.</label><input value={form.fssai} onChange={(e) => setForm({ ...form, fssai: e.target.value })} /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                <div><label>Currency</label>
                  <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="AED">AED (د.إ)</option>
                  </select>
                </div>
                <div><label>Timezone</label>
                  <select value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}>
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                    <option value="Africa/Johannesburg">Africa/Johannesburg (SAST)</option>
                  </select>
                </div>
                <div><label>Total Tables</label><input type="number" value={form.tableCount} onChange={(e) => setForm({ ...form, tableCount: e.target.value })} /></div>
              </div>
            </div>
            <button onClick={handleSave} className="btn-primary" style={{ marginTop: 24, padding: "10px 28px" }}>
              <Save size={15} /> {saved ? "✓ Saved!" : "Save Changes"}
            </button>
          </div>
        )}

        {/* Integrations */}
        {activeTab === "integrations" && (
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>Integrations</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 24 }}>Connect RestroPOS with your favourite platforms</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {integrations.map((intg) => (
                <div key={intg.name} style={{
                  background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 12,
                  padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 28 }}>{intg.icon}</span>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <h4 style={{ fontSize: 15 }}>{intg.name}</h4>
                        {intg.connected && <span className="badge badge-green" style={{ fontSize: 10, padding: "2px 8px" }}>Connected</span>}
                      </div>
                      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{intg.desc}</p>
                    </div>
                  </div>
                  <button style={{
                    padding: "7px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
                    fontFamily: "Syne, sans-serif", transition: "all 0.2s",
                    background: intg.connected ? "var(--red-dim)" : "var(--orange)",
                    color: intg.connected ? "var(--red)" : "white",
                    border: intg.connected ? "1px solid var(--red)" : "none",
                  }}>
                    {intg.connected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 24 }}>Notification Settings</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { key: "lowStock", label: "Low Stock Alerts", desc: "Get notified when inventory falls below minimum level" },
                { key: "newOrder", label: "New Order Alerts", desc: "Sound/notification for every new incoming order" },
                { key: "dailyReport", label: "Daily Sales Report", desc: "Receive daily summary at end of business day" },
                { key: "emailReports", label: "Email Reports", desc: "Weekly analytics report sent to your email" },
                { key: "smsAlerts", label: "SMS Alerts", desc: "Critical alerts sent via SMS (charges apply)" },
              ].map(({ key, label, desc }) => (
                <div key={key} style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{label}</h4>
                    <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{desc}</p>
                  </div>
                  <button onClick={() => setNotifications((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))} style={{
                    width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer", transition: "all 0.25s", position: "relative",
                    background: notifications[key as keyof typeof notifications] ? "var(--orange)" : "var(--border-light)"
                  }}>
                    <span style={{
                      position: "absolute", top: 3, left: notifications[key as keyof typeof notifications] ? 22 : 2,
                      width: 18, height: 18, borderRadius: "50%", background: "white", transition: "left 0.25s",
                      display: "block"
                    }} />
                  </button>
                </div>
              ))}
            </div>
            <button onClick={handleSave} className="btn-primary" style={{ marginTop: 24 }}>
              <Save size={15} /> {saved ? "✓ Saved!" : "Save Preferences"}
            </button>
          </div>
        )}

        {/* Security */}
        {activeTab === "security" && (
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 24 }}>Security & Access</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}>
                <h3 style={{ fontSize: 16, marginBottom: 16 }}>Change Password</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div><label>Current Password</label><input type="password" placeholder="••••••••" /></div>
                  <div><label>New Password</label><input type="password" placeholder="••••••••" /></div>
                  <div><label>Confirm New Password</label><input type="password" placeholder="••••••••" /></div>
                </div>
                <button className="btn-primary" style={{ marginTop: 16 }}>Update Password</button>
              </div>
              <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h3 style={{ fontSize: 15, marginBottom: 4 }}>Two-Factor Authentication</h3>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Add extra security to your account</p>
                  </div>
                  <button className="btn-ghost" style={{ fontSize: 13, padding: "8px 18px" }}>Enable 2FA</button>
                </div>
              </div>
              <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h3 style={{ fontSize: 15, marginBottom: 4 }}>Active Sessions</h3>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Manage devices logged into your account</p>
                  </div>
                  <button className="btn-ghost" style={{ fontSize: 13, padding: "8px 18px" }}>View Sessions</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Printing */}
        {activeTab === "printing" && (
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 24 }}>Printing Settings</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div><label>KOT Printer</label>
                  <select value={form.kotPrinter} onChange={(e) => setForm({ ...form, kotPrinter: e.target.value })}>
                    <option value="Kitchen">Kitchen Printer</option>
                    <option value="Counter">Counter Printer</option>
                    <option value="Bar">Bar Printer</option>
                  </select>
                </div>
                <div><label>Bill Printer</label>
                  <select value={form.billPrinter} onChange={(e) => setForm({ ...form, billPrinter: e.target.value })}>
                    <option value="Counter">Counter Printer</option>
                    <option value="Kitchen">Kitchen Printer</option>
                  </select>
                </div>
              </div>
              <div><label>Paper Size</label>
                <select>
                  <option>80mm (Standard Thermal)</option>
                  <option>58mm (Narrow)</option>
                  <option>A4</option>
                </select>
              </div>
              {[
                { label: "Print restaurant logo on bill", defaultChecked: true },
                { label: "Print GST breakdown on bill", defaultChecked: true },
                { label: "Print 'Thank You' message", defaultChecked: true },
                { label: "Auto-print KOT on order", defaultChecked: false },
              ].map((opt) => (
                <label key={opt.label} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: 0 }}>
                  <input type="checkbox" defaultChecked={opt.defaultChecked} style={{ width: 16, height: 16, accentColor: "var(--orange)", cursor: "pointer" }} />
                  <span style={{ fontSize: 14, color: "var(--text)" }}>{opt.label}</span>
                </label>
              ))}
            </div>
            <button onClick={handleSave} className="btn-primary" style={{ marginTop: 24 }}>
              <Save size={15} /> {saved ? "✓ Saved!" : "Save Settings"}
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 220px 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
