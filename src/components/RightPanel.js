import { TRACKS } from "../data";

const PLATFORMS = [
  "LeetCode Database",
  "StrataScratch",
  "DataLemur",
  "pgexercises.com",
  "Databricks Community",
  "Google Colab",
  "mode.com/sql-tutorial",
  "datalemur.com",
];

export default function RightPanel({ trackIdx, dayIdx, setTrackIdx, setDayIdx }) {
  const activeTrack = TRACKS[trackIdx];
  const activeDay   = activeTrack.days[dayIdx];

  return (
    <aside style={{
      width: 226, background: "#0A0A14", borderLeft: "1px solid #1a1a2a",
      overflowY: "auto", flexShrink: 0, padding: "20px 14px",
      fontFamily: "inherit",
    }}>
      {/* Full Curriculum */}
      <div style={{ fontSize: 9, letterSpacing: 3, color: "#252535", marginBottom: 14 }}>
        FULL CURRICULUM
      </div>

      {TRACKS.map((tr, ti) => (
        <div key={tr.id} style={{ marginBottom: 18 }}>
          <div style={{
            fontSize: 10, letterSpacing: 2, color: tr.color, marginBottom: 8,
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <span style={{ fontSize: 14 }}>{tr.icon}</span>
            <span>{tr.name}</span>
            <span style={{ marginLeft: "auto", fontSize: 9, color: "#252535" }}>
              {tr.days.length} days
            </span>
          </div>

          {tr.days.map((d, di) => {
            const active = trackIdx === ti && dayIdx === di;
            return (
              <button key={di} onClick={() => { setTrackIdx(ti); setDayIdx(di); }} style={{
                display: "block", width: "100%", textAlign: "left",
                background: "transparent", border: "none", cursor: "pointer",
                padding: "5px 8px", marginBottom: 3, borderRadius: 4,
                borderLeft: `2px solid ${active ? tr.color : "#1a1a2a"}`,
                transition: "all .2s", fontFamily: "inherit",
              }}>
                <div style={{ fontSize: 9, color: active ? tr.color : "#252535", letterSpacing: 1 }}>
                  {d.label}
                </div>
                <div style={{ fontSize: 10, color: active ? tr.color : "#334155", lineHeight: 1.4 }}>
                  {d.title}
                </div>
              </button>
            );
          })}
        </div>
      ))}

      {/* Datasets for current day */}
      <div style={{ borderTop: "1px solid #1a1a2a", marginTop: 4, paddingTop: 14, marginBottom: 14 }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#252535", marginBottom: 10 }}>
          TODAY'S DATASETS
        </div>
        {activeDay.datasets.map((ds, i) => (
          <div key={i} style={{
            fontSize: 10, color: "#334155", padding: "5px 0",
            borderBottom: "1px solid #0f0f1a",
            display: "flex", gap: 6,
          }}>
            <span style={{ color: activeTrack.color, fontSize: 9 }}>◆</span>
            <span style={{ lineHeight: 1.4 }}>{ds}</span>
          </div>
        ))}
      </div>

      {/* Platforms */}
      <div style={{ borderTop: "1px solid #1a1a2a", paddingTop: 14, marginBottom: 14 }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#252535", marginBottom: 10 }}>
          PRACTICE PLATFORMS
        </div>
        {PLATFORMS.map(p => (
          <div key={p} style={{ fontSize: 10, color: "#334155", padding: "4px 0", borderBottom: "1px solid #0f0f1a" }}>
            ↗ {p}
          </div>
        ))}
      </div>

      {/* Mock Interview reminder */}
      <div style={{
        padding: 14, background: "#080810",
        borderRadius: 8, border: "1px solid #1a1a2a", marginBottom: 12,
      }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#FF6B6B", marginBottom: 8 }}>MOCK INTERVIEW</div>
        <div style={{ fontSize: 10, color: "#334155", lineHeight: 1.6 }}>
          On final day: do a live timed session on StrataScratch or DataLemur. Explain out loud. Simulate real pressure.
        </div>
      </div>

      {/* Stack */}
      <div style={{ padding: 14, background: "#080810", borderRadius: 8, border: "1px solid #1a1a2a" }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#A78BFA", marginBottom: 8 }}>TECH STACK</div>
        {["PostgreSQL", "BigQuery", "Snowflake", "Apache Spark", "Delta Lake", "dbt Core", "Pandas", "Kafka"].map(s => (
          <div key={s} style={{ fontSize: 10, color: "#334155", padding: "3px 0", borderBottom: "1px solid #0f0f1a" }}>
            {s}
          </div>
        ))}
      </div>
    </aside>
  );
}
