"use client";
import { useState, useEffect, useMemo } from "react";
import { useStore, Employee } from "@/lib/store";
import { Lock, Delete, UserCheck, X } from "lucide-react";

export default function PinLockScreen() {
  const allEmployees = useStore((s) => s.employees);
  const employees = useMemo(() => allEmployees.filter((e) => e.status === "active"), [allEmployees]);
  const unlockWithPin = useStore((s) => s.unlockWithPin);
  const lockScreen = useStore((s) => s.lockScreen);

  const [selectedStaff, setSelectedStaff] = useState<Employee | null>(null);
  const [pinDigits, setPinDigits] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [shake, setShake] = useState<boolean>(false);

  // If lockscreen isn't active, show nothing
  if (!lockScreen) return null;

  // Auto select first manager or employee for convenience
  useEffect(() => {
    if (!selectedStaff && employees.length > 0) {
      const manager = employees.find((e) => e.role === "Manager") || employees[0];
      setSelectedStaff(manager);
    }
  }, [employees, selectedStaff]);

  const handleKeyPress = (num: string) => {
    setError(false);
    if (pinDigits.length < 4) {
      const newDigits = pinDigits + num;
      setPinDigits(newDigits);
      
      // Auto-validate once 4 digits are typed
      if (newDigits.length === 4) {
        validatePin(newDigits);
      }
    }
  };

  const handleDelete = () => {
    setError(false);
    if (pinDigits.length > 0) {
      setPinDigits(pinDigits.slice(0, -1));
    }
  };

  const handleClear = () => {
    setError(false);
    setPinDigits("");
  };

  const validatePin = (digits: string) => {
    const success = unlockWithPin(digits);
    if (success) {
      setPinDigits("");
      setSelectedStaff(null);
    } else {
      setError(true);
      setShake(true);
      setPinDigits("");
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(10, 10, 10, 0.88)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "20px", color: "white",
    }}>
      {/* Padlock Icon */}
      <div style={{
        width: 60, height: 60, borderRadius: "50%",
        background: "var(--orange-dim)", border: "1px solid var(--orange-glow)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 20, animation: "pulse 2s infinite"
      }}>
        <Lock size={24} style={{ color: "var(--orange)" }} />
      </div>

      <h1 style={{
        fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800,
        marginBottom: 6, textAlign: "center"
      }}>
        Terminal Locked
      </h1>
      <p style={{
        color: "var(--text-muted)", fontSize: 14, marginBottom: 32,
        textAlign: "center", maxWidth: 360, lineHeight: 1.5
      }}>
        Select your profile and enter your 4-digit authorization PIN code to unlock.
      </p>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32,
        maxWidth: 780, width: "100%", alignItems: "center"
      }}>
        {/* Left column: Staff selection */}
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: 16, padding: 24, maxHeight: 400, overflowY: "auto"
        }}>
          <p style={{ fontSize: 13, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Select Staff Member</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {employees.map((emp) => {
              const isSelected = selectedStaff?.id === emp.id;
              const roleColors: Record<string, string> = {
                Manager: "var(--purple)",
                Chef: "var(--orange)",
                Captain: "var(--blue)",
                Waiter: "var(--green)",
                Cashier: "var(--yellow)"
              };
              const rColor = roleColors[emp.role] || "var(--text-dim)";
              
              return (
                <div key={emp.id}
                  onClick={() => { setSelectedStaff(emp); handleClear(); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 16px", borderRadius: 10,
                    background: isSelected ? "var(--bg-card2)" : "rgba(255,255,255,0.02)",
                    border: isSelected ? "1px solid var(--orange)" : "1px solid var(--border)",
                    cursor: "pointer", transition: "all 0.15s"
                  }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: isSelected ? "var(--orange)" : "rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 12
                  }}>
                    {emp.name[0]}
                  </div>
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <p style={{ fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{emp.name}</p>
                    <span style={{ fontSize: 11, color: rColor, fontWeight: 500 }}>{emp.role}</span>
                  </div>
                  {isSelected && <UserCheck size={16} style={{ color: "var(--orange)" }} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Numerical Keypad */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {selectedStaff && (
            <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 12 }}>
              Unlocking as <strong style={{ color: "white" }}>{selectedStaff.name}</strong> ({selectedStaff.role})
            </p>
          )}

          {/* Dots Indicator */}
          <div className={shake ? "shake" : ""} style={{
            display: "flex", gap: 16, marginBottom: 28, height: 24, alignItems: "center"
          }}>
            {[0, 1, 2, 3].map((index) => {
              const active = pinDigits.length > index;
              return (
                <div key={index} style={{
                  width: 14, height: 14, borderRadius: "50%",
                  border: error ? "2px solid var(--red)" : active ? "2px solid var(--orange)" : "2px solid var(--border)",
                  background: error ? "var(--red)" : active ? "var(--orange)" : "transparent",
                  transition: "all 0.1s ease",
                  boxShadow: active && !error ? "0 0 10px var(--orange-glow)" : "none"
                }} />
              );
            })}
          </div>

          {/* Numerical Pad Grid */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 80px)", gap: 14,
            justifyContent: "center"
          }}>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
              <button key={num}
                onClick={() => handleKeyPress(num)}
                className="numpad-btn"
                style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "var(--bg-card2)", border: "1px solid var(--border)",
                  color: "white", fontSize: 24, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.1s"
                }}
              >
                {num}
              </button>
            ))}
            <button
              onClick={handleClear}
              className="numpad-btn"
              style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)",
                color: "var(--text-muted)", fontSize: 13, fontWeight: 500, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
            >
              Clear
            </button>
            <button
              onClick={() => handleKeyPress("0")}
              className="numpad-btn"
              style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "var(--bg-card2)", border: "1px solid var(--border)",
                color: "white", fontSize: 24, fontWeight: 600, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
            >
              0
            </button>
            <button
              onClick={handleDelete}
              className="numpad-btn"
              style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)",
                color: "var(--text-muted)", fontSize: 24, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
            >
              <Delete size={20} />
            </button>
          </div>

          {error && (
            <p style={{ color: "var(--red)", fontSize: 13, marginTop: 16, animation: "bounce 0.5s" }}>
              Incorrect passcode. Please try again.
            </p>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 107, 44, 0.4); }
          70% { box-shadow: 0 0 0 12px rgba(255, 107, 44, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 107, 44, 0); }
        }
        .numpad-btn:active {
          background: var(--orange-dim) !important;
          border-color: var(--orange) !important;
          transform: scale(0.92);
        }
        .shake {
          animation: shake 0.4s ease-in-out;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
}
