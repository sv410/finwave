interface Props {
  label: string;
  value: string;
  sub: string;
  accentColor: string;
  icon: React.ReactNode;
  valueColor?: string;
}

export default function StatCard({ label, value, sub, accentColor, icon, valueColor }: Props) {
  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "1.25rem 1.25rem 1rem",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.2s, border-color 0.2s",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLDivElement).style.transform = "translateY(0)")
      }
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: accentColor,
          borderRadius: "2px 2px 0 0",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "1.25rem",
          right: "1.25rem",
          fontSize: 18,
          opacity: 0.35,
          color: "var(--text2)",
        }}
      >
        {icon}
      </div>
      <div
        style={{
          fontSize: 11,
          color: "var(--text3)",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          marginBottom: "0.5rem",
          fontWeight: 500,
        }}
      >
        {label}
      </div>
      <div
        className="font-grotesk"
        style={{
          fontSize: "1.7rem",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          color: valueColor || "var(--text1)",
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 6 }}>{sub}</div>
    </div>
  );
}
