import { TRACKS } from "../data";

export default function Header({ trackIdx, setTrackIdx, setDayIdx, color, label }) {
  const totalDays = TRACKS.reduce((a, t) => a + t.days.length, 0);

  return (
    <header style={{
      background: "#0A0A14",
      borderBottom: "1px solid #1a1a2a",
      padding: "0 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 200,
      height: 52, flexShrink: 0,
      fontFamily: "inherit",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{
          fontFamily: "Syne, sans-serif", fontWeight: 900, fontSize: 16,
          color, letterSpacing: -0.5,
        }}>
          ◈ DE_INTERVIEW_BOOTCAMP
        </span>
        <span style={{ color: "#1E1E2E", fontSize: 11 }}>
          / {totalDays}-day · SQL + Pandas + PySpark
        </span>
      </div>

      {/* Track selector */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {TRACKS.map((t, i) => (
          <button key={t.id} onClick={() => { setTrackIdx(i); setDayIdx(0); }} style={{
            background: trackIdx === i ? `${t.color}18` : "transparent",
            border: `1px solid ${trackIdx === i ? t.color : "#1a1a2a"}`,
            color: trackIdx === i ? t.color : "#334155",
            borderRadius: 20, padding: "5px 16px", fontSize: 11,
            cursor: "pointer", transition: "all .2s",
            fontFamily: "inherit", fontWeight: 600,
          }}>
            {t.icon} {t.name}
          </button>
        ))}
      </div>

      {/* Active indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          fontSize: 9, color, letterSpacing: 2,
          animation: "pulse 2s infinite",
        }}>● ACTIVE</span>
        <span style={{ fontSize: 10, color: "#334155" }}>{label}</span>
      </div>
    </header>
  );
}
