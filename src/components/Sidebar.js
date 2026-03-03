import { TRACKS } from "../data";

export default function Sidebar({ trackIdx, dayIdx, setTrackIdx, setDayIdx, color }) {
  const track = TRACKS[trackIdx];

  return (
    <nav style={{
      width: 220, background: "#0A0A14", borderRight: "1px solid #1a1a2a",
      overflowY: "auto", flexShrink: 0,
      display: "flex", flexDirection: "column",
      fontFamily: "inherit",
    }}>
      <div style={{ padding: "20px 14px 10px", flex: 1 }}>
        {/* Track label */}
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#252535", marginBottom: 6 }}>
          {track.name.toUpperCase()} TRACK
        </div>
        <div style={{ fontSize: 11, color: "#334155", lineHeight: 1.5, marginBottom: 16 }}>
          {track.desc}
        </div>

        {/* Day buttons */}
        {track.days.map((d, i) => (
          <button key={i} onClick={() => setDayIdx(i)} style={{
            width: "100%", textAlign: "left",
            background: dayIdx === i ? `${track.color}14` : "transparent",
            border: `1px solid ${dayIdx === i ? track.color : "#1a1a2a"}`,
            borderRadius: 8, padding: "10px 12px", marginBottom: 6,
            cursor: "pointer", transition: "all .2s",
            fontFamily: "inherit",
          }}>
            <div style={{ fontSize: 9, letterSpacing: 2, color: dayIdx === i ? track.color : "#334155", marginBottom: 4 }}>
              {d.label}
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.35, color: dayIdx === i ? track.color : "#64748B" }}>
              {d.title}
            </div>
            <div style={{ fontSize: 10, marginTop: 5, color: dayIdx === i ? `${track.color}77` : "#252535" }}>
              ⏱ {d.hours}
            </div>
          </button>
        ))}
      </div>

      {/* Other tracks */}
      <div style={{ padding: "12px 14px", borderTop: "1px solid #1a1a2a" }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#252535", marginBottom: 10 }}>
          SWITCH TRACK
        </div>
        {TRACKS.filter(t => t.id !== track.id).map(t => (
          <button key={t.id} onClick={() => { setTrackIdx(TRACKS.indexOf(t)); setDayIdx(0); }} style={{
            display: "flex", alignItems: "center", gap: 8, width: "100%",
            background: "transparent", border: "1px solid #1a1a2a",
            borderRadius: 6, padding: "8px 10px", marginBottom: 6,
            cursor: "pointer", transition: "all .2s", fontFamily: "inherit",
          }}>
            <span style={{ color: t.color, fontSize: 14 }}>{t.icon}</span>
            <span style={{ fontSize: 11, color: "#475569" }}>{t.name}</span>
            <span style={{ marginLeft: "auto", fontSize: 9, color: "#252535" }}>{t.days.length}d</span>
          </button>
        ))}
      </div>

      {/* Daily schedule */}
      <div style={{ padding: "12px 14px", borderTop: "1px solid #1a1a2a" }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: "#252535", marginBottom: 10 }}>DAILY SCHEDULE</div>
        {[
          ["60m", "Review concepts"],
          ["90m", "Write code from scratch"],
          ["60m", "Optimize & refactor"],
          ["60m", "Interview Q practice"],
          ["30m", "System design review"],
        ].map(([t, task]) => (
          <div key={task} style={{ display: "flex", gap: 8, padding: "4px 0", alignItems: "flex-start" }}>
            <span style={{ fontSize: 9, color: track.color, flexShrink: 0, marginTop: 2 }}>{t}</span>
            <span style={{ fontSize: 10, color: "#334155" }}>{task}</span>
          </div>
        ))}
      </div>
    </nav>
  );
}
