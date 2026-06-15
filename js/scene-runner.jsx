/* global React */
/* ============================================================
   SceneRunner — progress-based animation engine for demos.
   Each scene gets a 0→1 progress value over its duration.
   ============================================================ */
const { useState: useSrS, useEffect: useSrE, useRef: useSrR } = React;

const SR_TONES = {
  primary: { bg: "oklch(0.96 0.04 275 / 0.96)", bd: "oklch(0.78 0.10 275)", col: "oklch(0.34 0.16 275)" },
  warm:    { bg: "oklch(0.96 0.05 60 / 0.96)",  bd: "oklch(0.82 0.10 60)",  col: "oklch(0.40 0.16 60)"  },
  hot:     { bg: "oklch(0.96 0.06 22 / 0.96)",  bd: "oklch(0.84 0.10 22)",  col: "oklch(0.46 0.18 22)"  },
  green:   { bg: "oklch(0.95 0.06 152 / 0.96)", bd: "oklch(0.80 0.10 152)", col: "oklch(0.36 0.14 152)" },
  violet:  { bg: "oklch(0.96 0.05 290 / 0.96)", bd: "oklch(0.82 0.08 290)", col: "oklch(0.40 0.16 290)" },
};
const SR_POS = {
  tl: { top: 12, left: 12 },
  tr: { top: 12, right: 12 },
  bl: { bottom: 12, left: 12 },
  br: { bottom: 12, right: 12 },
};

function SceneRunner({ scenes, className = "" }) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [idx, setIdx] = useSrS(0);
  const [playing, setPlaying] = useSrS(true);
  const [progress, setProgress] = useSrS(0);
  const [inView, setInView] = useSrS(false);
  const [hovered, setHovered] = useSrS(false);
  const [calloutIn, setCalloutIn] = useSrS(true);
  const [overlayVis, setOverlayVis] = useSrS(false);
  const ref = useSrR(null);
  const startRef = useSrR(0);
  const elRef = useSrR(0);
  const prevRef = useSrR(-1);
  const xfRef = useSrR(-1);
  const [xfFrom, setXfFrom] = useSrS(-1);

  useSrE(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const scene = scenes[idx];
  const active = playing && inView && !reduced;

  useSrE(() => {
    if (!active) {
      if (startRef.current) elRef.current = Math.min(scene.duration, performance.now() - startRef.current);
      return;
    }
    startRef.current = performance.now() - elRef.current;
    let raf = 0;
    const tick = () => {
      const t = Math.min(1, (performance.now() - startRef.current) / scene.duration);
      setProgress(t);
      if (t >= 1) { elRef.current = 0; setIdx(i => (i + 1) % scenes.length); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, idx, scene.duration, scenes.length]);

  useSrE(() => {
    if (prevRef.current === idx) return;
    prevRef.current = idx;
    setCalloutIn(false);
    const t = setTimeout(() => setCalloutIn(true), 200);
    return () => clearTimeout(t);
  }, [idx]);

  // gentle crossfade: hold the previous scene's final frame on top, fading out
  useSrE(() => {
    if (xfRef.current === idx) return;
    const from = xfRef.current;
    xfRef.current = idx;
    if (from >= 0 && !reduced) {
      setXfFrom(from);
      const t = setTimeout(() => setXfFrom(-1), 480);
      return () => clearTimeout(t);
    }
  }, [idx]);

  function jumpTo(i) { elRef.current = 0; startRef.current = performance.now(); setProgress(0); setIdx(i); }

  const c = scene.callout;
  const tone = c ? SR_TONES[c.tone || "primary"] : null;
  const p = reduced ? 1 : progress;

  return (
    <div ref={ref} className={className} style={{ position: "relative" }}
      onMouseEnter={() => { setHovered(true); setOverlayVis(true); }}
      onMouseLeave={() => { setHovered(false); setOverlayVis(false); }}>
      <div style={{ position: "relative" }}>
        <style>{`@keyframes srXfade { from { opacity: 1; } to { opacity: 0; } }`}</style>
        {scene.render(p)}
        {xfFrom >= 0 && xfFrom !== idx && scenes[xfFrom] && (
          <div key={"xf" + xfFrom} aria-hidden style={{ position: "absolute", inset: 0, zIndex: 18, pointerEvents: "none", animation: "srXfade 480ms ease forwards" }}>
            {scenes[xfFrom].render(1)}
          </div>
        )}
        {overlayVis && (
          <div
            onClick={() => setPlaying(v => !v)}
            style={{
              position: "absolute", inset: 0, zIndex: 22,
              display: "grid", placeItems: "center",
              cursor: "pointer",
              background: "oklch(0 0 0 / 0.12)",
              borderRadius: 12,
              transition: "background 150ms",
            }}
          >
            <div style={{
              width: 54, height: 54, borderRadius: "50%",
              background: "oklch(1 0 0 / 0.92)",
              display: "grid", placeItems: "center",
              fontSize: 22, lineHeight: 1,
              boxShadow: "0 4px 28px oklch(0 0 0 / 0.22)",
              transform: overlayVis ? "scale(1)" : "scale(0.7)",
              transition: "transform 180ms cubic-bezier(0.34,1.4,0.64,1)",
              userSelect: "none",
            }}>{playing ? "⏸" : "▶"}</div>
          </div>
        )}
        {c && tone && (
          <div style={{
            position: "absolute", zIndex: 30, maxWidth: 260, pointerEvents: "none",
            ...SR_POS[c.position || "tr"],
            opacity: calloutIn ? 1 : 0,
            transform: calloutIn ? "none" : "translateY(8px) scale(0.95)",
            transition: "opacity 220ms ease, transform 220ms ease",
          }}>
            <div style={{
              borderRadius: 16, border: `1px solid ${tone.bd}`, background: tone.bg, color: tone.col,
              padding: "12px 16px", boxShadow: "0 8px 24px -4px oklch(0 0 0 / 0.18)", backdropFilter: "blur(8px)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.75)", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>✦</span>
                <span style={{ fontFamily: "var(--f-display)", fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{c.title}</span>
              </div>
              <p style={{ margin: "6px 0 0", fontSize: 12, lineHeight: 1.5, opacity: 0.9 }}>{c.body}</p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <button
          onClick={() => setPlaying(v => !v)}
          style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--brand-primary)", color: "var(--text-on-brand)", border: "none", cursor: "pointer", display: "grid", placeItems: "center", flexShrink: 0, fontSize: 14 }}
          aria-label={playing ? "Pause" : "Play"}
        >{playing && active ? "⏸" : "▶"}</button>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, flex: 1 }}>
          {scenes.map((s, i) => {
            const on = i === idx;
            return (
              <button key={s.id} onClick={() => jumpTo(i)} style={{
                position: "relative", overflow: "hidden", borderRadius: 999,
                border: `1px solid ${on ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`,
                background: on ? "var(--brand-primary)" : "var(--bg-surface)",
                color: on ? "var(--text-on-brand)" : "var(--text-muted)",
                padding: "5px 12px", fontSize: 12, fontWeight: 500, cursor: "pointer",
              }}>
                {on && <span style={{ position: "absolute", inset: "0 auto 0 0", width: `${progress * 100}%`, background: "oklch(0.42 0.18 275)" }} />}
                <span style={{ position: "relative", fontFamily: "var(--f-mono)", fontSize: "10.5px", opacity: 0.6, marginRight: 5 }}>0{i + 1}</span>
                <span style={{ position: "relative" }}>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SceneRunner });
