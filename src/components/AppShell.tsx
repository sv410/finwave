"use client";
import { useState } from "react";
import { useTransactions } from "@/lib/useTransactions";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import TransactionList from "@/components/TransactionList";
import AddTransaction from "@/components/AddTransaction";
import Toast from "@/components/Toast";
import { computeSummary } from "@/lib/utils";

export type View = "dashboard" | "transactions" | "add";

export default function AppShell() {
  const [view, setView] = useState<View>("dashboard");
  const [toast, setToast] = useState<{ message: string; type?: "success" | "error" } | null>(null);
  const { transactions, loaded, addTransaction, deleteTransaction } = useTransactions();

  const summary = computeSummary(transactions);

  function showToast(message: string, type: "success" | "error" = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  }

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: "var(--navy)" }}>
        <div className="text-center">
          <div
            className="w-10 h-10 rounded-xl mb-4 mx-auto animate-pulse"
            style={{ background: "var(--teal)" }}
          />
          <p style={{ color: "var(--text3)", fontSize: 14 }}>Loading FinWave...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "var(--navy)" }}>
      <Header view={view} setView={setView} txCount={transactions.length} />

      <div className="flex flex-1" style={{ overflow: "hidden" }}>
        <Sidebar view={view} setView={setView} summary={summary} />

        <main
          className="flex-1 overflow-y-auto"
          style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {view === "dashboard" && (
            <Dashboard transactions={transactions} summary={summary} />
          )}
          {view === "transactions" && (
            <TransactionList
              transactions={transactions}
              onDelete={(id) => {
                deleteTransaction(id);
                showToast("Transaction deleted");
              }}
              onAddClick={() => setView("add")}
            />
          )}
          {view === "add" && (
            <AddTransaction
              onAdd={(data) => {
                addTransaction(data);
                showToast("Transaction added!");
              }}
              recentTransactions={transactions.slice(-5).reverse()}
            />
          )}
        </main>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
