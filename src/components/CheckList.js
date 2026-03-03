import { useState } from "react";

export default function CheckList({ items, color, storageKey }) {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem(`checklist_${storageKey}`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  const toggle = (i) => {
    setChecked(prev => {
      const next = { ...prev, [i]: !prev[i] };
      try { localStorage.setItem(`checklist_${storageKey}`, JSON.stringify(next)); } catch (_) {}
      return next;
    });
  };

  const done  = Object.values(checked).filter(Boolean).length;
  const total = items.length;
  const pct   = total > 0 ? (done / total) * 100 : 0;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 10, letterSpacing: 3, color: "#475569" }}>INTERVIEW QUESTIONS</span>
        <span style={{ fontSize: 11, color, fontFamily: "inherit" }}>{done}/{total}</span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "#1a1a2a", borderRadius: 2, marginBottom: 14 }}>
        <div style={{
          width: `${pct}%`, height: "100%",
          background: color, borderRadius: 2,
          transition: "width .4s ease"
        }} />
      </div>

      {items.map((q, i) => (
        <div key={i} onClick={() => toggle(i)} style={{
          display: "flex", gap: 10, alignItems: "flex-start",
          padding: "9px 6px", cursor: "pointer",
          borderBottom: "1px solid #0f0f1a",
          opacity: checked[i] ? 0.3 : 1,
          transition: "opacity .2s",
          userSelect: "none",
        }}>
          <div style={{
            width: 16, height: 16, borderRadius: 4,
            flexShrink: 0, marginTop: 2,
            border: `1.5px solid ${checked[i] ? color : "#2a2a3a"}`,
            background: checked[i] ? color : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all .2s"
          }}>
            {checked[i] && <span style={{ fontSize: 9, color: "#000", fontWeight: "bold" }}>✓</span>}
          </div>
          <span style={{
            fontSize: 12.5, color: "#94A3B8", lineHeight: 1.6,
            textDecoration: checked[i] ? "line-through" : "none"
          }}>
            {q}
          </span>
        </div>
      ))}
    </div>
  );
}
