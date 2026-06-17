"use client";
import { useEffect, useState } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";

interface Props {
  message: string;
  type?: "success" | "error";
}

export default function Toast({ message, type = "success" }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 20);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        background: type === "error" ? "var(--red-soft)" : "var(--teal)",
        color: type === "error" ? "#fff" : "var(--navy)",
        padding: "12px 20px",
        borderRadius: 12,
        fontFamily: "var(--font-grotesk)",
        fontWeight: 600,
        fontSize: 14,
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        gap: 8,
        transform: visible ? "translateY(0)" : "translateY(100px)",
        opacity: visible ? 1 : 0,
        transition: "all 0.3s ease",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      }}
    >
      {type === "error" ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
      {message}
    </div>
  );
}
