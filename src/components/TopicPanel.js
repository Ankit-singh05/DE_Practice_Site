import { useState } from "react";
import CodeBlock from "./CodeBlock";

export default function TopicPanel({ topic, color }) {
  const [tab, setTab] = useState("concepts");

  return (
    <div>
      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["concepts", "code"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: tab === t ? `${color}22` : "#0D0D18",
            border: `1px solid ${tab === t ? color : "#1a1a2a"}`,
            color: tab === t ? color : "#475569",
            borderRadius: 6, padding: "5px 16px", fontSize: 11,
            cursor: "pointer", transition: "all .2s",
            fontFamily: "inherit", letterSpacing: 1, fontWeight: 600,
          }}>
            {t === "concepts" ? "◆ CONCEPTS" : "{ } CODE"}
          </button>
        ))}
      </div>

      {tab === "concepts" && (
        <div style={{
          background: "#0D0D18", borderRadius: 10, padding: 18,
          border: "1px solid #1a1a2a"
        }}>
          {topic.concepts.map((c, i) => (
            <div key={i} style={{
              display: "flex", gap: 12, padding: "9px 4px",
              borderBottom: i < topic.concepts.length - 1 ? "1px solid #0f0f1a" : "none",
              alignItems: "flex-start"
            }}>
              <span style={{ color, fontSize: 7, marginTop: 7, flexShrink: 0 }}>◆</span>
              <span style={{ fontSize: 12.5, color: "#CBD5E1", lineHeight: 1.65 }}>{c}</span>
            </div>
          ))}
        </div>
      )}

      {tab === "code" && <CodeBlock code={topic.code} color={color} />}
    </div>
  );
}
