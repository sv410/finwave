"use client";
import { LayoutDashboard, List, Plus, Waves } from "lucide-react";
import { View } from "@/components/AppShell";

interface Props {
  view: View;
  setView: (v: View) => void;
  txCount: number;
}

const navItems: { id: View; label: string; Icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", Icon: List },
  { id: "add", label: "Add", Icon: Plus },
];

export default function Header({ view, setView, txCount }: Props) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 2rem",
        height: 60,
        borderBottom: "1px solid var(--border)",
        background: "rgba(10,15,30,0.95)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(10px)",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        className="font-grotesk"
        style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            background: "var(--teal)",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Waves size={14} color="#0A0F1E" strokeWidth={2.5} />
        </div>
        fin<span style={{ color: "var(--teal)" }}>wave</span>
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", gap: 4 }}>
        {navItems.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            style={{
              background: view === id ? "var(--teal3)" : "none",
              border: view === id ? "1px solid var(--border2)" : "1px solid transparent",
              color: view === id ? "var(--teal)" : "var(--text2)",
              padding: "6px 14px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "var(--font-inter)",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              if (view !== id) {
                (e.currentTarget as HTMLButtonElement).style.background = "var(--card2)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text1)";
              }
            }}
            onMouseLeave={(e) => {
              if (view !== id) {
                (e.currentTarget as HTMLButtonElement).style.background = "none";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text2)";
              }
            }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </nav>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <select
          aria-label="Select Currency"
          style={{
            background: "var(--teal3)",
            color: "var(--teal)",
            fontSize: 12,
            padding: "4px 8px",
            borderRadius: 6,
            border: "1px solid var(--border2)",
            outline: "none",
            cursor: "pointer",
            fontFamily: "var(--font-inter)",
            fontWeight: 500,
          }}
        >
          <option value="USD" style={{ background: "var(--navy)", color: "var(--text1)" }}>USD ($)</option>
          <option value="EUR" style={{ background: "var(--navy)", color: "var(--text1)" }}>EUR (€)</option>
          <option value="GBP" style={{ background: "var(--navy)", color: "var(--text1)" }}>GBP (£)</option>
          <option value="JPY" style={{ background: "var(--navy)", color: "var(--text1)" }}>JPY (¥)</option>
          <option value="AUD" style={{ background: "var(--navy)", color: "var(--text1)" }}>AUD ($)</option>
          <option value="CAD" style={{ background: "var(--navy)", color: "var(--text1)" }}>CAD ($)</option>
          <option value="CHF" style={{ background: "var(--navy)", color: "var(--text1)" }}>CHF (Fr)</option>
          <option value="CNY" style={{ background: "var(--navy)", color: "var(--text1)" }}>CNY (¥)</option>
          <option value="INR" style={{ background: "var(--navy)", color: "var(--text1)" }}>INR (₹)</option>
          <option value="BRL" style={{ background: "var(--navy)", color: "var(--text1)" }}>BRL (R$)</option>
          <option value="ZAR" style={{ background: "var(--navy)", color: "var(--text1)" }}>ZAR (R)</option>
        </select>
        <span
          style={{
            background: "var(--teal3)",
            color: "var(--teal)",
            fontSize: 11,
            padding: "3px 10px",
            borderRadius: 20,
            border: "1px solid var(--border2)",
            fontWeight: 500,
          }}
        >
          ● Live · {txCount} entries
        </span>
      </div>
    </header>
  );
}
