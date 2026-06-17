"use client";
import { TrendingUp, TrendingDown, Wallet, Award, Lightbulb } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { Transaction, Summary } from "@/types";
import { formatINR, generateInsight } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/lib/constants";
import StatCard from "@/components/StatCard";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

interface Props {
  transactions: Transaction[];
  summary: Summary;
}

export default function Dashboard({ transactions, summary }: Props) {
  const {
    totalIncome,
    totalExpense,
    netBalance,
    topCategory,
    topCategoryAmount,
    categoryTotals,
    incomeCount,
    expenseCount,
  } = summary;

  const insight = generateInsight(summary, transactions);

  const sortedCats = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const catLabels = sortedCats.map(([c]) => c);
  const catValues = sortedCats.map(([, v]) => v);
  const catColors = catLabels.map((l) => CATEGORY_COLORS[l] || "#888");

  const dateRange =
    transactions.length > 0
      ? (() => {
          const dates = transactions.map((t) => t.date).sort();
          return `${dates[0]} → ${dates[dates.length - 1]}`;
        })()
      : "No transactions yet";

  return (
    <>
      {/* Summary Header */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <div>
            <h1 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: 0 }}>
              Financial Overview
            </h1>
            <p style={{ fontSize: 12, color: "var(--text3)", margin: "2px 0 0" }}>{dateRange}</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
          <StatCard
            label="Total Income"
            value={formatINR(totalIncome)}
            sub={`${incomeCount} transaction${incomeCount !== 1 ? "s" : ""}`}
            accentColor="var(--teal)"
            valueColor="var(--teal)"
            icon={<TrendingUp size={18} />}
          />
          <StatCard
            label="Total Expenses"
            value={formatINR(totalExpense)}
            sub={`${expenseCount} transaction${expenseCount !== 1 ? "s" : ""}`}
            accentColor="var(--red-soft)"
            valueColor="var(--red-soft)"
            icon={<TrendingDown size={18} />}
          />
          <StatCard
            label="Net Balance"
            value={(netBalance < 0 ? "-" : "") + formatINR(netBalance)}
            sub="Income minus expenses"
            accentColor="var(--lavender)"
            valueColor={netBalance >= 0 ? "var(--lavender)" : "var(--red-soft)"}
            icon={<Wallet size={18} />}
          />
          <StatCard
            label="Top Category"
            value={topCategory || "—"}
            sub={topCategory ? formatINR(topCategoryAmount) + " spent" : "No data"}
            accentColor="var(--amber)"
            valueColor="var(--amber)"
            icon={<Award size={18} />}
          />
        </div>
      </div>

      {/* Insight */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(255,179,71,0.08), rgba(255,179,71,0.03))",
          border: "1px solid rgba(255,179,71,0.25)",
          borderRadius: 14,
          padding: "1.25rem 1.5rem",
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        <Lightbulb size={20} style={{ color: "var(--amber)", flexShrink: 0, marginTop: 2 }} />
        <div>
          <div
            className="font-grotesk"
            style={{ fontSize: 13, fontWeight: 600, color: "var(--amber)", marginBottom: 4 }}
          >
            Smart Insight
          </div>
          <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6, margin: 0 }}>{insight}</p>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Bar chart */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "1.25rem",
          }}
        >
          <h2 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: "0 0 12px" }}>
            Spending by Category
          </h2>
          {/* Legend */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            {catLabels.map((l, i) => (
              <span
                key={l}
                style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "var(--text2)" }}
              >
                <span
                  style={{ width: 8, height: 8, borderRadius: 2, background: catColors[i], flexShrink: 0 }}
                />
                {l}
              </span>
            ))}
          </div>
          <div style={{ position: "relative", width: "100%", height: 220 }}>
            {catLabels.length === 0 ? (
              <div style={{ textAlign: "center", color: "var(--text3)", paddingTop: 80, fontSize: 13 }}>
                Add expense transactions to see data
              </div>
            ) : (
              <Bar
                data={{
                  labels: catLabels,
                  datasets: [
                    {
                      label: "Spent",
                      data: catValues,
                      backgroundColor: catColors.map((c) => c + "99"),
                      borderColor: catColors,
                      borderWidth: 1.5,
                      borderRadius: 5,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (ctx) => "₹" + (ctx.parsed.y as number).toLocaleString("en-IN"),
                      },
                    },
                  },
                  scales: {
                    x: {
                      ticks: { color: "#5a6a8a", font: { size: 11 } },
                      grid: { color: "rgba(255,255,255,0.04)" },
                      border: { color: "rgba(255,255,255,0.06)" },
                    },
                    y: {
                      ticks: {
                        color: "#5a6a8a",
                        font: { size: 11 },
                        callback: (v) => "₹" + Number(v).toLocaleString("en-IN"),
                      },
                      grid: { color: "rgba(255,255,255,0.04)" },
                      border: { color: "rgba(255,255,255,0.06)" },
                    },
                  },
                }}
              />
            )}
          </div>
        </div>

        {/* Donut chart */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "1.25rem",
          }}
        >
          <h2 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: "0 0 12px" }}>
            Income vs Expenses
          </h2>
          <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
            {[
              { label: "Income", color: "#00D4AA", value: formatINR(totalIncome) },
              { label: "Expenses", color: "#FF6B6B", value: formatINR(totalExpense) },
            ].map((item) => (
              <span
                key={item.label}
                style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text2)" }}
              >
                <span
                  style={{ width: 10, height: 10, borderRadius: "50%", background: item.color }}
                />
                {item.label} {item.value}
              </span>
            ))}
          </div>
          <div style={{ position: "relative", width: "100%", height: 220 }}>
            <Doughnut
              data={{
                labels: ["Income", "Expenses"],
                datasets: [
                  {
                    data: [totalIncome || 0.01, totalExpense || 0.01],
                    backgroundColor: ["#00D4AA99", "#FF6B6B99"],
                    borderColor: ["#00D4AA", "#FF6B6B"],
                    borderWidth: 1.5,
                    hoverOffset: 4,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: "68%",
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      label: (ctx) => "₹" + (ctx.parsed as number).toLocaleString("en-IN"),
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: "1.25rem",
        }}
      >
        <h2 className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: "var(--text1)", margin: "0 0 1rem" }}>
          Category Breakdown
        </h2>
        {sortedCats.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "var(--text3)", fontSize: 13 }}>
            Add expense transactions to see breakdown
          </div>
        ) : (
          sortedCats.map(([cat, amt]) => {
            const pct = totalExpense > 0 ? Math.round((amt / totalExpense) * 100) : 0;
            const col = CATEGORY_COLORS[cat] || "#888";
            return (
              <div key={cat} style={{ marginBottom: "1rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 5,
                    fontSize: 13,
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text2)" }}>
                    <span
                      style={{ width: 8, height: 8, borderRadius: "50%", background: col, flexShrink: 0 }}
                    />
                    {cat}
                  </span>
                  <span className="font-grotesk" style={{ fontWeight: 600, color: "var(--text1)" }}>
                    {formatINR(amt)}{" "}
                    <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 400 }}>{pct}%</span>
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 6,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${pct}%`,
                      background: col,
                      borderRadius: 6,
                      transition: "width 0.6s ease",
                    }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
