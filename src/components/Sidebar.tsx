"use client";
import { LayoutDashboard, List, PlusCircle, ShieldCheck } from "lucide-react";
import { View } from "@/components/AppShell";
import { Summary } from "@/types";
import { CATEGORY_COLORS } from "@/lib/constants";

interface Props {
  view: View;
  setView: (v: View) => void;
  summary: Summary;
}

const sbItems: { id: View; label: string; Icon: React.ElementType }[] = [
  { id: "dashboard", label: "Overview", Icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", Icon: List },
  { id: "add", label: "Add Transaction", Icon: PlusCircle },
];

export default function Sidebar({ view, setView, summary }: Props) {
  const topCats = Object.entries(summary.categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <aside
      style={{
        width: 240,
        flexShrink: 0,
        borderRight: "1px solid var(--border)",
        padding: "1.5rem 1rem",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        overflowY: "auto",
      }}
    >
      {sbItems.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => setView(id)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 12px",
            borderRadius: 10,
            cursor: "pointer",
            transition: "all 0.2s",
            color: view === id ? "var(--teal)" : "var(--text2)",
            background: view === id ? "var(--teal3)" : "transparent",
            border: view === id ? "1px solid var(--border2)" : "1px solid transparent",
            fontSize: 13.5,
            fontFamily: "var(--font-inter)",
            textAlign: "left",
            width: "100%",
          }}
          onMouseEnter={(e) => {
            if (view !== id) {
              (e.currentTarget as HTMLButtonElement).style.background = "var(--card2)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text1)";
            }
          }}
          onMouseLeave={(e) => {
            if (view !== id) {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text2)";
            }
          }}
        >
          <Icon size={16} />
          <span style={{ flex: 1 }}>{label}</span>
        </button>
      ))}

      {topCats.length > 0 && (
        <>
          <div style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>
            <div
              style={{
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--text3)",
                padding: "0 8px",
                fontWeight: 500,
              }}
            >
              Top Spend Categories
            </div>
          </div>
          {topCats.map(([cat]) => {
            const col = CATEGORY_COLORS[cat] || "#888";
            return (
              <div
                key={cat}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  borderRadius: 10,
                  color: "var(--text2)",
                  fontSize: 13,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: col,
                    flexShrink: 0,
                  }}
                />
                {cat}
              </div>
            );
          })}
        </>
      )}

      <div style={{ marginTop: "auto", paddingTop: "1rem" }}>
        <div
          style={{
            fontSize: 11,
            color: "var(--text3)",
            padding: "0 8px",
            lineHeight: 1.6,
            display: "flex",
            alignItems: "flex-start",
            gap: 6,
          }}
        >
          <ShieldCheck size={13} style={{ color: "var(--teal)", marginTop: 1, flexShrink: 0 }} />
          Data stored locally in your browser.
        </div>
      </div>
    </aside>
  );
}
