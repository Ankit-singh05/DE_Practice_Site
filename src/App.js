import { useState } from "react";
import { TRACKS } from "./data";
import Header    from "./components/Header";
import Sidebar   from "./components/Sidebar";
import RightPanel from "./components/RightPanel";
import TopicPanel from "./components/TopicPanel";
import CheckList  from "./components/CheckList";

export default function App() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [dayIdx,   setDayIdx]   = useState(0);
  const [topicIdx, setTopicIdx] = useState(0);

  const track = TRACKS[trackIdx];
  const day   = track.days[dayIdx];
  const topic = day.topics[topicIdx];

  const handleSetTrackIdx = (i) => { setTrackIdx(i); setDayIdx(0); setTopicIdx(0); };
  const handleSetDayIdx   = (i) => { setDayIdx(i);   setTopicIdx(0); };

  return (
    <div style={{
      minHeight: "100vh",
      height: "100vh",
      background: "#080810",
      fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace",
      color: "#E2E8F0",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700;800&family=Syne:wght@400;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #080810; }
        ::-webkit-scrollbar-thumb { background: #1E1E2E; border-radius: 2px; }
        button { font-family: 'JetBrains Mono','Courier New',monospace; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .fade-in { animation: fadeIn .25s ease; }
      `}</style>

      {/* Top Nav */}
      <Header
        trackIdx={trackIdx}
        setTrackIdx={handleSetTrackIdx}
        setDayIdx={handleSetDayIdx}
        color={track.color}
        label={`${track.name} / ${day.label}`}
      />

      {/* Body */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* Left Sidebar */}
        <Sidebar
          trackIdx={trackIdx}
          dayIdx={dayIdx}
          setTrackIdx={handleSetTrackIdx}
          setDayIdx={handleSetDayIdx}
          color={track.color}
        />

        {/* Main Content */}
        <main style={{ flex: 1, overflowY: "auto" }}>

          {/* Day Header */}
          <div style={{
            padding: "28px 32px 22px",
            borderBottom: "1px solid #1a1a2a",
            background: `linear-gradient(135deg, ${track.color}08 0%, transparent 70%)`,
          }}>
            <div style={{
              fontSize: 10, letterSpacing: 4, color: track.color,
              marginBottom: 8, display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ animation: "pulse 1.5s infinite" }}>▶</span>
              <span>{day.label} · {day.hours}</span>
            </div>

            <h1 style={{
              fontFamily: "Syne, sans-serif", fontWeight: 900,
              fontSize: 26, color: "#F1F5F9",
              marginBottom: 6, lineHeight: 1.2,
            }}>
              {day.title}
            </h1>
            <p style={{ color: "#475569", fontSize: 13 }}>{day.tagline}</p>

            {/* Topic Pills */}
            <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
              {day.topics.map((t, i) => (
                <button key={i} onClick={() => setTopicIdx(i)} style={{
                  background: topicIdx === i ? track.color : "#12121C",
                  color: topicIdx === i ? "#080810" : "#475569",
                  border: "none", borderRadius: 20,
                  padding: "5px 16px", fontSize: 11, fontWeight: 700,
                  cursor: "pointer", transition: "all .2s",
                }}>
                  {t.icon} {t.title}
                </button>
              ))}
            </div>
          </div>

          {/* Content Grid */}
          <div
            className="fade-in"
            key={`${trackIdx}-${dayIdx}-${topicIdx}`}
            style={{
              padding: "24px 32px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
            }}
          >
            {/* Left Column: Topic Panel */}
            <div>
              <TopicPanel topic={topic} color={track.color} />
            </div>

            {/* Right Column: Qs + Tips + Datasets */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

              {/* Interview Questions */}
              <div style={{
                background: "#0A0A14", borderRadius: 10, padding: 20,
                border: "1px solid #1a1a2a",
              }}>
                <CheckList
                  items={day.interview_qs}
                  color={track.color}
                  storageKey={`${track.id}-day${day.day}`}
                />
              </div>

              {/* Pro Tips */}
              <div style={{
                background: `${track.color}0A`, borderRadius: 10, padding: 20,
                border: `1px solid ${track.color}28`,
              }}>
                <div style={{
                  fontSize: 9, letterSpacing: 3, color: track.color, marginBottom: 14,
                }}>
                  ★ PRO TIPS
                </div>
                {day.tips.map((tip, i) => (
                  <div key={i} style={{
                    display: "flex", gap: 10, padding: "8px 0",
                    borderBottom: i < day.tips.length - 1
                      ? `1px solid ${track.color}15` : "none",
                  }}>
                    <span style={{ color: track.color, flexShrink: 0, marginTop: 2 }}>→</span>
                    <span style={{ fontSize: 12.5, color: "#CBD5E1", lineHeight: 1.6 }}>{tip}</span>
                  </div>
                ))}
              </div>

              {/* Navigation hint */}
              <div style={{
                background: "#0A0A14", borderRadius: 10, padding: 16,
                border: "1px solid #1a1a2a",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <button
                  disabled={dayIdx === 0 && trackIdx === 0}
                  onClick={() => {
                    if (dayIdx > 0) handleSetDayIdx(dayIdx - 1);
                    else if (trackIdx > 0) {
                      const prevTrack = TRACKS[trackIdx - 1];
                      handleSetTrackIdx(trackIdx - 1);
                      setTimeout(() => handleSetDayIdx(prevTrack.days.length - 1), 0);
                    }
                  }}
                  style={{
                    background: "transparent", border: "1px solid #1a1a2a",
                    color: "#475569", borderRadius: 6,
                    padding: "6px 14px", fontSize: 11, cursor: "pointer",
                    fontFamily: "inherit",
                    opacity: (dayIdx === 0 && trackIdx === 0) ? 0.3 : 1,
                  }}
                >
                  ← PREV DAY
                </button>

                <span style={{ fontSize: 10, color: "#252535" }}>
                  {track.days.indexOf(day) + 1} / {track.days.length} in {track.name}
                </span>

                <button
                  disabled={dayIdx === track.days.length - 1 && trackIdx === TRACKS.length - 1}
                  onClick={() => {
                    if (dayIdx < track.days.length - 1) handleSetDayIdx(dayIdx + 1);
                    else if (trackIdx < TRACKS.length - 1) handleSetTrackIdx(trackIdx + 1);
                  }}
                  style={{
                    background: `${track.color}18`, border: `1px solid ${track.color}`,
                    color: track.color, borderRadius: 6,
                    padding: "6px 14px", fontSize: 11, cursor: "pointer",
                    fontFamily: "inherit",
                    opacity: (dayIdx === track.days.length - 1 && trackIdx === TRACKS.length - 1) ? 0.3 : 1,
                  }}
                >
                  NEXT DAY →
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <RightPanel
          trackIdx={trackIdx}
          dayIdx={dayIdx}
          setTrackIdx={handleSetTrackIdx}
          setDayIdx={handleSetDayIdx}
        />
      </div>

      {/* Footer */}
      <footer style={{
        background: "#0A0A14", borderTop: "1px solid #1a1a2a",
        padding: "8px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        fontSize: 10, color: "#252535", flexShrink: 0,
      }}>
        <span>◈ DE_BOOTCAMP · SQL · Pandas · PySpark · 10 days total</span>
        <div style={{ display: "flex", gap: 20 }}>
          {TRACKS.map(t => (
            <span key={t.id} style={{ color: t.color }}>
              {t.icon} {t.name}: {t.days.length} days
            </span>
          ))}
        </div>
        <span style={{ color: track.color, animation: "pulse 2s infinite" }}>
          ● {track.name} / {day.label}
        </span>
      </footer>
    </div>
  );
}
