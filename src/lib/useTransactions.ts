"use client";
import { useState, useEffect, useCallback } from "react";
import { Transaction } from "@/types";
import { SEED_TRANSACTIONS } from "@/lib/constants";
import { generateId } from "@/lib/utils";

const STORAGE_KEY = "fw_transactions";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setTransactions(JSON.parse(stored));
      } else {
        setTransactions(SEED_TRANSACTIONS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_TRANSACTIONS));
      }
    } catch {
      setTransactions(SEED_TRANSACTIONS);
    }
    setLoaded(true);
  }, []);

  const save = useCallback((txns: Transaction[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(txns));
    } catch {}
    setTransactions(txns);
  }, []);

  const addTransaction = useCallback(
    (data: Omit<Transaction, "id" | "createdAt">) => {
      const tx: Transaction = {
        ...data,
        id: generateId(),
        createdAt: Date.now(),
      };
      const next = [...transactions, tx];
      save(next);
      return tx;
    },
    [transactions, save]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      save(transactions.filter((t) => t.id !== id));
    },
    [transactions, save]
  );

  return { transactions, loaded, addTransaction, deleteTransaction };
}
