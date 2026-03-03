import { useState } from "react";

const SQL_KEYWORDS = [
  "SELECT","FROM","WHERE","JOIN","LEFT","RIGHT","INNER","OUTER","FULL","CROSS",
  "GROUP BY","ORDER BY","HAVING","WITH","RECURSIVE","UNION","UNION ALL","AS",
  "INSERT","UPDATE","DELETE","MERGE","WHEN","THEN","CASE","END","ON","AND","OR",
  "NOT","IN","BY","OVER","PARTITION","ROWS","RANGE","UNBOUNDED","PRECEDING",
  "FOLLOWING","CURRENT ROW","LIMIT","OFFSET","INTO","VALUES","SET","QUALIFY",
  "UNNEST","CREATE","TABLE","INDEX","INCLUDE","EXPLAIN","ANALYZE","INTERVAL",
  "DISTINCT","BETWEEN","EXISTS","NULLIF","COALESCE","NULL","TRUE","FALSE",
  "PRIMARY KEY","REFERENCES","DECIMAL","BIGINT","INT",
];

const PY_KEYWORDS = [
  "import","from","def","return","for","in","if","else","elif","with","as",
  "print","class","lambda","and","or","not","True","False","None","pass",
];

function highlightLine(line, color) {
  const allKw = [...SQL_KEYWORDS, ...PY_KEYWORDS];
  // Find comment
  const dashIdx = line.indexOf("--");
  const hashIdx = line.indexOf("#");
  const commentStart = Math.min(
    dashIdx === -1 ? Infinity : dashIdx,
    hashIdx  === -1 ? Infinity : hashIdx
  );
  const code    = commentStart === Infinity ? line : line.slice(0, commentStart);
  const comment = commentStart === Infinity ? ""   : line.slice(commentStart);

  // Tokenize code part
  const regex = new RegExp(`\\b(${allKw.map(k => k.replace(/\s+/g,"\\s+")).join("|")})\\b`, "g");
  const parts = [];
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) parts.push({ type: "text", val: code.slice(lastIndex, match.index) });
    parts.push({ type: "kw", val: match[0] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < code.length) parts.push({ type: "text", val: code.slice(lastIndex) });

  return (
    <>
      {parts.map((p, i) =>
        p.type === "kw"
          ? <span key={i} style={{ color, fontWeight: 700 }}>{p.val}</span>
          : <span key={i} style={{ color: "#94A3B8" }}>{p.val}</span>
      )}
      {comment && <span style={{ color: "#475569", fontStyle: "italic" }}>{comment}</span>}
    </>
  );
}

export default function CodeBlock({ code, color }) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(true);

  const copy = () => {
    try { navigator.clipboard.writeText(code); } catch (_) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ background: "#060810", borderRadius: 10, overflow: "hidden", border: "1px solid #1a1a2a" }}>
      {/* Title bar */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "8px 14px", background: "#0D0D18", borderBottom: "1px solid #1a1a2a"
      }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
          ))}
          <span style={{ marginLeft: 8, fontSize: 10, color: "#334155", fontFamily: "inherit" }}>
            practice.py / practice.sql
          </span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setVisible(v => !v)} style={{
            background: "none", border: "1px solid #1a1a2a", color: "#334155",
            borderRadius: 4, padding: "2px 10px", fontSize: 10, cursor: "pointer", fontFamily: "inherit"
          }}>
            {visible ? "HIDE" : "SHOW"}
          </button>
          <button onClick={copy} style={{
            background: "none", border: `1px solid ${copied ? color : "#1a1a2a"}`,
            color: copied ? color : "#334155",
            borderRadius: 4, padding: "2px 10px", fontSize: 10, cursor: "pointer", fontFamily: "inherit",
            transition: "all .2s"
          }}>
            {copied ? "✓ COPIED" : "COPY"}
          </button>
        </div>
      </div>

      {visible && (
        <pre style={{
          margin: 0, padding: "16px", overflowX: "auto",
          fontSize: 11.5, lineHeight: 1.8,
          fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace",
          maxHeight: 400,
        }}>
          {code.split("\n").map((line, i) => (
            <span key={i} style={{ display: "block" }}>
              {highlightLine(line, color)}
            </span>
          ))}
        </pre>
      )}
    </div>
  );
}
