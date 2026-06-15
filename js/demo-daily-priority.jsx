/* global React, SceneRunner, IgIcon, WaIcon */
/* DailyPriorityListDemo — shows the "87 unread → morning brief → work the list" arc */

const DP_ROWS = [
  { id:"1", name:"Reema K.", init:"RK", snippet:"ready to pay, needs UPI",          why:"said 'sending payment'",    tone:"hot",  wait:"41m"    },
  { id:"2", name:"Anita S.", init:"AS", snippet:"asking about the linen co-ord",    why:"third visit this week",     tone:"hot",  wait:"1h 12m" },
  { id:"3", name:"Priya M.", init:"PM", snippet:"wants size 8 in the slip dress",   why:"open question · 2h waiting",tone:"warm", wait:"2h 10m" },
  { id:"4", name:"Kira J.",  init:"KJ", snippet:"loved the new drop, asked price",  why:"high-intent browsing",      tone:"warm"    },
  { id:"5", name:"Sana R.",  init:"SR", snippet:"checking shipping to Pune",        why:"near checkout",             tone:"warm"    },
  { id:"6", name:"Maya T.",  init:"MT", snippet:"saved 4 looks last night",         why:"warming up",                tone:"cool"    },
  { id:"7", name:"Diya P.",  init:"DP", snippet:"went quiet after price",           why:"stalled · nudge today",     tone:"cooling" },
  { id:"8", name:"Ishita L.",init:"IL", snippet:"asked size, no reply in 3 days",   why:"cooling off fast",          tone:"cooling" },
];

const DP_DOT = { hot:"oklch(0.58 0.20 22)", warm:"oklch(0.65 0.16 60)", cool:"oklch(0.60 0.12 240)", cooling:"oklch(0.60 0.10 42)" };

function dpSt(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
function dpSmooth(t) { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); }

/* ---- Shared priority list shell ---- */
function DpShell({ visibleRows, highlightId, progressBar = 0, children }) {
  return (
    <div style={{ position: "relative", height: 490, width: "100%", overflow: "hidden", borderRadius: "var(--r-xl)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", boxShadow: "var(--shadow-sm)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 60%, transparent)", padding: "7px 12px" }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(0.7 0.15 25)" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(0.75 0.15 80)" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(0.7 0.15 152)" }} />
        <span style={{ marginLeft: 10, fontSize: 11, color: "var(--text-muted)" }}>sellthinker.app / priority</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "148px 1fr", height: "calc(100% - 30px)" }}>
        <aside style={{ borderRight: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: 10, display: "flex", flexDirection: "column", gap: 2 }}>
          {[{i:"📥",t:"Inbox",a:false},{i:"⚡",t:"Priority",a:true},{i:"↩",t:"Recovery",a:false},{i:"📊",t:"Reports",a:false}].map(n => (
            <div key={n.t} style={{ display: "flex", alignItems: "center", gap: 7, borderRadius: "var(--r-sm)", padding: "6px 9px", fontSize: 12, background: n.a ? "color-mix(in oklab, var(--brand-primary) 10%, transparent)" : "transparent", color: n.a ? "var(--brand-primary)" : "var(--text-muted)", fontWeight: n.a ? 500 : 400, boxShadow: n.a ? "0 0 0 1px color-mix(in oklab, var(--brand-primary) 30%, transparent)" : "none" }}>
              {n.i}<span>{n.t}</span>
            </div>
          ))}
        </aside>
        <div style={{ display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", padding: "9px 16px" }}>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Good morning, Aanya</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Tuesday · the chats worth opening first</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Cleared</div>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 13, fontWeight: 600 }}>{Math.round(progressBar * 100)}%</div>
            </div>
          </div>
          <div style={{ height: 3, background: "var(--bg-muted)" }}>
            <div style={{ height: "100%", width: `${progressBar * 100}%`, background: "var(--brand-primary)", transition: "width 400ms ease" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, margin: "8px 14px 0", borderRadius: "var(--r-md)", border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.97 0.03 275)", padding: "7px 11px", fontSize: 12, color: "oklch(0.36 0.16 275)" }}>
            <span style={{ flexShrink: 0 }}>✦</span><span>Here's what's worth opening first today.</span>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "5px 14px", fontSize: 10.5, color: "var(--text-muted)" }}>
            {[["hot","oklch(0.58 0.20 22)"],["warm","oklch(0.65 0.16 60)"],["cool","oklch(0.60 0.12 240)"],["cooling","oklch(0.60 0.10 42)"]].map(([l,c]) => (
              <span key={l} style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: c }} />{l}</span>
            ))}
          </div>
          <div style={{ flex: 1, overflow: "hidden", padding: "2px 6px" }}>
            {visibleRows.map((r, i) => (
              <div key={r.id} style={{ display: "grid", gridTemplateColumns: "26px 18px 1fr auto", alignItems: "center", gap: 9, margin: "0 6px 5px", borderRadius: "var(--r-md)", border: `1px solid ${highlightId === r.id ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: highlightId === r.id ? "color-mix(in oklab, var(--brand-primary) 5%, transparent)" : "var(--bg-surface)", padding: "6px 11px", transition: "all 250ms ease" }}>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-muted)" }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: DP_DOT[r.tone] || "var(--text-muted)" }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, fontWeight: 600 }}>
                    <span style={{ width: 19, height: 19, borderRadius: "50%", background: "var(--bg-surface-2)", display: "grid", placeItems: "center", fontSize: 9, fontWeight: 700, flexShrink: 0 }}>{r.init}</span>
                    {r.name}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>"{r.snippet}"</div>
                </div>
                {r.wait
                  ? <span style={{ borderRadius: 999, border: `1px solid ${r.tone === "hot" ? "oklch(0.84 0.09 60)" : "var(--border-subtle)"}`, background: r.tone === "hot" ? "oklch(0.97 0.04 60)" : "var(--bg-surface-2)", padding: "2px 8px", fontFamily: "var(--f-mono)", fontSize: 9.5, color: r.tone === "hot" ? "oklch(0.46 0.15 60)" : "var(--text-muted)", whiteSpace: "nowrap" }}>◷ {r.wait}</span>
                  : <span />}
              </div>
            ))}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ---- Cursor ---- */
function DpCursor({ x, y, click = false }) {
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, zIndex: 35, pointerEvents: "none", transition: "left 420ms cubic-bezier(0.34,1.2,0.64,1), top 420ms cubic-bezier(0.34,1.2,0.64,1)" }}>
      <div style={{ position: "relative" }}>
        <svg width="20" height="20" viewBox="0 0 22 22"><path d="M3 2 L3 17 L7 13 L10 20 L13 19 L10 12 L16 12 Z" fill="white" stroke="black" strokeWidth="1.2" strokeLinejoin="round" /></svg>
        {click && <span style={{ position: "absolute", left: -4, top: -4, width: 28, height: 28, borderRadius: "50%", border: "2px solid var(--brand-primary)", animation: "dp-ring 0.5s ease-out forwards" }} />}
      </div>
    </div>
  );
}

/* ---- Scene 1: The flood ---- */
const DP_NOTIFS = [
  { who: "Anita",  msg: "is this back in stock?",    tone:"warm" },
  { who: "Reema",  msg: "sending UPI now ✓",         tone:"hot"  },
  { who: "Story",  msg: "🔥🔥🔥 on your reel",        tone:"cool" },
  { who: "Priya",  msg: "shipping to Pune?",         tone:"warm" },
  { who: "Cart",   msg: "₹1,840 abandoned",          tone:"hot"  },
  { who: "Kira",   msg: "size 8 still available?",   tone:"warm" },
  { who: "Maya",   msg: "saved 4 looks last night",  tone:"cool" },
];
const DP_NTONE = {
  hot:  { bg:"oklch(0.96 0.06 22)",  bd:"oklch(0.82 0.12 22)",  col:"oklch(0.46 0.18 22)"  },
  warm: { bg:"oklch(0.95 0.05 60)",  bd:"oklch(0.80 0.10 60)",  col:"oklch(0.42 0.16 60)"  },
  cool: { bg:"oklch(0.95 0.04 240)", bd:"oklch(0.80 0.08 240)", col:"oklch(0.40 0.14 240)" },
};
const DP_KINDS = ["💬","📸","💳","🔔","⚡","💸","❤️","🛍","📦","✉️","🔔","💬"];
/* Shared canvas — identical in flood + unify so the scene swap is invisible */
const DP_CANVAS_BG = "radial-gradient(42% 46% at 12% 74%, oklch(0.86 0.08 28 / 0.20), transparent 62%), radial-gradient(55% 65% at 86% 24%, oklch(0.92 0.05 275 / 0.24), transparent 60%), radial-gradient(circle at 1px 1px, oklch(0.24 0.04 270 / 0.07) 1px, transparent 0), oklch(0.965 0.012 82)";
const DP_CANVAS_SIZE = "auto, auto, 24px 24px, auto";
/* Continuous, evenly-staggered stream (no discrete waves) that converges into the lower-left corner */
const DP_BURST = Array.from({ length: 48 }, (_, id) => {
  const seed = (id * 9301 + 49297) % 233280;
  const r1 = seed / 233280, r2 = ((seed >> 3) % 1000) / 1000, r3 = ((seed >> 5) % 1000) / 1000, r4 = ((seed >> 7) % 1000) / 1000;
  const side = id % 3;
  let sx = 50, sy = 50;
  if (side === 0) { sx = 48 + r1 * 50; sy = -4 + r2 * 22; }      // top edge
  else if (side === 1) { sx = 86 + r1 * 14; sy = 6 + r2 * 76; }  // right edge
  else { sx = 52 + r1 * 46; sy = 74 + r2 * 24; }                 // bottom edge
  const spawn = (id / 48) * 0.66 + r3 * 0.045;                   // smooth even cascade
  return { id, kind: DP_KINDS[id % DP_KINDS.length], sx, sy, spawn, life: 0.34 + r4 * 0.16, rot: -38 + r1 * 76, scale: 0.72 + r3 * 0.5, drift: -7 + r4 * 14 };
});

function DpSceneFlood({ progress }) {
  const count = Math.floor(4 + dpSmooth(Math.min(1, progress / 0.7)) * 80);
  const ox = 14, oy = 78;
  const chaosOut = dpSmooth(dpSt(progress, 0.84, 0.99));   // everything drains away
  const stampP = dpSmooth(dpSt(progress, 0.60, 0.74));     // "+47 more" eases in
  const settleP = dpSmooth(dpSt(progress, 0.86, 1));       // hand-off pill fades in
  return (
    <div style={{ position: "relative", height: 490, width: "100%", overflow: "hidden", borderRadius: "var(--r-xl)", border: "1px solid var(--border-subtle)", background: DP_CANVAS_BG, backgroundSize: DP_CANVAS_SIZE }}>
      {/* Poster */}
      <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: "38%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 0, opacity: 1 - chaosOut }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.2em", color: "oklch(0.34 0.035 270 / 0.5)", marginBottom: 14 }}>Issue 02 · A field guide</div>
        <h2 style={{ fontFamily: "var(--f-display)", fontSize: 50, fontWeight: 800, lineHeight: 0.91, letterSpacing: "-0.025em", textTransform: "uppercase", margin: 0, color: "oklch(0.22 0.035 270)" }}>
          THE<br />MORNING<br />YOU CAN'T<br />
          <span style={{ color: "oklch(0.68 0.16 82)" }}>WIN.</span>
        </h2>
        <div style={{ marginTop: 14, fontStyle: "italic", fontSize: 12, color: "oklch(0.34 0.035 270 / 0.6)" }}>— every founder, every morning.</div>
      </div>
      {/* Founder SVG */}
      <div style={{ position: "absolute", left: "1%", bottom: 0, width: 130, height: 165, pointerEvents: "none", opacity: 1 - chaosOut }}>
        <svg viewBox="0 0 200 240" style={{ width: "100%", height: "100%" }}>
          <rect x="20" y="195" width="160" height="6" rx="2" fill="oklch(0.35 0.05 270)" />
          <rect x="55" y="160" width="90" height="40" rx="4" fill="oklch(0.25 0.04 270)" />
          <rect x="60" y="165" width="80" height="30" rx="2" fill="oklch(0.85 0.05 240)" />
          <circle cx="100" cy="180" r="3" fill="var(--brand-primary)" />
          <path d="M70 160 Q70 120 100 118 Q130 120 130 160 Z" fill="oklch(0.55 0.16 240)" />
          <circle cx="100" cy="95" r="28" fill="oklch(0.78 0.08 60)" />
          <path d="M75 88 Q80 65 100 62 Q125 62 128 88 Q120 78 100 78 Q82 80 75 88 Z" fill="oklch(0.22 0.04 50)" />
          <path d="M88 95 L94 99 M88 99 L94 95" stroke="oklch(0.22 0.04 50)" strokeWidth="2" strokeLinecap="round" />
          <path d="M106 95 L112 99 M106 99 L112 95" stroke="oklch(0.22 0.04 50)" strokeWidth="2" strokeLinecap="round" />
          <path d="M92 110 Q100 105 108 110" stroke="oklch(0.22 0.04 50)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M75 150 Q55 130 50 100" stroke="oklch(0.78 0.08 60)" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M125 150 Q145 130 150 100" stroke="oklch(0.78 0.08 60)" strokeWidth="10" strokeLinecap="round" fill="none" />
        </svg>
      </div>
      {/* Flying tokens — continuous stream, smooth in/out, absorbed into the corner */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 1 - chaosOut }}>
        {DP_BURST.map(tok => {
          const local = (progress - tok.spawn) / tok.life;
          if (local <= 0 || local >= 1) return null;
          const e = local * local * (3 - 2 * local);
          const x = tok.sx + (ox - tok.sx) * e + tok.drift * Math.sin(e * Math.PI);
          const y = tok.sy + (oy - tok.sy) * e - Math.sin(e * Math.PI) * 7;
          const opa = local < 0.18 ? local / 0.18 : local > 0.78 ? Math.max(0, (1 - local) / 0.22) : 1;
          const sc = tok.scale * (0.55 + 0.45 * Math.sin(Math.min(1, local) * Math.PI));
          return (
            <div key={tok.id} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-50%) scale(${sc}) rotate(${tok.rot * e}deg)`, opacity: opa, fontSize: 20 }}>{tok.kind}</div>
          );
        })}
      </div>
      {/* Notification stack */}
      <div style={{ position: "absolute", right: 10, top: 8, width: 195, display: "flex", flexDirection: "column", gap: 5, zIndex: 10, pointerEvents: "none", opacity: 1 - chaosOut, transform: `translate(${chaosOut * -46}px, ${chaosOut * 34}px)` }}>
        {DP_NOTIFS.map((n, i) => {
          const appear = 0.04 + i * 0.10;
          const local = (progress - appear) / 0.08;
          if (local <= 0) return null;
          const opa = Math.min(1, local) * (progress - appear > 0.66 ? Math.max(0.35, 1 - (progress - appear - 0.66) * 1.1) : 1);
          const st = DP_NTONE[n.tone] || DP_NTONE.warm;
          return (
            <div key={i} style={{ borderRadius: "var(--r-sm)", border: `1px solid ${st.bd}`, background: st.bg, color: st.col, padding: "6px 10px", fontSize: 11.5, opacity: opa, transform: `translateX(${(1 - Math.min(1, local)) * 24}px)`, transition: "transform 180ms ease-out", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ fontWeight: 600, fontSize: 11.5 }}>{n.who}</div>
              <div style={{ opacity: 0.82 }}>{n.msg}</div>
            </div>
          );
        })}
      </div>
      {/* Counter */}
      <div style={{ position: "absolute", bottom: 14, right: 14, textAlign: "right", zIndex: 20, opacity: 1 - chaosOut, transform: `scale(${1 - chaosOut * 0.22})`, transformOrigin: "bottom right" }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.25em", color: "rgba(47,52,70,0.6)" }}>live · morning</div>
        <div style={{ fontFamily: "var(--f-display)", fontSize: 50, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.025em", color: "#202536" }}>
          {String(count).slice(0, -1)}<span style={{ color: "#F2B91F" }}>{String(count).slice(-1)}</span>
        </div>
        <div style={{ fontSize: 11, fontStyle: "italic", color: "rgba(47,52,70,0.65)" }}>unread, and counting…</div>
      </div>
      {/* "+47 more" — eases in and holds, then drains with the rest */}
      {stampP > 0.01 && (
        <div style={{ position: "absolute", left: "60%", top: "44%", transform: `translate(-50%,-50%) scale(${0.82 + stampP * 0.18}) rotate(-3deg)`, opacity: stampP * (1 - chaosOut), zIndex: 30, pointerEvents: "none" }}>
          <div style={{ borderRadius: "var(--r-lg)", border: "4px solid white", background: "oklch(0.58 0.20 22)", padding: "7px 16px", fontFamily: "var(--f-display)", fontSize: 22, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.02em", color: "white", boxShadow: "0 8px 32px -4px oklch(0 0 0 / 0.4)" }}>+47 more</div>
        </div>
      )}
      {/* Hand-off pill — identical to the one unify opens on */}
      {settleP > 0.01 && (
        <div style={{ position: "absolute", left: "10%", bottom: "22%", opacity: settleP, pointerEvents: "none", zIndex: 6 }}>
          <div style={{ borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "7px 13px", fontFamily: "var(--f-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.18em", boxShadow: "var(--shadow-sm)" }}>87 unread → sorting</div>
        </div>
      )}
    </div>
  );
}

/* ---- Scene 2: two inboxes merge into one ranked list ----
   Beat A: Instagram + WhatsApp source pop-ups appear (the "two apps")
   Beat B: chats stream out of both, converging into the lower-left corner
   Beat C: the unified SellThinker frame unfolds from that corner
   Beat D: it ranks into a morning brief                                   */
const DP_CHAN = id => (Number(id) % 2 === 1 ? "wa" : "ig");        // odd→WhatsApp, even→Instagram
function DpChanBadge({ ch, size = 13 }) {
  return ch === "ig"
    ? (typeof IgIcon === "function" ? <IgIcon size={size} /> : <span style={{ width: size, height: size, borderRadius: 4, background: "linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)", display: "inline-block" }} />)
    : (typeof WaIcon === "function" ? <WaIcon size={size} /> : <span style={{ width: size, height: size, borderRadius: "50%", background: "#25D366", display: "inline-block" }} />);
}
/* easeOutBack — snappy arrival with a little overshoot/bounce */
function dpBack(t) { const x = Math.max(0, Math.min(1, t)); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }

/* Source feeds — IG enters from the LEFT edge, WhatsApp from the RIGHT edge.
   ex/ey = card centre (% of the demo box). Chats pool at DP_POOL, inside the list. */
const DP_POOL = { x: 56, y: 53 };
const DP_SRC = {
  ig: { label: "Instagram", handle: "DMs · story replies", ex: 13, ey: 36, msgs: [
    { who: "Anita", t: "is this back in stock?" },
    { who: "Story", t: "🔥 on your reel" },
    { who: "Kira",  t: "size 8 still available?" },
  ] },
  wa: { label: "WhatsApp", handle: "Business chats", ex: 87, ey: 36, msgs: [
    { who: "Reema", t: "sending UPI now ✓" },
    { who: "Priya", t: "shipping to Pune?" },
    { who: "Maya",  t: "saved 4 looks last night" },
  ] },
};
/* Chips streaming from each edge into the pool — IG left, WhatsApp right */
const DP_STREAM = Array.from({ length: 12 }, (_, i) => {
  const ch = i % 2 ? "wa" : "ig";
  const tone = ["hot", "hot", "warm", "warm", "warm", "cool", "cool", "cooling", "warm", "cool", "hot", "warm"][i];
  return { ch, tone, s: 0.26 + i * 0.021, jx: ((i * 37) % 9) - 4, jy: ((i * 53) % 16) - 8 };
});

function DpSourceCard({ src, ch, x, y, scale, op }) {
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-50%) scale(${scale})`, width: 176, opacity: op, zIndex: 14, pointerEvents: "none", transformOrigin: "center" }}>
      <div style={{ borderRadius: "var(--r-lg)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", boxShadow: "var(--shadow-md)", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 11px", borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 45%, transparent)" }}>
          <DpChanBadge ch={ch} size={18} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, fontFamily: "var(--f-display)", letterSpacing: "-0.01em" }}>{src.label}</div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 8.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{src.handle}</div>
          </div>
        </div>
        <div style={{ padding: "7px 9px", display: "flex", flexDirection: "column", gap: 5 }}>
          {src.msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "baseline", fontSize: 11, lineHeight: 1.35 }}>
              <span style={{ fontWeight: 600, flexShrink: 0 }}>{m.who}</span>
              <span style={{ color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DpInfoBubble({ x, y, op, children, arrow = "down" }) {
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-50%) translateY(${(1 - op) * 6}px)`, opacity: op, zIndex: 16, pointerEvents: "none" }}>
      <div style={{ position: "relative", maxWidth: 230, borderRadius: 12, border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.98 0.02 275)", color: "oklch(0.34 0.16 275)", padding: "8px 13px", fontSize: 12, fontWeight: 500, lineHeight: 1.4, boxShadow: "0 6px 18px -4px oklch(0 0 0 / 0.16)", textAlign: "center" }}>{children}</div>
    </div>
  );
}

function DpSceneUnify({ progress }) {
  const p = progress;
  const pillOut    = dpSmooth(dpSt(p, 0.0, 0.045));                 // hand-off pill leaves immediately
  const frameOp    = dpSmooth(dpSt(p, 0.02, 0.10));
  const frameScale = dpBack(dpSt(p, 0.02, 0.13));                   // SNAPPY pop-in (~1.6s) with bounce
  const chromeProg = dpSmooth(dpSt(p, 0.05, 0.14));                 // sidebar + chrome settle fast
  const listenIn   = dpSmooth(dpSt(p, 0.13, 0.21));
  const listenOut  = dpSmooth(dpSt(p, 0.52, 0.60));
  const igIn       = dpSmooth(dpSt(p, 0.12, 0.21));
  const waIn       = dpSmooth(dpSt(p, 0.15, 0.24));
  const cardsDock  = dpSmooth(dpSt(p, 0.58, 0.72));                 // cards shrink + fly to header
  const cardsGone  = dpSmooth(dpSt(p, 0.64, 0.74));
  const badgesIn   = dpSmooth(dpSt(p, 0.66, 0.78));                 // docked channel badges appear
  const briefGlow  = dpSmooth(dpSt(p, 0.74, 0.84));
  const bubble1    = dpSmooth(dpSt(p, 0.30, 0.40)) * (1 - dpSmooth(dpSt(p, 0.50, 0.56)));
  const bubble2    = dpSmooth(dpSt(p, 0.80, 0.90)) * (1 - dpSmooth(dpSt(p, 0.965, 1.0)));
  const caption    = p > 0.86;
  // card positions: dock toward the header channel cluster
  const igX = DP_SRC.ig.ex + (62 - DP_SRC.ig.ex) * cardsDock, igY = DP_SRC.ig.ey + (16 - DP_SRC.ig.ey) * cardsDock;
  const waX = DP_SRC.wa.ex + (66 - DP_SRC.wa.ex) * cardsDock, waY = DP_SRC.wa.ey + (16 - DP_SRC.wa.ey) * cardsDock;
  const igCardOp = igIn * (1 - cardsGone), waCardOp = waIn * (1 - cardsGone);
  return (
    <div style={{ position: "relative", height: 490, borderRadius: "var(--r-xl)", overflow: "hidden", border: "1px solid var(--border-subtle)", background: DP_CANVAS_BG, backgroundSize: DP_CANVAS_SIZE }}>
      {/* hand-off pill — fades immediately so it never lingers */}
      {pillOut < 1 && (
        <div style={{ position: "absolute", left: "10%", bottom: "22%", opacity: 1 - pillOut, pointerEvents: "none", zIndex: 5 }}>
          <div style={{ borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "7px 13px", fontFamily: "var(--f-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.18em", boxShadow: "var(--shadow-sm)" }}>87 unread → sorting</div>
        </div>
      )}

      {/* ① the unified app pops in FIRST — the destination */}
      <div style={{ position: "absolute", left: "10%", right: "10%", top: "7%", bottom: "7%", borderRadius: "var(--r-xl)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", overflow: "hidden", opacity: frameOp, transform: `scale(${0.74 + frameScale * 0.26})`, transformOrigin: "50% 58%", boxShadow: "0 26px 70px -12px rgba(0,0,0,0.34)", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 60%, transparent)", padding: "7px 12px" }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "oklch(0.7 0.15 25)" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "oklch(0.75 0.15 80)" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "oklch(0.7 0.15 152)" }} />
          <span style={{ marginLeft: 10, fontSize: 10.5, color: "var(--text-muted)" }}>sellthinker.app / priority</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "145px 1fr", height: "calc(100% - 30px)" }}>
          <aside style={{ borderRight: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: 10, display: "flex", flexDirection: "column", gap: 2, transform: `translateX(${(1-chromeProg)*-100}%)`, transition: "none" }}>
            {["Inbox","Priority","Recovery","Reports"].map((n) => {
              const lit = n === "Priority";
              return <div key={n} style={{ display: "flex", alignItems: "center", gap: 7, borderRadius: "var(--r-sm)", padding: "6px 9px", fontSize: 12, background: lit ? "color-mix(in oklab, var(--brand-primary) 10%, transparent)" : "transparent", color: lit ? "var(--brand-primary)" : "var(--text-muted)", fontWeight: lit ? 500 : 400 }}>{n}</div>;
            })}
          </aside>
          <div style={{ overflow: "hidden", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", padding: "9px 16px" }}>
              <div><div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Good morning, Aanya</div><div style={{ fontSize: 11, color: "var(--text-muted)" }}>Tuesday · the chats worth opening first</div></div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {/* docked channel badges (cards land here) */}
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface-2)", padding: "3px 9px 3px 6px", opacity: badgesIn, transform: `scale(${0.6 + badgesIn * 0.4})` }}>
                  <DpChanBadge ch="ig" size={14} /><DpChanBadge ch="wa" size={14} />
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>2 channels</span>
                </span>
                <div style={{ borderRadius: 999, border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.97 0.03 275)", padding: "2px 9px", fontSize: 10.5, fontWeight: 600, color: "oklch(0.36 0.16 275)", opacity: briefGlow }}>8 priorities</div>
              </div>
            </div>
            <div style={{ height: 3, background: "var(--bg-muted)" }}><div style={{ height: "100%", width: `${briefGlow * 12}%`, background: "var(--brand-primary)" }} /></div>
            <div style={{ opacity: briefGlow, transform: `translateY(${(1-briefGlow)*5}px)`, display: "flex", alignItems: "center", gap: 5, margin: "7px 12px", borderRadius: "var(--r-md)", border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.97 0.03 275)", padding: "6px 10px", fontSize: 11.5, color: "oklch(0.36 0.16 275)" }}>✦ Here's what's worth opening first today.</div>

            {/* listening placeholder — the pool target while chats stream in */}
            {listenIn * (1 - listenOut) > 0.01 && (
              <div style={{ position: "absolute", inset: "44px 0 0 0", display: "grid", placeItems: "center", opacity: listenIn * (1 - listenOut), pointerEvents: "none" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 9 }}>
                  <span style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--brand-primary)", animation: "dp-pool 1.1s ease-in-out infinite" }} />
                  <span style={{ fontSize: 11.5, color: "var(--text-muted)" }}>Pulling every chat into one view…</span>
                </div>
              </div>
            )}

            {/* ranked rows resolve together, already sorted */}
            <div style={{ padding: "2px 6px" }}>
              {DP_ROWS.slice(0, 5).map((r, i) => {
                const rp = dpBack(dpSt(p, 0.54 + i * 0.03, 0.66 + i * 0.03));
                const op = dpSmooth(dpSt(p, 0.54 + i * 0.03, 0.62 + i * 0.03));
                if (op < 0.01) return null;
                return <div key={i} style={{ display: "grid", gridTemplateColumns: "22px 16px 1fr", alignItems: "center", gap: 8, margin: "0 4px 5px", borderRadius: "var(--r-sm)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "6px 11px", opacity: op, transform: `translateY(${(1-rp)*12}px)`, transition: "none" }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: DP_DOT[r.tone] }} /><span style={{ display: "grid", placeItems: "center" }}><DpChanBadge ch={DP_CHAN(r.id)} size={14} /></span><div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 600, minWidth: 0 }}>{r.name}<span style={{ fontSize: 11, fontWeight: 400, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.snippet}</span></div></div>;
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ② the two apps at the edges (above the frame) */}
      {igCardOp > 0.01 && <DpSourceCard src={DP_SRC.ig} ch="ig" x={igX} y={igY} scale={1 - cardsDock * 0.72} op={igCardOp} />}
      {waCardOp > 0.01 && <DpSourceCard src={DP_SRC.wa} ch="wa" x={waX} y={waY} scale={1 - cardsDock * 0.72} op={waCardOp} />}

      {/* ③ chats streaming edge → pool, above the frame */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 15 }}>
        {DP_STREAM.map((m, i) => {
          const src = DP_SRC[m.ch];
          const life = 0.15;
          const local = (p - m.s) / life;
          if (local <= 0 || local >= 1) return null;
          const e = dpSmooth(local);
          const sx = src.ex + m.jx, sy = src.ey + 14 + m.jy;
          const x = sx + (DP_POOL.x - sx) * e;
          const y = sy + (DP_POOL.y - sy) * e - Math.sin(e * Math.PI) * 5;
          const opa = local < 0.16 ? local / 0.16 : local > 0.84 ? (1 - local) / 0.16 : 1;
          const sc = (0.7 + 0.35 * Math.sin(Math.min(1, local) * Math.PI)) * (1 + dpBack(Math.min(1, local * 1.4)) * 0.0);
          return (
            <div key={i} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-50%) scale(${sc})`, opacity: opa, display: "flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", boxShadow: "var(--shadow-sm)", padding: "3px 8px 3px 4px" }}>
              <DpChanBadge ch={m.ch} size={12} />
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: DP_DOT[m.tone] }} />
            </div>
          );
        })}
      </div>

      {/* info bubbles */}
      {bubble1 > 0.01 && <DpInfoBubble x={56} y={24} op={bubble1}><DpChanBadge ch="ig" size={12} /> Instagram &amp; <DpChanBadge ch="wa" size={12} /> WhatsApp — pouring into one live stream.</DpInfoBubble>}
      {bubble2 > 0.01 && <DpInfoBubble x={62} y={36} op={bubble2}>Every chat stays tagged by where it came from.</DpInfoBubble>}

      {caption && <div style={{ position: "absolute", inset: "auto 0 14px 0", textAlign: "center", zIndex: 20, pointerEvents: "none" }}><span style={{ borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "7px 18px", fontSize: 13, fontWeight: 500, boxShadow: "var(--shadow-md)" }}>Two inboxes become one ranked list.</span></div>}
    </div>
  );
}

/* ---- Scene 3: brief opens ---- */
function DpSceneBrief({ progress }) {
  const visible = progress < 0.18 ? DP_ROWS.slice(0, 4) : progress < 0.34 ? DP_ROWS.slice(0, 6) : DP_ROWS;
  const cX = 23 + (55 - 23) * dpSmooth(progress / 0.48);
  const cY = 38 + (62 - 38) * dpSmooth(progress / 0.48);
  return (
    <div style={{ position: "relative" }}>
      <DpShell visibleRows={visible} highlightId={progress > 0.58 ? "1" : undefined} progressBar={0} />
      <DpCursor x={cX} y={cY} click={progress > 0.48 && progress < 0.55} />
      {progress > 0.68 && (
        <div style={{ position: "absolute", right: 44, top: "40%", zIndex: 30, pointerEvents: "none" }}>
          <div style={{ maxWidth: 215, borderRadius: "var(--r-lg)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "9px 13px", fontSize: 12, lineHeight: 1.45, boxShadow: "var(--shadow-md)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 5 }}><span style={{ color: "var(--brand-primary)", flexShrink: 0 }}>✦</span><span>Top of the list. We'll show you why in a sec.</span></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- Scene 4: reasoning panel ---- */
function DpSceneReason({ progress }) {
  const panelIn = progress > 0.08 && progress < 0.88;
  const reasons = ["She's asked the same question twice this week.", "Last message mentioned paying today.", "Waiting 41 minutes — the longest of today's hot leads, and your hours just started.", "You usually close customers like her within an hour."];
  return (
    <div style={{ position: "relative" }}>
      <DpShell visibleRows={DP_ROWS} highlightId="1" progressBar={0} />
      {panelIn && (
        <div style={{ position: "absolute", right: 0, top: 30, bottom: 0, width: "56%", borderLeft: "1px solid var(--border-subtle)", background: "var(--bg-surface)", zIndex: 20, boxShadow: "-6px 0 20px -4px oklch(0 0 0 / 0.10)", transform: `translateX(${panelIn ? "0%" : "100%"})`, transition: "transform 350ms cubic-bezier(0.34,1.2,0.64,1)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", padding: "9px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ width: 26, height: 26, borderRadius: "50%", background: "oklch(0.96 0.06 22)", display: "grid", placeItems: "center", fontSize: 10.5, fontWeight: 700, color: "oklch(0.50 0.20 25)" }}>RK</span>
              <div><div style={{ fontSize: 12.5, fontWeight: 600 }}>Reema K.</div><div style={{ fontSize: 10.5, color: "var(--text-muted)" }}>Customer · returning visitor</div></div>
            </div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 999, border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.97 0.03 275)", padding: "3px 9px", fontSize: 10.5, fontWeight: 600, color: "oklch(0.36 0.16 275)" }}>✦ Why she's #1</span>
          </div>
          <div style={{ padding: "14px 14px", display: "flex", flexDirection: "column", gap: 7 }}>
            {reasons.map((r, i) => {
              const rp = dpSt(progress, 0.15 + i * 0.08, 0.30 + i * 0.08);
              return <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 7, borderRadius: "var(--r-sm)", border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: "7px 11px", fontSize: 12.5, opacity: rp, transform: `translateY(${(1-rp)*5}px)` }}><span style={{ width: 19, height: 19, borderRadius: "50%", background: "oklch(0.95 0.06 152)", color: "oklch(0.40 0.14 152)", display: "grid", placeItems: "center", fontSize: 10, flexShrink: 0 }}>✓</span>{r}</div>;
            })}
            <div style={{ opacity: dpSt(progress, 0.45, 0.63), borderRadius: "var(--r-md)", background: "oklch(0.97 0.03 275)", padding: 11, fontSize: 12.5, fontStyle: "italic", lineHeight: 1.55, color: "oklch(0.36 0.16 275)" }}>She's the closest to buying right now. Open this chat first and you'll likely have a sale before your coffee's done.</div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button style={{ borderRadius: 999, border: `1px solid ${progress > 0.75 ? "var(--brand-primary)" : "var(--border-subtle)"}`, background: progress > 0.75 ? "var(--brand-primary)" : "var(--bg-surface)", color: progress > 0.75 ? "var(--text-on-brand)" : "var(--text-muted)", padding: "5px 13px", fontSize: 11, fontWeight: 600, cursor: "pointer", transition: "all 250ms" }}>Got it</button>
            </div>
          </div>
        </div>
      )}
      <DpCursor x={progress < 0.1 ? 55 : progress > 0.85 ? 78 : 70} y={progress < 0.1 ? 62 : progress > 0.85 ? 82 : 50} click={(progress > 0.05 && progress < 0.1) || (progress > 0.83 && progress < 0.88)} />
    </div>
  );
}

/* ---- Scene 5: working the list ---- */
function DpSceneWorking({ progress }) {
  const cleared = progress < 0.25 ? 0 : progress < 0.55 ? 1 : progress < 0.85 ? 2 : 3;
  return (
    <div style={{ position: "relative" }}>
      <DpShell visibleRows={DP_ROWS.slice(cleared)} progressBar={cleared / 8} />
      <DpCursor x={50} y={44 + cleared * 8} click={progress > 0.2 && progress < 0.27} />
      {progress > 0.28 && progress < 0.5 && (
        <div style={{ position: "absolute", right: 14, top: 54, zIndex: 30, display: "flex", alignItems: "center", gap: 6, borderRadius: "var(--r-md)", border: "1px solid oklch(0.82 0.10 152)", background: "oklch(0.95 0.06 152)", padding: "7px 11px", fontSize: 12, fontWeight: 500, color: "oklch(0.40 0.14 152)", boxShadow: "var(--shadow-md)" }}>✓ Replied · 41m waiting cleared</div>
      )}
      {progress > 0.9 && (
        <div style={{ position: "absolute", inset: "auto 0 18px 0", textAlign: "center", zIndex: 30, pointerEvents: "none" }}>
          <span style={{ borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "8px 20px", fontSize: 13, fontWeight: 500, boxShadow: "var(--shadow-md)" }}>By chat 10, you've covered most of today's revenue.</span>
        </div>
      )}
    </div>
  );
}

function DailyPriorityListDemo() {
  const scenes = [
    { id:"flood",   label:"The flood",        duration:9000, render: p => <DpSceneFlood progress={p} /> },
    { id:"unify",   label:"It unifies",       duration:16000,  render: p => <DpSceneUnify progress={p} /> },
    { id:"brief",   label:"Morning brief",    duration:12000, render: p => <DpSceneBrief progress={p} /> },
    { id:"reason",  label:"Why this one",     duration:14000, render: p => <DpSceneReason progress={p} /> },
    { id:"working", label:"Working the list", duration:9000,  render: p => <DpSceneWorking progress={p} /> },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`@keyframes dp-ring{from{transform:scale(0.3);opacity:0.7}to{transform:scale(2.5);opacity:0}}@keyframes dp-pool{0%,100%{transform:scale(0.7);opacity:0.5}50%{transform:scale(1.1);opacity:1}}`}</style>
    </>
  );
}

Object.assign(window, { DailyPriorityListDemo });
