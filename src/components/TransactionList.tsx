"use client";
import { useState, useMemo } from "react";
import { Trash2, Plus, Receipt } from "lucide-react";
import { Transaction } from "@/types";
import { CATEGORY_COLORS } from "@/lib/constants";
import { formatINR, filterTransactions } from "@/lib/utils";

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onAddClick: () => void;
}

export default function TransactionList({ transactions, onDelete, onAddClick }: Props) {
  const [filterType, setFilterType] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const allCats = useMemo(
    () => Array.from(new Set(transactions.map((t) => t.category))).sort(),
    [transactions]
  );

  const filtered = useMemo(
    () => filterTransactions(transactions, { type: filterType, category: filterCat, dateFrom, dateTo }),
    [transactions, filterType, filterCat, dateFrom, dateTo]
  );

  function clearFilters() {
    setFilterType("");
    setFilterCat("");
    setDateFrom("");
    setDateTo("");
  }

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    color: "var(--text1)",
    fontSize: 13,
    padding: "8px 12px",
    fontFamily: "var(--font-inter)",
    outline: "none",
    cursor: "pointer",
  };

  return (
    <>
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
          <div>
            <h1 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: 0 }}>
              All Transactions
            </h1>
            <p style={{ fontSize: 12, color: "var(--text3)", margin: "2px 0 0" }}>
              Filter and browse your history
            </p>
          </div>
          <button
            onClick={onAddClick}
            style={{
              background: "transparent",
              color: "var(--text2)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "9px 18px",
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "var(--font-inter)",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Plus size={14} /> Add new
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: "1.25rem" }}>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={inputStyle}>
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} style={inputStyle}>
            <option value="">All categories</option>
            {allCats.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            title="From date"
            style={inputStyle}
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            title="To date"
            style={inputStyle}
          />
          <button
            onClick={clearFilters}
            style={{
              background: "none",
              border: "none",
              color: "var(--text3)",
              fontSize: 12,
              cursor: "pointer",
              padding: "4px 8px",
              borderRadius: 6,
              fontFamily: "var(--font-inter)",
            }}
          >
            ✕ Clear
          </button>
        </div>

        {/* Table */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--text3)" }}>
              <Receipt size={32} style={{ marginBottom: 12, opacity: 0.4 }} />
              <p style={{ margin: 0, fontSize: 13 }}>No transactions match your filters</p>
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Date", "Description", "Category", "Type", "Amount", ""].map((h) => (
                    <th
                      key={h}
                      style={{
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "var(--text3)",
                        padding: "0 1rem 0.75rem",
                        textAlign: h === "Amount" ? "right" : "left",
                        borderBottom: "1px solid var(--border)",
                        fontWeight: 500,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, idx) => {
                  const col = CATEGORY_COLORS[t.category] || "#888";
                  return (
                    <tr
                      key={t.id}
                      style={{
                        borderBottom: idx < filtered.length - 1 ? "1px solid var(--border)" : "none",
                      }}
                      onMouseEnter={(e) =>
                        Array.from((e.currentTarget as HTMLTableRowElement).cells).forEach(
                          (c) => ((c as HTMLTableCellElement).style.background = "rgba(255,255,255,0.02)")
                        )
                      }
                      onMouseLeave={(e) =>
                        Array.from((e.currentTarget as HTMLTableRowElement).cells).forEach(
                          (c) => ((c as HTMLTableCellElement).style.background = "transparent")
                        )
                      }
                    >
                      <td style={{ padding: "0.8rem 1rem", fontSize: 13, color: "var(--text3)", whiteSpace: "nowrap" }}>
                        {t.date}
                      </td>
                      <td style={{ padding: "0.8rem 1rem", fontSize: 13.5, color: "var(--text1)" }}>
                        {t.note || t.category}
                      </td>
                      <td style={{ padding: "0.8rem 1rem" }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "3px 9px",
                            borderRadius: 20,
                            fontSize: 12,
                            fontWeight: 500,
                            background: col + "22",
                            color: col,
                          }}
                        >
                          <span style={{ width: 5, height: 5, borderRadius: "50%", background: col }} />
                          {t.category}
                        </span>
                      </td>
                      <td style={{ padding: "0.8rem 1rem" }}>
                        <span
                          style={{
                            fontSize: 10.5,
                            padding: "2px 8px",
                            borderRadius: 20,
                            fontWeight: 500,
                            background: t.type === "income" ? "var(--teal3)" : "var(--red2)",
                            color: t.type === "income" ? "var(--teal)" : "var(--red-soft)",
                          }}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td style={{ padding: "0.8rem 1rem", textAlign: "right" }}>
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
                      </td>
                      <td style={{ padding: "0.8rem 0.75rem" }}>
                        <button
                          onClick={() => onDelete(t.id)}
                          aria-label="Delete transaction"
                          style={{
                            background: "none",
                            border: "none",
                            color: "var(--text3)",
                            cursor: "pointer",
                            padding: "5px 7px",
                            borderRadius: 6,
                            fontSize: 15,
                            display: "flex",
                            alignItems: "center",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.color = "var(--red-soft)";
                            (e.currentTarget as HTMLButtonElement).style.background = "var(--red2)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.color = "var(--text3)";
                            (e.currentTarget as HTMLButtonElement).style.background = "none";
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
