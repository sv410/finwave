"use client";
import { useState } from "react";
import { PlusCircle, RotateCcw } from "lucide-react";
import { Transaction, TransactionType } from "@/types";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CATEGORY_COLORS } from "@/lib/constants";
import { formatINR } from "@/lib/utils";

interface Props {
  onAdd: (data: Omit<Transaction, "id" | "createdAt">) => void;
  recentTransactions: Transaction[];
}

const today = new Date().toISOString().split("T")[0];

export default function AddTransaction({ onAdd, recentTransactions }: Props) {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(today);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const cats = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  function handleTypeChange(t: TransactionType) {
    setType(t);
    setCategory(t === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
  }

  function handleSubmit() {
    const num = parseFloat(amount);
    if (!num || num <= 0) { setError("Please enter a valid amount."); return; }
    if (!date) { setError("Please select a date."); return; }
    setError("");
    onAdd({ amount: num, type, category, date, note: note.trim() });
    setAmount("");
    setNote("");
    setDate(today);
    setCategory(type === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
  }

  function reset() {
    setAmount(""); setType("expense"); setCategory(EXPENSE_CATEGORIES[0]);
    setDate(today); setNote(""); setError("");
  }

  const fieldStyle = {
    display: "flex" as const,
    flexDirection: "column" as const,
    gap: 6,
  };
  const labelStyle = {
    fontSize: 12,
    color: "var(--text3)",
    fontWeight: 500,
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
  };
  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    color: "var(--text1)",
    fontSize: 14,
    padding: "10px 12px",
    fontFamily: "var(--font-inter)",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s",
  };

  return (
    <>
      <div>
        <div style={{ marginBottom: "1.25rem" }}>
          <h1 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: 0 }}>
            Add Transaction
          </h1>
          <p style={{ fontSize: 12, color: "var(--text3)", margin: "2px 0 0" }}>
            Log a new income or expense entry
          </p>
        </div>

        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "1.5rem",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {/* Amount */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                style={inputStyle}
                onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--teal)")}
                onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
              />
            </div>

            {/* Type */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Type</label>
              <div style={{ display: "flex", gap: 8 }}>
                {(["expense", "income"] as TransactionType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => handleTypeChange(t)}
                    style={{
                      flex: 1,
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: type === t
                        ? `1px solid ${t === "income" ? "var(--teal)" : "var(--red-soft)"}`
                        : "1px solid var(--border)",
                      background: type === t
                        ? t === "income" ? "var(--teal3)" : "var(--red2)"
                        : "rgba(255,255,255,0.05)",
                      color: type === t
                        ? t === "income" ? "var(--teal)" : "var(--red-soft)"
                        : "var(--text2)",
                      fontSize: 13.5,
                      fontWeight: 500,
                      cursor: "pointer",
                      fontFamily: "var(--font-inter)",
                      transition: "all 0.2s",
                      textTransform: "capitalize",
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={inputStyle}
                onFocus={(e) => ((e.target as HTMLSelectElement).style.borderColor = "var(--teal)")}
                onBlur={(e) => ((e.target as HTMLSelectElement).style.borderColor = "var(--border)")}
              >
                {cats.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Date */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={inputStyle}
                onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--teal)")}
                onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
              />
            </div>

            {/* Note */}
            <div style={{ ...fieldStyle, gridColumn: "span 2" }}>
              <label style={labelStyle}>Note (optional)</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Monthly rent, Dinner with team..."
                style={inputStyle}
                onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--teal)")}
                onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>
          </div>

          {error && (
            <p style={{ color: "var(--red-soft)", fontSize: 13, marginTop: 12 }}>{error}</p>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: "1.25rem" }}>
            <button
              onClick={handleSubmit}
              className="font-grotesk"
              style={{
                background: "var(--teal)",
                color: "var(--navy)",
                border: "none",
                borderRadius: 10,
                padding: "11px 24px",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "-0.01em",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--teal2)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--teal)")}
            >
              <PlusCircle size={16} />
              Add Transaction
            </button>
            <button
              onClick={reset}
              style={{
                background: "transparent",
                color: "var(--text2)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: "9px 18px",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "var(--font-inter)",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Recent */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: "1.25rem",
        }}
      >
        <h2 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: "0 0 1rem" }}>
          Recent Entries
        </h2>
        {recentTransactions.length === 0 ? (
          <p style={{ color: "var(--text3)", fontSize: 13 }}>
            No transactions yet. Add your first one above.
          </p>
        ) : (
          recentTransactions.map((t, i) => {
            const col = CATEGORY_COLORS[t.category] || "#888";
            return (
              <div
                key={t.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: i < recentTransactions.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{ width: 10, height: 10, borderRadius: "50%", background: col, flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontSize: 13.5, color: "var(--text1)" }}>{t.note || t.category}</div>
                    <div style={{ fontSize: 11, color: "var(--text3)" }}>
                      {t.category} · {t.date}
                    </div>
                  </div>
                </div>
                <span
                  className="font-grotesk"
                  style={{
                    fontWeight: 600,
                    color: t.type === "income" ? "var(--teal)" : "var(--red-soft)",
                  }}
                >
                  {t.type === "income" ? "+" : "-"}
                  {formatINR(t.amount)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
