"use client";
import { useState, useEffect } from "react";
import { Search, Plus, Edit2, Trash2, X, UserCheck, Phone } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Employee } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import Head from "next/head";

const roleColors: Record<string, string> = {
  Manager: "#A855F7",
  Chef: "#FF6B2C",
  Captain: "#3B82F6",
  Waiter: "#22C55E",
  Cashier: "#EAB308",
};

export default function EmployeesPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { employees, addEmployee, updateEmployee, deleteEmployee } = useStore();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editEmp, setEditEmp] = useState<Employee | null>(null);
  const [form, setForm] = useState({
    name: "", role: "Waiter", phone: "", status: "active" as "active" | "inactive",
    salary: "", shift: "Morning", joinDate: new Date().toISOString().split("T")[0], attendance: "95"
  });

  if (!mounted) return null;

  const filtered = employees.filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.phone.includes(search);
    const matchRole = roleFilter === "All" || e.role === roleFilter;
    const matchStatus = statusFilter === "All" || e.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const activeEmployees = employees.filter((e) => e.status === "active");
  const totalPayroll = activeEmployees.reduce((s, e) => s + e.salary, 0);
  const avgAttendance = employees.length > 0
    ? Math.round(employees.reduce((s, e) => s + e.attendance, 0) / employees.length)
    : 0;

  const openAdd = () => {
    setEditEmp(null);
    setForm({ name: "", role: "Waiter", phone: "", status: "active", salary: "", shift: "Morning", joinDate: new Date().toISOString().split("T")[0], attendance: "95" });
    setShowModal(true);
  };

  const openEdit = (emp: Employee) => {
    setEditEmp(emp);
    setForm({
      name: emp.name, role: emp.role, phone: emp.phone, status: emp.status,
      salary: String(emp.salary), shift: emp.shift, joinDate: emp.joinDate, attendance: String(emp.attendance)
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.salary) return;
    const data = {
      name: form.name, role: form.role, phone: form.phone, status: form.status as "active" | "inactive",
      salary: Number(form.salary), shift: form.shift, joinDate: form.joinDate, attendance: Number(form.attendance),
      pin: null as string | null
    };
    if (editEmp) {
      updateEmployee(editEmp.id, data);
    } else {
      addEmployee({ ...data, pin: "1234" });
    }
    setShowModal(false);
  };

  return (
    <>
      <Head>
        <title>Employees - Admin Dashboard | RestroPOS</title>
        <meta name="description" content="Manage employees in the RestroPOS admin dashboard." />
        <meta property="og:title" content="Employees - RestroPOS" />
        <meta property="og:description" content="Admin employees page for RestroPOS." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://example.com/dashboard/employees" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Total Staff", value: employees.length, color: "#3B82F6", icon: "👥" },
          { label: "Active", value: activeEmployees.length, color: "#22C55E", icon: "✅" },
          { label: "Monthly Payroll", value: formatCurrency(totalPayroll), color: "#FF6B2C", icon: "💰" },
          { label: "Avg Attendance", value: `${avgAttendance}%`, color: "#A855F7", icon: "📊" },
        ].map((s) => (
          <div key={s.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>
            <span style={{ fontSize: 22, display: "block", marginBottom: 8 }}>{s.icon}</span>
            <p style={{ fontSize: 24, fontFamily: "Syne, sans-serif", fontWeight: 800, color: s.color, marginBottom: 2 }}>{s.value}</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, justifyContent: "space-between", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
          <div style={{ position: "relative", minWidth: 220 }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }} />
            <input placeholder="Search name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32, height: 36, fontSize: 13 }} />
          </div>
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} style={{ height: 36, fontSize: 13 }}>
            {["All", "Manager", "Chef", "Captain", "Waiter", "Cashier"].map((r) => <option key={r}>{r}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ height: 36, fontSize: 13 }}>
            <option value="All">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <button onClick={openAdd} className="btn-primary" style={{ height: 36, padding: "0 18px", fontSize: 13 }}>
          <Plus size={15} /> Add Employee
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Phone</th>
                <th>Shift</th>
                <th>Salary</th>
                <th>Attendance</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp) => {
                const rc = roleColors[emp.role] || "#888";
                return (
                  <tr key={emp.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: "50%", background: rc + "33",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontWeight: 700, fontSize: 13, color: rc, flexShrink: 0
                        }}>{emp.name.split(" ").map((n) => n[0]).join("")}</div>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{emp.name}</span>
                      </div>
                    </td>
                    <td>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100,
                        background: rc + "22", color: rc
                      }}>{emp.role}</span>
                    </td>
                    <td><span style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}><Phone size={11} /> {emp.phone}</span></td>
                    <td><span style={{ fontSize: 12, color: "var(--text-muted)" }}>{emp.shift}</span></td>
                    <td><span style={{ fontSize: 13, fontWeight: 600, color: "var(--orange)" }}>{formatCurrency(emp.salary)}</span></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 40, height: 4, borderRadius: 2, background: "var(--border)", overflow: "hidden" }}>
                          <div style={{ width: `${emp.attendance}%`, height: "100%", borderRadius: 2, background: emp.attendance >= 95 ? "var(--green)" : emp.attendance >= 85 ? "var(--yellow)" : "var(--red)" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: emp.attendance >= 95 ? "var(--green)" : emp.attendance >= 85 ? "var(--yellow)" : "var(--red)" }}>{emp.attendance}%</span>
                      </div>
                    </td>
                    <td>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100,
                        background: emp.status === "active" ? "var(--green-dim)" : "var(--red-dim)",
                        color: emp.status === "active" ? "var(--green)" : "var(--red)"
                      }}>{emp.status}</span>
                    </td>
                    <td><span style={{ fontSize: 12, color: "var(--text-muted)" }}>{emp.joinDate}</span></td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => openEdit(emp)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--bg-card2)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => deleteEmployee(emp.id)} style={{ width: 30, height: 30, borderRadius: 6, background: "var(--red-dim)", border: "1px solid var(--red)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--red)" }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ textAlign: "center", padding: 40, color: "var(--text-dim)" }}>No employees found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, width: "100%", maxWidth: 520 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 20 }}>{editEmp ? "Edit Employee" : "Add Employee"}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div><label>Full Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ravi Kumar" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label>Role</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    {["Manager", "Chef", "Captain", "Waiter", "Cashier"].map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div><label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="98765xxxxx" /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label>Monthly Salary (₹) *</label><input type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="18000" /></div>
                <div><label>Shift</label>
                  <select value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })}>
                    {["Morning", "Evening", "Both"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <div><label>Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "active" | "inactive" })}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div><label>Attendance (%)</label><input type="number" min="0" max="100" value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })} /></div>
                <div><label>Join Date</label><input type="date" value={form.joinDate} onChange={(e) => setForm({ ...form, joinDate: e.target.value })} /></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button onClick={() => setShowModal(false)} className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
              <button onClick={handleSave} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                {editEmp ? "Save Changes" : "Add Employee"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
