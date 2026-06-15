/* global React, SceneRunner, DeviceFrame, WaIcon */
/* RecoveryIntelDemo — Lead Recovery Intelligence (SaaS-style guided demo)
   Arc: Going quiet → Your store's rhythm → The recovery board → Zoom into John → The opening → Saved → The Monday tally
   Cast: John G. (@john.g) — asked about the olive linen co-ord, then drifted. */

function riSt(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
function riEase(t) { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); }
function riType(s, p) { return s.slice(0, Math.ceil(s.length * Math.max(0, Math.min(1, p)))); }
/* snap-in: full reveal within ~5% of the scene, then hold */
function riSnap(p, at, len = 0.05) { return riEase(riSt(p, at, at + len)); }

const RI_TONES = {
  primary: { bg: "oklch(0.96 0.04 275 / 0.97)", bd: "oklch(0.78 0.10 275)", col: "oklch(0.34 0.16 275)" },
  warm:    { bg: "oklch(0.96 0.05 60 / 0.97)",  bd: "oklch(0.82 0.10 60)",  col: "oklch(0.42 0.16 60)"  },
  hot:     { bg: "oklch(0.96 0.06 22 / 0.97)",  bd: "oklch(0.84 0.10 22)",  col: "oklch(0.46 0.18 22)"  },
  green:   { bg: "oklch(0.95 0.06 152 / 0.97)", bd: "oklch(0.80 0.10 152)", col: "oklch(0.36 0.14 152)" },
};

const RI_MSG_SENT = "Hi John! The olive linen co-ord you asked about — the L is back in stock and it's in our weekend 20% window. Want me to hold one till tonight?";

/* ============================================================
   Shared chrome
   ============================================================ */
function RiNarration({ step, total = 7, title, text, show = 1 }) {
  return (
    <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 14, borderRadius: 12, border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 45%, transparent)", padding: "11px 16px", opacity: show, transform: `translateY(${(1 - show) * 4}px)`, transition: "opacity 200ms, transform 200ms" }}>
      <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700, color: "var(--brand-primary)", flexShrink: 0, letterSpacing: "0.04em" }}>STEP {String(step).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      <span style={{ width: 1, height: 24, background: "var(--border-subtle)", flexShrink: 0 }} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <span style={{ fontFamily: "var(--f-display)", fontSize: 13, fontWeight: 700, marginRight: 8 }}>{title}</span>
        <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>{text}</span>
      </div>
      <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} style={{ width: i + 1 === step ? 16 : 6, height: 6, borderRadius: 999, background: i + 1 === step ? "var(--brand-primary)" : i + 1 < step ? "color-mix(in oklab, var(--brand-primary) 35%, transparent)" : "var(--border-subtle)", transition: "all 300ms" }} />
        ))}
      </div>
    </div>
  );
}

/* pointer-label annotation: dot + leader line + label, pointing from a UI element */
function RiPin({ left, top, right, bottom, text, tone = "primary", dir = "left", show = 1 }) {
  const t = RI_TONES[tone];
  const label = <span style={{ borderRadius: 999, border: `1px solid ${t.bd}`, background: t.bg, color: t.col, padding: "3px 9px", fontSize: 10.5, fontWeight: 600, whiteSpace: "nowrap", boxShadow: "0 4px 14px -6px oklch(0 0 0 / 0.28)", backdropFilter: "blur(6px)" }}>{text}</span>;
  const dot = <span style={{ width: 7, height: 7, borderRadius: "50%", background: t.col, boxShadow: `0 0 0 3px ${t.bg}`, flexShrink: 0 }} />;
  const hline = <span style={{ width: 16, height: 1, background: t.bd, flexShrink: 0 }} />;
  const vline = <span style={{ width: 1, height: 14, background: t.bd, flexShrink: 0 }} />;
  let inner;
  if (dir === "left") inner = <div style={{ display: "flex", alignItems: "center", gap: 5 }}>{dot}{hline}{label}</div>;
  else if (dir === "right") inner = <div style={{ display: "flex", alignItems: "center", gap: 5 }}>{label}{hline}{dot}</div>;
  else if (dir === "down") inner = <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>{label}{vline}{dot}</div>;
  else inner = <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>{dot}{vline}{label}</div>;
  return <div style={{ position: "absolute", left, top, right, bottom, zIndex: 18, pointerEvents: "none", opacity: show, transform: `translateY(${(1 - show) * 5}px)`, transition: "opacity 250ms, transform 250ms" }}>{inner}</div>;
}

function RiBubble({ side = "left", children, op = 1, time }) {
  const left = side === "left";
  return (
    <div style={{ display: "flex", justifyContent: left ? "flex-start" : "flex-end", opacity: op, transform: `translateY(${(1 - op) * 6}px)` }}>
      <div style={{
        maxWidth: "74%", borderRadius: left ? "14px 14px 14px 4px" : "14px 14px 4px 14px",
        background: left ? "var(--bg-surface)" : "oklch(0.93 0.05 152)",
        border: `1px solid ${left ? "var(--border-subtle)" : "oklch(0.85 0.07 152)"}`,
        padding: "8px 12px", fontSize: 12.5, lineHeight: 1.5, color: "var(--text-primary)",
      }}>
        {children}
        {time && <div style={{ marginTop: 3, textAlign: "right", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--text-muted)" }}>{time}</div>}
      </div>
    </div>
  );
}

function RiChatHeader({ chip }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "10px 16px", flexShrink: 0 }}>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, oklch(0.78 0.10 250), oklch(0.66 0.13 275))", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 11, fontWeight: 700, color: "white" }}>JG</div>
        <span style={{ position: "absolute", right: -3, bottom: -3 }}><WaIcon size={14} /></span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--f-display)", fontSize: 13.5, fontWeight: 700, letterSpacing: "-0.01em" }}>John G.</div>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>@john.g · WhatsApp</div>
      </div>
      {chip}
    </div>
  );
}

function RiChatShell({ url = "app.sellthinker.com/inbox/john-g", chip, cursor, pins, children }) {
  return (
    <DeviceFrame label="Lead recovery — John G." url={url}>
      <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
        <RiChatHeader chip={chip} />
        <div style={{ flex: 1, overflow: "hidden", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8, background: "color-mix(in oklab, var(--bg-surface-2) 30%, transparent)", position: "relative" }}>
          {children}
        </div>
        {pins}
        {cursor}
      </div>
    </DeviceFrame>
  );
}

function RiCursor({ x, y, click }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 25, pointerEvents: "none", transform: `scale(${click ? 0.82 : 1})`, transition: "left 380ms cubic-bezier(0.34,1.2,0.64,1), top 380ms cubic-bezier(0.34,1.2,0.64,1), transform 100ms" }}>
      <svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 2 L20 12 L12 13 L9 21 Z" fill="white" stroke="oklch(0.20 0.03 270)" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      {click && <span style={{ position: "absolute", left: -7, top: -7, width: 32, height: 32, borderRadius: "50%", border: "2px solid var(--brand-primary)", animation: "ri-ring 0.5s ease-out forwards" }} />}
    </div>
  );
}

/* ============================================================
   Dashboard data + reusable rows (scene 3 + zoom backdrop)
   ============================================================ */
const RI_URG = {
  hot:  { bg: "oklch(0.96 0.06 22)",  bd: "oklch(0.84 0.10 22)",  col: "oklch(0.46 0.18 22)"  },
  warm: { bg: "oklch(0.96 0.05 60)",  bd: "oklch(0.82 0.10 60)",  col: "oklch(0.44 0.16 60)"  },
  calm: { bg: "var(--bg-surface-2)",  bd: "var(--border-subtle)", col: "var(--text-muted)"    },
};
const RI_LEADS = [
  { init: "CL", name: "Coco L.",   handle: "@coco.linens",  asked: "Stitched kurta · size 8", score: "Cold · 52", left: "2h left",  urg: "hot"  },
  { init: "JG", name: "John G.",   handle: "@john.g",       asked: "Olive linen co-ord · L",  score: "Warm · 74", left: "5h left",  urg: "warm", john: true },
  { init: "AW", name: "Arushi W.", handle: "@arushi.wears", asked: "Blush slip dress",        score: "Warm · 66", left: "11h left", urg: "warm" },
  { init: "NA", name: "Nida A.",   handle: "@nida.atelier", asked: "Gold layered chain",      score: "Warm · 61", left: "22h left", urg: "calm" },
];

function RiDashRows({ p = 1, john, pinShow = 0, buttons = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {RI_LEADS.map((l, i) => {
        const rp = riSnap(p, 0.04 + i * 0.06, 0.08);
        const u = RI_URG[l.urg];
        const hl = l.john && john;
        return (
          <div key={l.handle} style={{ position: "relative", opacity: rp, transform: `translateY(${(1 - rp) * 6}px)`, marginTop: l.john ? 14 : 0, display: "flex", flexDirection: "column", borderRadius: "var(--r-md)", border: `1px solid ${hl ? "color-mix(in oklab, var(--brand-primary) 45%, transparent)" : "var(--border-subtle)"}`, background: hl ? "color-mix(in oklab, var(--brand-primary) 6%, transparent)" : "var(--bg-surface)", boxShadow: hl ? "0 6px 20px -10px oklch(0.45 0.18 275 / 0.4)" : "none", transition: "border-color 250ms, background 250ms", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "30px 1fr auto auto", alignItems: "center", gap: 12, padding: "10px 13px" }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: l.john ? "linear-gradient(135deg, oklch(0.78 0.10 250), oklch(0.66 0.13 275))" : "var(--bg-surface-2)", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 10, fontWeight: 700, color: l.john ? "white" : "var(--text-muted)", flexShrink: 0 }}>{l.init}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 12.5, fontWeight: 600 }}>{l.name}</span>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>{l.handle}</span>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Asked about {l.asked}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>{l.score}</span>
              <span style={{ borderRadius: 999, border: `1px solid ${u.bd}`, background: u.bg, color: u.col, padding: "2px 8px", fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 600 }}>◷ {l.left}</span>
            </div>
            {buttons && (
              <span style={{ borderRadius: 999, padding: "6px 12px", fontSize: 11, fontWeight: 600, flexShrink: 0, background: hl ? "var(--brand-primary)" : "var(--bg-surface-2)", color: hl ? "var(--text-on-brand)" : "var(--text-secondary)", border: hl ? "none" : "1px solid var(--border-subtle)" }}>Recover</span>
            )}
            </div>
            {hl && (
              <div style={{ borderTop: "1px solid color-mix(in oklab, var(--brand-primary) 22%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "6px 13px", display: "flex", alignItems: "center", gap: 7, opacity: pinShow, transform: `translateY(${(1 - pinShow) * -4}px)`, transition: "opacity 250ms, transform 250ms" }}>
                <span style={{ fontSize: 11 }}>⚡</span>
                <span style={{ fontSize: 11, color: "var(--brand-primary)", fontWeight: 500 }}>One alert, fired once — inside his recovery window. Tap to reopen the chat.</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function RiStatTile({ n, label, tone, op }) {
  const colMap = { hot: "oklch(0.55 0.18 22)", green: "oklch(0.50 0.13 152)", primary: "var(--brand-primary)" };
  return (
    <div style={{ flex: 1, opacity: op, transform: `translateY(${(1 - op) * 6}px)`, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "12px 14px", boxShadow: "var(--shadow-sm)" }}>
      <div style={{ fontFamily: "var(--f-display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1, color: colMap[tone] }}>{n}</div>
      <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginTop: 6 }}>{label}</div>
    </div>
  );
}

/* ================================================================
   Scene 1 — Going quiet  (non-technical · short)
   ================================================================ */
const RI_DAYS = [
  { label: "1 day · no reply",   hue: null },
  { label: "2 days · quiet",     hue: 60   },
  { label: "3 days 4h · fading", hue: 22   },
];

function RiSceneQuiet({ p }) {
  const chipFade = riSnap(p, 0.78, 0.06);
  return (
    <>
      <RiChatShell
        chip={
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, border: `1px solid ${chipFade > 0.5 ? "oklch(0.84 0.10 22)" : "oklch(0.82 0.10 60)"}`, background: chipFade > 0.5 ? "oklch(0.96 0.06 22)" : "oklch(0.96 0.05 60)", color: chipFade > 0.5 ? "oklch(0.46 0.18 22)" : "oklch(0.42 0.16 60)", transition: "all 300ms" }}>
            {chipFade > 0.5 ? "● Going quiet" : "Warm · 74"}
          </span>
        }>
        <RiBubble side="left" op={riSnap(p, 0.04)} time="Fri 7:41 PM">Hi! Saw the olive linen co-ord on your story 🔥 do you have it in L?</RiBubble>
        <RiBubble side="right" op={riSnap(p, 0.12)} time="Fri 7:48 PM">Yes! ₹2,950 with free shipping. Want me to hold one for you?</RiBubble>
        <RiBubble side="left" op={riSnap(p, 0.20)} time="Fri 7:52 PM">Let me think — will confirm by tonight!</RiBubble>
        <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
          {RI_DAYS.map((d, i) => {
            const dp = riSnap(p, 0.34 + i * 0.13, 0.07);
            return (
              <div key={d.label} style={{ opacity: dp, transform: `translateY(${(1 - dp) * 5}px)`, display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
                <span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, padding: "3px 10px", borderRadius: 999, border: `1px solid ${d.hue ? `oklch(0.84 0.09 ${d.hue})` : "var(--border-subtle)"}`, background: d.hue ? `oklch(0.96 0.05 ${d.hue})` : "var(--bg-surface)", color: d.hue ? `oklch(0.44 0.16 ${d.hue})` : "var(--text-muted)" }}>{d.label}</span>
                <span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
              </div>
            );
          })}
        </div>
      </RiChatShell>
      <RiNarration step={1} show={riSnap(p, 0.02)} title="A lead goes quiet." text="John asked, then drifted. Day 3 is when most sellers stop noticing — and most buyers stop waiting." />
    </>
  );
}

/* ================================================================
   Scene 2 — Your store's rhythm  (technical · long, annotated curve)
   ================================================================ */
function RiSceneCurve({ p }) {
  const W = 580, H = 230;
  const curve = (x) => 24 + 168 * (1 / (1 + Math.exp(-(x * 7 - 3.1))));
  const px = (x) => 24 + x * (W - 44);
  const pts = [];
  for (let i = 0; i <= 60; i++) { const x = i / 60; pts.push(`${px(x)},${curve(x)}`); }
  const path = "M" + pts.join(" L");
  const drawP = riEase(riSt(p, 0.05, 0.40));
  const bandP = riSnap(p, 0.40, 0.10);
  const dotP  = riEase(riSt(p, 0.50, 0.74));
  const a1    = riSnap(p, 0.74, 0.06); // window stat
  const a2    = riSnap(p, 0.82, 0.06); // after day 5 stat
  const dx = 0.06 + dotP * 0.46;
  const cx = px(dx), cy = curve(dx);
  const LEN = 720;
  const bx = px(0.43), bw = px(0.64) - px(0.43);
  return (
    <>
      <DeviceFrame label="Recovery intelligence" url="app.sellthinker.com/recovery/patterns">
        <div style={{ height: 452, padding: "18px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
          <div>
            <div style={{ fontFamily: "var(--f-display)", fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em" }}>When your buyers actually go cold</div>
            <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>Chance of a reply by days of silence — learned from <b>your own</b> closed chats, not a rule book</div>
          </div>
          <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
            <svg viewBox={`0 0 ${W} ${H + 26}`} style={{ width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid meet">
              {/* recovery window band */}
              <rect x={bx} y={14} width={bw} height={H - 8} rx={8} fill="oklch(0.96 0.05 60)" stroke="oklch(0.86 0.08 60)" strokeDasharray="4 4" opacity={bandP} />
              <text x={bx + bw / 2} y={30} textAnchor="middle" fontFamily="var(--f-mono)" fontSize="9.5" fontWeight="600" fill="oklch(0.44 0.16 60)" opacity={bandP}>RECOVERY WINDOW</text>
              {/* axis */}
              <line x1="24" y1={H} x2={W - 20} y2={H} stroke="var(--border-subtle)" />
              {["day 1", "day 2", "day 3", "day 4", "day 5", "day 6", "day 7"].map((d, i) => (
                <text key={d} x={px((i + 0.5) / 7)} y={H + 16} textAnchor="middle" fontFamily="var(--f-mono)" fontSize="9.5" fill="var(--text-muted)">{d}</text>
              ))}
              {/* curve */}
              <path d={path} fill="none" stroke="var(--brand-primary)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN * (1 - drawP)} />
              {/* stat ON the chart: window */}
              <g opacity={a1} transform={`translate(${bx + bw / 2}, 86)`}>
                <rect x={-58} y={-16} width={116} height={32} rx={8} fill="oklch(0.97 0.04 152)" stroke="oklch(0.82 0.10 152)" />
                <text x={0} y={-2} textAnchor="middle" fontFamily="var(--f-display)" fontSize="13" fontWeight="700" fill="oklch(0.36 0.14 152)">6 in 10 reply</text>
                <text x={0} y={11} textAnchor="middle" fontFamily="var(--f-mono)" fontSize="8.5" fill="oklch(0.40 0.12 152)">if you nudge here</text>
              </g>
              {/* stat ON the chart: after day 5 */}
              <g opacity={a2} transform={`translate(${px(0.84)}, 150)`}>
                <rect x={-54} y={-16} width={108} height={32} rx={8} fill="oklch(0.97 0.05 22)" stroke="oklch(0.84 0.10 22)" />
                <text x={0} y={-2} textAnchor="middle" fontFamily="var(--f-display)" fontSize="13" fontWeight="700" fill="oklch(0.46 0.18 22)">−60% intent</text>
                <text x={0} y={11} textAnchor="middle" fontFamily="var(--f-mono)" fontSize="8.5" fill="oklch(0.48 0.16 22)">after day 5</text>
              </g>
              {/* John dot */}
              {dotP > 0.01 && (
                <g opacity={Math.min(1, dotP * 3)}>
                  <circle cx={cx} cy={cy} r="7" fill="oklch(0.58 0.20 22)" stroke="white" strokeWidth="2" />
                  <text x={cx} y={cy - 13} textAnchor="middle" fontFamily="var(--f-display)" fontSize="11" fontWeight="700" fill="oklch(0.46 0.18 22)">John · day 3</text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </DeviceFrame>
      <RiNarration step={2} show={riSnap(p, 0.02)} title="It learns your timing." text="Some stores lose buyers by day 3, others hold to day 7. SellThinker finds the moment that's true for you." />
    </>
  );
}

/* ================================================================
   Scene 3 — The recovery board  (technical · long, new dashboard)
   ================================================================ */
function RiSceneDashboard({ p }) {
  const stats = [
    { n: "3", label: "In recovery window", tone: "hot" },
    { n: "6", label: "Recovered this week", tone: "green" },
    { n: "₹14k", label: "Revenue saved", tone: "green" },
  ];
  const johnP = riSnap(p, 0.62, 0.10);
  const pinP  = riSnap(p, 0.78, 0.08);
  return (
    <>
      <DeviceFrame label="Recovery board" url="app.sellthinker.com/recovery">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
          <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "11px 20px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Recovery board</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Tuesday · fading leads still inside their window</div>
            </div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid oklch(0.84 0.10 22)", background: "oklch(0.96 0.06 22)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, color: "oklch(0.46 0.18 22)" }}>4 active</span>
          </div>
          <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
            <div style={{ display: "flex", gap: 10 }}>
              {stats.map((s, i) => <RiStatTile key={s.label} {...s} op={riSnap(p, 0.04 + i * 0.06, 0.08)} />)}
            </div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", opacity: riSnap(p, 0.22) }}>Ranked by hours left</div>
            <RiDashRows p={p} john={johnP > 0.5} pinShow={pinP} />
          </div>
        </div>
      </DeviceFrame>
      <RiNarration step={3} show={riSnap(p, 0.02)} title="Your recovery board." text="Every fading lead in one place — ranked by how long you've got, with the one move that reopens each chat." />
    </>
  );
}

/* ================================================================
   Scene 4 — Zoom into John  (SaaS contextual zoom-in)
   ================================================================ */
function RiSceneAlert({ p }) {
  const zoom = riEase(riSt(p, 0, 0.24));   // dive through the board
  const cardP = riSnap(p, 0.20, 0.10);
  const metaP = riSt(p, 0.34, 0.66);
  const pinP  = riSnap(p, 0.74, 0.08);
  const meta = [
    ["Last reply", "3d 4h ago"],
    ["Score when warm", "Warm · 74"],
    ["Reach out within", "5 hours"],
    ["He asked about", "Olive linen co-ord · L"],
  ];
  return (
    <>
      <DeviceFrame label="Recovery board" url="app.sellthinker.com/recovery/john-g">
        <div style={{ height: 452, position: "relative", overflow: "hidden", background: "color-mix(in oklab, var(--bg-surface-2) 30%, transparent)" }}>
          {/* board backdrop being dived through */}
          <div style={{ position: "absolute", inset: 0, padding: "16px 18px", transformOrigin: "50% 60%", transform: `scale(${1 + zoom * 1.5})`, opacity: 1 - zoom, filter: `blur(${zoom * 3}px)`, pointerEvents: "none" }}>
            <RiDashRows p={1} john buttons />
          </div>
          {/* John's alert detail, resolving from the zoom */}
          <div style={{ position: "absolute", inset: 0, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12, opacity: cardP, transform: `scale(${0.94 + cardP * 0.06})`, transformOrigin: "50% 45%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, oklch(0.78 0.10 250), oklch(0.66 0.13 275))", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 14, fontWeight: 700, color: "white", flexShrink: 0 }}>JG</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: "var(--f-display)", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>John G.</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 999, border: "1px solid oklch(0.84 0.10 22)", background: "oklch(0.96 0.06 22)", color: "oklch(0.46 0.18 22)", padding: "2px 9px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600 }}>⚡ Recovery window · 5h left</span>
                </div>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>@john.g · WhatsApp · one alert, fired once</div>
              </div>
            </div>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              {meta.map(([k, v], i) => {
                const mp = riSnap(metaP, i * 0.14, 0.12);
                return (
                  <div key={k} style={{ opacity: mp, transform: `translateY(${(1 - mp) * 5}px)`, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "11px 13px" }}>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>{k}</div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 3 }}>{v}</div>
                  </div>
                );
              })}
              <RiPin right={8} top={-6} text="Why now — pulled from his chat" tone="primary" dir="right" show={pinP} />
            </div>
            <div style={{ opacity: riSnap(p, 0.52, 0.12), transform: `translateY(${(1 - riSnap(p, 0.52, 0.12)) * 6}px)`, display: "flex", alignItems: "center", gap: 11, borderRadius: "var(--r-md)", border: "1px solid color-mix(in oklab, var(--brand-primary) 28%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "12px 14px" }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: "color-mix(in oklab, var(--brand-primary) 14%, transparent)", display: "grid", placeItems: "center", fontSize: 14, flexShrink: 0 }}>✦</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--brand-primary)" }}>Recommended next move</div>
                <div style={{ fontSize: 12.5, color: "var(--text-primary)", marginTop: 3, lineHeight: 1.45 }}>A stock-back nudge with the weekend offer — his pattern says he decides fast once it's available.</div>
              </div>
            </div>
            <div style={{ marginTop: "auto", display: "flex", gap: 9, alignItems: "center", opacity: riSnap(p, 0.5) }}>
              <span style={{ flex: 1, fontSize: 11.5, color: "var(--text-muted)", lineHeight: 1.5 }}>SellThinker already knows why he's worth a nudge — and what to say next.</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: "9px 18px", background: "var(--brand-primary)", color: "var(--text-on-brand)", fontSize: 12.5, fontWeight: 600, flexShrink: 0 }}>Draft his opening →</span>
            </div>
          </div>
        </div>
      </DeviceFrame>
      <RiNarration step={4} show={riSnap(p, 0.02)} title="Open his alert." text="Click into John and the whole story is there — why he's recoverable, and exactly what he wanted." />
    </>
  );
}

/* ================================================================
   Scene 5 — The opening  (moderately technical)
   ================================================================ */
function RiSceneDraft({ p }) {
  const ctxP = riSnap(p, 0.04, 0.08);
  const typedP = riSt(p, 0.18, 0.50);
  const typed = riType(RI_MSG_SENT, typedP);
  const cursorMove = p > 0.66;
  const click = p > 0.78 && p < 0.88;
  const sentP = riSnap(p, 0.84, 0.06);
  const chips = ["Asked about: olive linen co-ord · L", "Back in stock Friday", "Price-aware · decides fast"];
  return (
    <>
      <RiChatShell url="app.sellthinker.com/inbox/john-g"
        chip={<span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, border: "1px solid oklch(0.84 0.10 22)", background: "oklch(0.96 0.06 22)", color: "oklch(0.46 0.18 22)" }}>⚡ Recovery window · 5h left</span>}
        cursor={<RiCursor x={cursorMove ? 452 : 320} y={cursorMove ? 392 : 300} click={click} />}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", opacity: ctxP, transform: `translateY(${(1 - ctxP) * 5}px)` }}>
          {chips.map(c => (
            <span key={c} style={{ display: "inline-flex", borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "3px 10px", fontSize: 11, color: "var(--text-secondary)" }}>{c}</span>
          ))}
        </div>
        <div style={{ marginTop: 10, opacity: riSnap(p, 0.08), display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>Earlier in this chat · 3 days ago</span>
            <span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
          </div>
          <div style={{ opacity: 0.72 }}>
            <RiBubble side="left" op={riSnap(p, 0.10)} time="Fri 7:41 PM">…do you have the olive linen co-ord in L?</RiBubble>
          </div>
          <div style={{ opacity: 0.72 }}>
            <RiBubble side="left" op={riSnap(p, 0.13)} time="Fri 7:52 PM">Let me think — will confirm by tonight!</RiBubble>
          </div>
          <div style={{ display: "flex", justifyContent: "center", opacity: riSnap(p, 0.15) }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "oklch(0.46 0.18 22)", border: "1px solid oklch(0.86 0.08 22)", background: "oklch(0.97 0.04 22)", borderRadius: 999, padding: "2px 10px" }}>then 3 days of silence</span>
          </div>
        </div>
        <div style={{ flex: 1, minHeight: 8 }} />
        <div style={{ opacity: riSnap(p, 0.12) }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-primary)", marginBottom: 6 }}>✦ Suggested opening — written for him</div>
          <div style={{ borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "10px 13px", fontSize: 12.5, lineHeight: 1.6, color: "var(--text-primary)", minHeight: 60 }}>
            {typed}
            {typedP > 0.01 && typedP < 0.99 && <span style={{ animation: "ri-blink 0.7s infinite" }}>▍</span>}
          </div>
          <div style={{ marginTop: 9, display: "flex", gap: 8, justifyContent: "flex-end", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Edit in your voice</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: "7px 16px", background: sentP > 0.3 ? "oklch(0.55 0.14 152)" : "var(--brand-primary)", color: "var(--text-on-brand)", fontSize: 12, fontWeight: 600, transition: "background 250ms" }}>{sentP > 0.3 ? "✓ Sent to WhatsApp" : "Send to WhatsApp"}</span>
          </div>
        </div>
      </RiChatShell>
      <RiNarration step={5} show={riSnap(p, 0.02)} title="A reason to reply." text="Not 'just checking in.' The opening is built from what he asked and what's back in stock — one tap to send." />
    </>
  );
}

/* ================================================================
   Scene 6 — Back from the cliff  (non-technical · short)
   ================================================================ */
function RiSceneSaved({ p }) {
  const sentB = riSnap(p, 0.04, 0.07);
  const typingB = p > 0.22 && p < 0.44;
  const replyB = riSnap(p, 0.44, 0.07);
  const flipP = riSnap(p, 0.58, 0.10);
  const tallyP = riSnap(p, 0.76, 0.08);
  return (
    <>
      <RiChatShell
        chip={
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, border: `1px solid ${flipP > 0.5 ? "oklch(0.80 0.10 152)" : "oklch(0.84 0.10 22)"}`, background: flipP > 0.5 ? "oklch(0.95 0.06 152)" : "oklch(0.96 0.06 22)", color: flipP > 0.5 ? "oklch(0.38 0.14 152)" : "oklch(0.46 0.18 22)", transition: "all 300ms" }}>
            {flipP > 0.5 ? "● Ready to close" : "● Recovery"}
          </span>
        }>
        <RiBubble side="right" op={sentB} time="Tue 9:14 AM">{RI_MSG_SENT}</RiBubble>
        {typingB && (
          <div style={{ display: "flex" }}>
            <div style={{ borderRadius: "14px 14px 14px 4px", background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", padding: "10px 14px", display: "flex", gap: 4 }}>
              {[0, 1, 2].map(i => <span key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--text-muted)", animation: `ri-dot 1s ${i * 0.18}s infinite` }} />)}
            </div>
          </div>
        )}
        <RiBubble side="left" op={replyB} time="Tue 9:21 AM">Perfect timing 🙌 yes please hold the L — sending payment in an hour!</RiBubble>
        <div style={{ flex: 1 }} />
        <div style={{ opacity: tallyP, transform: `translateY(${(1 - tallyP) * 8}px)`, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, borderRadius: 999, border: "1px solid oklch(0.80 0.10 152)", background: "oklch(0.95 0.06 152)", color: "oklch(0.36 0.14 152)", padding: "8px 18px", boxShadow: "0 6px 20px -6px oklch(0.55 0.14 152 / 0.35)" }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: "oklch(0.55 0.14 152)", color: "white", display: "grid", placeItems: "center", fontSize: 12 }}>✓</span>
            <span style={{ fontFamily: "var(--f-display)", fontSize: 13, fontWeight: 700 }}>Sale saved — 6 recovered this week</span>
          </div>
        </div>
      </RiChatShell>
      <RiNarration step={6} show={riSnap(p, 0.02)} title="Back from the cliff." text="He replies, the stage flips to Ready to Close, and the win lands in Monday's tally — automatically." />
    </>
  );
}

/* ================================================================
   Scene 7 — The Monday tally  (folded from Weekly Conversion Report)
   Verb: close the loop. The week's recovery ledger — outcomes,
   not events. John's save is a line item now.
   ================================================================ */
const RI_LEDGER = [
  { init: "JG", name: "John G.",   item: "Olive linen co-ord · L", val: "₹2,950", day: "Tue", saved: true, john: true },
  { init: "CL", name: "Coco L.",   item: "Stitched kurta · 8",     val: "₹1,800", day: "Wed", saved: true  },
  { init: "AW", name: "Arushi W.", item: "Blush slip dress",        val: "₹2,400", day: "Thu", saved: true  },
  { init: "NA", name: "Nida A.",   item: "Gold layered chain",      val: "—",       day: "Wed", saved: false },
];

function RiSceneTally({ p }) {
  const stats = [
    { n: "7", label: "Recovered", tone: "green" },
    { n: "2", label: "Leaked", tone: "hot" },
    { n: "₹16.4k", label: "Revenue saved", tone: "primary" },
  ];
  const diagP = riSnap(p, 0.66, 0.08);
  const typedDiag = riType(
    "Both leaks went quiet on Wednesday — your slowest reply day. Try a midday pass next week.",
    riSt(p, 0.70, 0.96)
  );
  return (
    <>
      <DeviceFrame label="Monday tally" url="app.sellthinker.com/recovery/week">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "11px 20px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>The Monday tally</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Week of May 26 – Jun 1 · recovery ledger</div>
            </div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid oklch(0.80 0.10 152)", background: "oklch(0.95 0.06 152)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, color: "oklch(0.36 0.14 152)" }}>Outcomes, not events</span>
          </div>
          <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden", flex: 1 }}>
            <div style={{ display: "flex", gap: 10 }}>
              {stats.map((s, i) => <RiStatTile key={s.label} {...s} op={riSnap(p, 0.04 + i * 0.07, 0.08)} />)}
            </div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", opacity: riSnap(p, 0.24) }}>This week's saves · and the two that got away</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {RI_LEDGER.map((l, i) => {
                const rp = riSnap(p, 0.28 + i * 0.08, 0.08);
                return (
                  <div key={l.name} style={{ opacity: rp, transform: `translateY(${(1 - rp) * 6}px)`, display: "grid", gridTemplateColumns: "22px 1fr auto auto", alignItems: "center", gap: 11, borderRadius: "var(--r-md)", border: `1px solid ${l.john ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: l.john ? "color-mix(in oklab, var(--brand-primary) 5%, transparent)" : "var(--bg-surface)", padding: "9px 13px" }}>
                    <span style={{ width: 22, height: 22, borderRadius: "50%", background: l.saved ? "oklch(0.95 0.06 152)" : "oklch(0.96 0.06 22)", color: l.saved ? "oklch(0.40 0.14 152)" : "oklch(0.46 0.18 22)", display: "grid", placeItems: "center", fontSize: 11 }}>{l.saved ? "✓" : "✕"}</span>
                    <div style={{ minWidth: 0 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600 }}>{l.name}</span>
                      <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: 8 }}>{l.saved ? `recovered ${l.day}` : `went quiet ${l.day}`} · {l.item}</span>
                    </div>
                    <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 600, color: l.saved ? "oklch(0.40 0.14 152)" : "var(--text-muted)" }}>{l.val}</span>
                    {l.john
                      ? <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--brand-primary)", fontWeight: 600 }}>paid in 1h</span>
                      : <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>{l.saved ? "closed" : "leaked"}</span>}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: "auto", opacity: diagP, transform: `translateY(${(1 - diagP) * 6}px)` }}>
              <div style={{ borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "9px 13px", fontSize: 12.5, lineHeight: 1.55, color: "var(--text-primary)" }}>
                ✦ {typedDiag}
                {p > 0.68 && p < 0.975 && <span style={{ animation: "ri-blink 0.7s infinite" }}>▍</span>}
              </div>
            </div>
          </div>
        </div>
      </DeviceFrame>
      <RiNarration step={7} show={riSnap(p, 0.02)} title="The loop closes." text="Recovered, leaked, and what each was worth. Next week's windows get sharper because of this one." />
    </>
  );
}

/* ---- Demo assembly ---- */
function RecoveryIntelDemo() {
  const scenes = [
    { id: "quiet", label: "Going quiet",         duration: 7000,  render: p => <RiSceneQuiet p={p} />,     callout: { title: "Silent isn't lost — yet",      body: "He asked, compared, and drifted. The clock is already running.",                    position: "tr", tone: "warm"    } },
    { id: "curve", label: "Your store's rhythm",  duration: 13000, render: p => <RiSceneCurve p={p} />,     callout: { title: "Learned from your chats",      body: "We measure when YOUR buyers go cold — day 3 for some stores, day 7 for others.",     position: "tr", tone: "primary" } },
    { id: "board", label: "The recovery board",   duration: 13000, render: p => <RiSceneDashboard p={p} />, callout: { title: "Every fading lead, ranked",    body: "Who's slipping, how long you've got, and the one move that reopens each chat.",      position: "tr", tone: "hot"     } },
    { id: "alert", label: "Open John's alert",    duration: 11000, render: p => <RiSceneAlert p={p} />,     callout: { title: "The whole story, one click",   body: "Why he's recoverable, when his window closes, and exactly what he wanted.",          position: "tr", tone: "primary" } },
    { id: "draft", label: "The opening",          duration: 11000, render: p => <RiSceneDraft p={p} />,     callout: { title: "Drafted for him specifically", body: "Built from what he asked and what's back in stock — not a template.",                position: "tl", tone: "green"   } },
    { id: "saved", label: "Back from the cliff",  duration: 8000,  render: p => <RiSceneSaved p={p} />,     callout: { title: "The sale, back on",            body: "He replies, the stage flips, and the recovery lands in Monday's tally.",              position: "tr", tone: "green"   } },
    { id: "tally", label: "The Monday tally",      duration: 11000, render: p => <RiSceneTally p={p} />,     callout: { title: "The loop closes every Monday", body: "Recovered vs leaked, what each was worth, and one diagnosis to act on. Outcomes, not events.", position: "tr", tone: "primary" } },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`
        @keyframes ri-blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes ri-ring  { from{transform:scale(0.3);opacity:0.7} to{transform:scale(2.5);opacity:0} }
        @keyframes ri-dot   { 0%,100%{opacity:0.3;transform:translateY(0)} 50%{opacity:1;transform:translateY(-3px)} }
      `}</style>
    </>
  );
}

Object.assign(window, { RecoveryIntelDemo });
