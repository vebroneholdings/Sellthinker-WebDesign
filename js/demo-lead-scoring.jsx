/* global React, SceneRunner, DeviceFrame */
/* LeadScoringDemo — person-level lead profile
   Arc: Arrive → Score → Conversations → Repeat patterns → Persona → Recommendations → Priority */

function lsSt(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
function lsEase(t) { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); }
function lsType(s, p) { return s.slice(0, Math.ceil(s.length * Math.max(0, Math.min(1, p)))); }

/* ---- data ---- */
const LS_DOT = { hot: "oklch(0.58 0.20 22)", warm: "oklch(0.65 0.16 60)" };

const LS_SIDEBAR_LEADS = [
  { init: "RK", name: "Reema K.",  score: 94, tone: "hot"              },
  { init: "AS", name: "Anita S.",  score: 88, tone: "hot"              },
  { init: "EB", name: "Emma B.",   score: 82, tone: "hot",  active: true },
  { init: "PM", name: "Priya M.",  score: 71, tone: "warm"             },
  { init: "KJ", name: "Kira J.",   score: 64, tone: "warm"             },
];

const LS_SIGNALS = [
  { label: "Purchase history",     value: "3 orders · ₹9,600 LTV",         w: 92 },
  { label: "Stage history",        value: "Reached Ready to Buy twice",     w: 84 },
  { label: "Catalogue engagement", value: "Viewed 7 items this month",      w: 76 },
  { label: "Response depth",       value: "3.2 messages avg. before close", w: 68 },
  { label: "Story engagement",     value: "4 story replies in 30 days",     w: 61 },
  { label: "Recency",              value: "Last message 2 days ago",        w: 54 },
];

const LS_CONVS = [
  { date: "Nov 2024", item: "Ivory linen dress",     stage: "Closed",       value: "₹3,200", msgs: 6, pts: "+18 pts", closed: true  },
  { date: "Jan 2025", item: "Cotton co-ord set",     stage: "Closed",       value: "₹2,800", msgs: 9, pts: "+14 pts", closed: true  },
  { date: "Mar 2025", item: "Embroidered kurta set", stage: "Action Needed",value: "—",      msgs: 4, pts: "Active",  closed: false },
];

const LS_TAGS = [
  "Occasion wear", "Festive buyer", "₹2.5k–4k basket",
  "Responds to scarcity", "Fast decider", "WhatsApp preferred",
];

const LS_RECS = [
  { name: "Embroidered Kurta Set", note: "Viewed 3× this month — hasn't asked yet, likely waiting for a nudge.",              tag: "High intent",    tagHue: 22 },
  { name: "May Festive Edit",      note: "Matches her seasonal pattern — bought during each of the last two festive windows.", tag: "Seasonal match", tagHue: 60 },
];

const LS_MSG = "Hi Emma! 🌸 The embroidered kurta set you were eyeing just restocked in your size — we're doing 48h early-access for returning buyers. Want me to hold one?";

const LS_PRIORITY = [
  { rank: 1, init: "RK", name: "Reema K.",  score: 94, tone: "hot",  note: "Ready to pay now"                          },
  { rank: 2, init: "AS", name: "Anita S.",  score: 88, tone: "hot",  note: "Third visit this week"                     },
  { rank: 3, init: "EB", name: "Emma B.",   score: 82, tone: "hot",  note: "5 days no outreach · upsell window open", active: true },
  { rank: 4, init: "PM", name: "Priya M.",  score: 71, tone: "warm", note: "Open question · 2h waiting"               },
  { rank: 5, init: "KJ", name: "Kira J.",   score: 64, tone: "warm", note: "High-intent browsing"                     },
];

/* ---- Sidebar ---- */
function LsSidebar() {
  return (
    <aside style={{
      borderRight: "1px solid var(--border-subtle)",
      background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)",
      padding: 10, display: "flex", flexDirection: "column", gap: 3, flexShrink: 0,
    }}>
      <div style={{ padding: "4px 8px 10px", fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>Leads</span>
        <span style={{ borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "1px 5px" }}>12</span>
      </div>
      {LS_SIDEBAR_LEADS.map(l => (
        <div key={l.init} style={{
          display: "flex", alignItems: "center", gap: 6, borderRadius: "var(--r-sm)", padding: "5px 7px",
          border: `1px solid ${l.active ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "transparent"}`,
          background: l.active ? "color-mix(in oklab, var(--brand-primary) 8%, transparent)" : "transparent",
          transition: "all 200ms",
        }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: l.active ? "color-mix(in oklab, var(--brand-primary) 22%, transparent)" : "var(--bg-surface-2)", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 9, fontWeight: 700, flexShrink: 0, color: l.active ? "var(--brand-primary)" : "var(--text-muted)" }}>{l.init}</div>
          <span style={{ flex: 1, fontSize: 11, fontWeight: l.active ? 600 : 400, color: l.active ? "var(--text-primary)" : "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.name}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 3, flexShrink: 0 }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: l.active ? 600 : 400 }}>{l.score}</span>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: LS_DOT[l.tone] }} />
          </div>
        </div>
      ))}
    </aside>
  );
}

/* ---- Profile header (shared across scenes 1–5) ---- */
function LsProfileHeader({ opacity = 1 }) {
  return (
    <div style={{
      borderBottom: "1px solid var(--border-subtle)",
      background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)",
      padding: "11px 16px", flexShrink: 0,
      opacity, transform: `translateY(${(1 - opacity) * 6}px)`,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, oklch(0.80 0.10 280), oklch(0.68 0.14 300))", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 13, fontWeight: 700, color: "white", flexShrink: 0 }}>EB</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--f-display)", fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>Emma Bose</span>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-muted)" }}>@emma.b.style · WhatsApp</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 999, border: "1px solid oklch(0.82 0.08 290)", background: "oklch(0.97 0.04 290)", color: "oklch(0.38 0.14 290)", padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>✦ Seasonal Curator</span>
          </div>
          <div style={{ marginTop: 3, display: "flex", gap: 8, flexWrap: "wrap", fontSize: 11, color: "var(--text-muted)" }}>
            <span>3 orders</span><span style={{ opacity: 0.35 }}>·</span>
            <span>₹9,600 LTV</span><span style={{ opacity: 0.35 }}>·</span>
            <span>avg ₹3,200 basket</span><span style={{ opacity: 0.35 }}>·</span>
            <span>Active 2 days ago</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3, borderRadius: 999, border: "1px solid oklch(0.82 0.10 152)", background: "oklch(0.96 0.06 152)", color: "oklch(0.40 0.14 152)", padding: "2px 7px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600 }}>↑ +6 this week</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontFamily: "var(--f-display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color: "oklch(0.58 0.20 22)" }}>82</span>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Hot</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Tab bar ---- */
function LsTabBar({ active }) {
  return (
    <div style={{ display: "flex", borderBottom: "1px solid var(--border-subtle)", padding: "0 16px", background: "var(--bg-surface)", flexShrink: 0 }}>
      {["Score", "Conversations", "Patterns", "Persona", "Recommendations"].map(t => (
        <div key={t} style={{ padding: "7px 12px", fontSize: 12, fontWeight: t === active ? 600 : 400, color: t === active ? "var(--text-primary)" : "var(--text-muted)", borderBottom: `2px solid ${t === active ? "var(--brand-primary)" : "transparent"}`, marginBottom: -1, cursor: "default" }}>{t}</div>
      ))}
    </div>
  );
}

/* ---- Shell wrapper (profile frame used by scenes 1–5) ---- */
function LsShell({ headerOpacity = 1, activeTab, url = "app.sellthinker.com/leads/emma-bose", cursor, children }) {
  return (
    <DeviceFrame label="Lead profile — Emma Bose" url={url}>
      <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", height: 490, position: "relative", overflow: "hidden" }}>
        <LsSidebar />
        <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <LsProfileHeader opacity={headerOpacity} />
          {activeTab && <LsTabBar active={activeTab} />}
          <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>{children}</div>
        </div>
        {cursor}
      </div>
    </DeviceFrame>
  );
}

/* ---- Cursor ---- */
function LsCursor({ x, y, click }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 25, pointerEvents: "none", transform: `scale(${click ? 0.82 : 1})`, transition: "left 420ms cubic-bezier(0.34,1.2,0.64,1), top 420ms cubic-bezier(0.34,1.2,0.64,1), transform 100ms" }}>
      <svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 2 L20 12 L12 13 L9 21 Z" fill="white" stroke="oklch(0.20 0.03 270)" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      {click && <span style={{ position: "absolute", left: -7, top: -7, width: 32, height: 32, borderRadius: "50%", border: "2px solid var(--brand-primary)", animation: "ls-ring 0.5s ease-out forwards" }} />}
    </div>
  );
}

/* ================================================================
   Scene 1 — Arrive
   Verb: land. Cursor travels the sidebar, clicks Emma, profile loads.
   ================================================================ */
function LsSceneArrive({ p }) {
  const cursorTrav = lsEase(lsSt(p, 0.06, 0.52));
  const headerOp   = lsEase(lsSt(p, 0.60, 0.82));
  const contentP   = lsEase(lsSt(p, 0.68, 0.94));
  const typedText  = lsType(
    "Purchases 3–4× a year, always around launches or festive seasons. Rarely negotiates price — asks about availability and fit, then decides fast.",
    lsSt(p, 0.70, 0.97)
  );
  // cursor: Reema row (y≈54) → Emma row (y≈126)
  const cy = 54 + cursorTrav * 72;

  return (
    <LsShell headerOpacity={headerOp} activeTab={null}
      cursor={<LsCursor x={72} y={cy} click={p > 0.53 && p < 0.63} />}>
      <div style={{ position: "absolute", inset: 0 }}>
        {/* placeholder — fades out on click */}
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, opacity: 1 - lsEase(lsSt(p, 0.50, 0.62)), pointerEvents: "none" }}>
          <div style={{ width: 40, height: 40, borderRadius: "var(--r-lg)", background: "var(--bg-surface-2)", display: "grid", placeItems: "center", fontSize: 18 }}>👤</div>
          <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>Select a lead to see their profile</p>
        </div>
        {/* summary content — fades in after click */}
        <div style={{ position: "absolute", inset: 0, padding: "16px 18px", opacity: contentP, transform: `translateY(${(1 - contentP) * 5}px)` }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 8 }}>✦ Buyer summary</div>
          <p style={{ fontSize: 13, lineHeight: 1.65, margin: "0 0 14px", color: "var(--text-primary)" }}>
            {typedText}
            {contentP < 0.97 && <span style={{ animation: "ls-blink 0.7s infinite" }}>▍</span>}
          </p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {["3 past orders", "₹9,600 LTV", "Closes within 48h"].map((tag, i) => {
              const tp = lsEase(lsSt(p, 0.80 + i * 0.05, 0.93 + i * 0.04));
              return (
                <span key={tag} style={{ opacity: tp, transform: `translateY(${(1 - tp) * 4}px)`, display: "inline-flex", borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface-2)", padding: "3px 10px", fontSize: 11.5, color: "var(--text-secondary)" }}>{tag}</span>
              );
            })}
          </div>
        </div>
      </div>
    </LsShell>
  );
}

/* ================================================================
   Scene 2 — Score
   Verb: read. The composite score assembles signal by signal.
   ================================================================ */
function LsSceneScore({ p }) {
  const CIRC   = 2 * Math.PI * 26; // ≈163.4
  const ringP  = lsEase(lsSt(p, 0.04, 0.34));
  return (
    <LsShell activeTab="Score">
      <div style={{ padding: "14px 18px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
        {/* ring + label */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0 }}>
            <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="32" cy="32" r="26" fill="none" stroke="var(--bg-muted)" strokeWidth="5" />
              <circle cx="32" cy="32" r="26" fill="none" stroke="oklch(0.58 0.20 22)" strokeWidth="5"
                strokeDasharray={`${ringP * (82 / 100) * CIRC} ${CIRC}`} strokeLinecap="round" />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 17, fontWeight: 700, letterSpacing: "-0.02em", color: "oklch(0.58 0.20 22)" }}>
              {Math.round(ringP * 82)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>Composite lead score</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>Rebuilt on every conversation · Updated 2h ago</div>
          </div>
        </div>
        {/* signal bars — staggered */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 9, overflow: "hidden" }}>
          {LS_SIGNALS.map((sig, i) => {
            const sp  = lsEase(lsSt(p, 0.22 + i * 0.09, 0.44 + i * 0.09));
            const bp  = lsEase(lsSt(p, 0.32 + i * 0.09, 0.58 + i * 0.09));
            const col = sig.w >= 80 ? "oklch(0.58 0.20 22)" : sig.w >= 65 ? "oklch(0.65 0.16 60)" : "oklch(0.60 0.12 240)";
            return (
              <div key={sig.label} style={{ opacity: sp, transform: `translateY(${(1 - sp) * 5}px)` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 12, fontWeight: 500 }}>{sig.label}</span>
                  <span style={{ fontSize: 10.5, color: "var(--text-muted)", fontFamily: "var(--f-mono)" }}>{sig.value}</span>
                </div>
                <div style={{ height: 4, borderRadius: 2, background: "var(--bg-muted)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${bp * sig.w}%`, background: col, borderRadius: 2 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LsShell>
  );
}

/* ================================================================
   Scene 3 — Conversations
   Verb: trace. Three past conversations reveal, last one expands.
   ================================================================ */
function LsSceneConversations({ p }) {
  return (
    <LsShell activeTab="Conversations">
      <div style={{ padding: "12px 18px", overflow: "hidden" }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 10 }}>3 conversations · 2 closed</div>
        {LS_CONVS.map((conv, i) => {
          const cp      = lsEase(lsSt(p, i * 0.14, i * 0.14 + 0.34));
          const isLast  = i === 2;
          const expandP = isLast ? lsEase(lsSt(p, 0.64, 0.82)) : 0;
          return (
            <div key={i} style={{ position: "relative", opacity: cp, transform: `translateX(${(1 - cp) * -10}px)`, marginBottom: i < 2 ? 12 : 0 }}>
              {/* timeline connector */}
              {i < 2 && <div style={{ position: "absolute", left: 10, top: 36, width: 1, height: 16, background: "var(--border-subtle)" }} />}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, borderRadius: "var(--r-md)", border: `1px solid ${expandP > 0.05 ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: expandP > 0.05 ? "color-mix(in oklab, var(--brand-primary) 5%, transparent)" : "var(--bg-surface)", padding: "9px 12px", transition: "border-color 250ms, background 250ms" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: conv.closed ? "oklch(0.95 0.06 152)" : "var(--bg-surface-2)", color: conv.closed ? "oklch(0.40 0.14 152)" : "var(--text-muted)", display: "grid", placeItems: "center", fontSize: 10, flexShrink: 0, marginTop: 1 }}>{conv.closed ? "✓" : "●"}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 600 }}>{conv.item}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>{conv.date} · {conv.msgs} messages · {conv.stage}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2, flexShrink: 0, marginLeft: 8 }}>
                      <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 600, color: conv.closed ? "oklch(0.40 0.14 152)" : "oklch(0.42 0.16 60)" }}>{conv.value}</span>
                      <span style={{ fontSize: 10, fontWeight: 500, color: conv.closed ? "oklch(0.40 0.14 152)" : "var(--brand-primary)" }}>{conv.pts}</span>
                    </div>
                  </div>
                  {/* last card expansion */}
                  {isLast && expandP > 0.05 && (
                    <div style={{ marginTop: 8, borderTop: "1px solid var(--border-subtle)", paddingTop: 8, opacity: expandP }}>
                      <div style={{ fontSize: 11.5, color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: 7 }}>Viewed this item 3× this month. Her typical pre-purchase signal — she browses repeatedly before asking, then closes within 48h of the first question.</div>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 999, border: "1px solid color-mix(in oklab, var(--brand-primary) 30%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 7%, transparent)", padding: "2px 9px", fontSize: 11, color: "var(--brand-primary)", fontWeight: 500 }}>⚡ Good time to nudge</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </LsShell>
  );
}

/* ================================================================
   Scene 4 — Repeat patterns (folded from Repeat Buyer Intel)
   Verb: recognise. The same profile, read as a regular — rhythm,
   basket, tone. One data model, a deeper lens.
   ================================================================ */
const LS_PATTERNS = [
  { k: "Close velocity", v: "48h",            sub: "from first question" },
  { k: "Buying rhythm",  v: "Every 8–10 wks", sub: "launch + festive drops" },
  { k: "Avg basket",     v: "₹3,200",         sub: "never negotiates" },
  { k: "Prefers",        v: "WhatsApp",        sub: "casual tone · evening replies" },
];

function LsScenePatterns({ p }) {
  const badgeP = lsEase(lsSt(p, 0.04, 0.22));
  const rhythmP = lsEase(lsSt(p, 0.52, 0.78));
  const insightP = lsEase(lsSt(p, 0.74, 0.88));
  const typedInsight = lsType(
    "Her next buying window opens in ~2 weeks — the May festive edit lines up with it.",
    lsSt(p, 0.78, 0.99)
  );
  const orders = [
    { m: "Nov", on: true }, { m: "Dec", on: false }, { m: "Jan", on: true }, { m: "Feb", on: false }, { m: "Mar", on: true }, { m: "Apr", on: false }, { m: "May", on: false, next: true },
  ];
  return (
    <LsShell activeTab="Patterns">
      <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 13, height: "100%", boxSizing: "border-box", overflow: "hidden" }}>
        {/* returning-buyer badge row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", opacity: badgeP, transform: `translateY(${(1 - badgeP) * 6}px)` }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>Repeat patterns · same profile, deeper lens</div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid oklch(0.82 0.10 152)", background: "oklch(0.96 0.06 152)", color: "oklch(0.40 0.14 152)", padding: "2px 9px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600 }}>RETURNING · 3 ORDERS</span>
        </div>
        {/* pattern stat cards — 2×2 stagger */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          {LS_PATTERNS.map((st, i) => {
            const sp = lsEase(lsSt(p, 0.14 + i * 0.09, 0.32 + i * 0.09));
            return (
              <div key={st.k} style={{ opacity: sp, transform: `translateY(${(1 - sp) * 6}px)`, border: "1px solid var(--border-subtle)", borderRadius: "var(--r-md)", background: "var(--bg-surface)", padding: "10px 13px", display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>{st.k}</span>
                <span style={{ fontFamily: "var(--f-display)", fontSize: 17, fontWeight: 700, letterSpacing: "-0.015em" }}>{st.v}</span>
                <span style={{ fontSize: 10.5, color: "var(--text-muted)" }}>{st.sub}</span>
              </div>
            );
          })}
        </div>
        {/* purchase rhythm strip */}
        <div style={{ opacity: rhythmP, transform: `translateY(${(1 - rhythmP) * 5}px)` }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 7 }}>Purchase rhythm</div>
          <div style={{ display: "flex", alignItems: "center", gap: 0, border: "1px solid var(--border-subtle)", borderRadius: "var(--r-md)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: "10px 14px" }}>
            {orders.map((o, i) => {
              const dp = lsEase(lsSt(rhythmP, i * 0.1, i * 0.1 + 0.3));
              return (
                <div key={o.m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, opacity: dp }}>
                  <span style={{
                    width: o.on || o.next ? 12 : 6, height: o.on || o.next ? 12 : 6, borderRadius: "50%",
                    background: o.on ? "var(--brand-primary)" : o.next ? "transparent" : "var(--border-strong)",
                    border: o.next ? "2px dashed oklch(0.58 0.20 22)" : "none",
                    boxSizing: "border-box",
                  }} />
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: o.next ? "oklch(0.58 0.20 22)" : "var(--text-muted)", fontWeight: o.next ? 700 : 400 }}>{o.m}</span>
                </div>
              );
            })}
          </div>
        </div>
        {/* insight line */}
        <div style={{ flex: 1, minHeight: 0, opacity: insightP }}>
          <div style={{ borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "9px 13px", fontSize: 12.5, lineHeight: 1.6, color: "var(--text-primary)" }}>
            ✦ {typedInsight}
            {p > 0.76 && p < 0.985 && <span style={{ animation: "ls-blink 0.7s infinite" }}>▍</span>}
          </div>
        </div>
      </div>
    </LsShell>
  );
}

/* ================================================================
   Scene 5 — Persona
   Verb: know. Archetype, signal chips, plain-language brief.
   ================================================================ */
function LsScenePersona({ p }) {
  const archetypeP  = lsEase(lsSt(p, 0.04, 0.28));
  const summaryP    = lsEase(lsSt(p, 0.55, 0.75));
  const typedSummary = lsType(
    "Emma purchases 3–4 times a year, always timed to launches or festive drops. She doesn't negotiate price — she asks about stock and fit, decides in under 48 hours, and rarely returns. Once closed, she comes back.",
    lsSt(p, 0.58, 0.97)
  );
  return (
    <LsShell activeTab="Persona">
      <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden", height: "100%", boxSizing: "border-box" }}>
        {/* archetype */}
        <div style={{ opacity: archetypeP, transform: `translateY(${(1 - archetypeP) * 6}px)` }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 6 }}>Buyer archetype</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "var(--r-md)", background: "linear-gradient(135deg, oklch(0.80 0.10 280), oklch(0.68 0.14 300))", display: "grid", placeItems: "center", fontSize: 16, flexShrink: 0 }}>🌸</div>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>Seasonal Curator</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Buys in sync with launches and festive drops</div>
            </div>
          </div>
        </div>
        {/* signal tags */}
        <div>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 7 }}>Key signals</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {LS_TAGS.map((tag, i) => {
              const tp = lsEase(lsSt(p, 0.28 + i * 0.06, 0.46 + i * 0.06));
              return <span key={tag} style={{ opacity: tp, transform: `translateY(${(1 - tp) * 4}px)`, display: "inline-flex", borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface-2)", padding: "4px 11px", fontSize: 12, color: "var(--text-secondary)" }}>{tag}</span>;
            })}
          </div>
        </div>
        {/* plain-language summary */}
        <div style={{ flex: 1, minHeight: 0, opacity: summaryP, transform: `translateY(${(1 - summaryP) * 5}px)` }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 6 }}>In plain language</div>
          <div style={{ borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: "10px 13px", fontSize: 12.5, lineHeight: 1.65, color: "var(--text-primary)" }}>
            {typedSummary}
            {p > 0.56 && p < 0.98 && <span style={{ animation: "ls-blink 0.7s infinite" }}>▍</span>}
          </div>
        </div>
      </div>
    </LsShell>
  );
}

/* ================================================================
   Scene 5 — Recommendations
   Verb: send. Two product cards + a message draft written for Emma.
   ================================================================ */
function LsSceneRecs({ p }) {
  const rec1P    = lsEase(lsSt(p, 0.05, 0.28));
  const rec2P    = lsEase(lsSt(p, 0.20, 0.44));
  const msgP     = lsEase(lsSt(p, 0.46, 0.62));
  const typedMsg = lsType(LS_MSG, lsSt(p, 0.52, 0.91));
  return (
    <LsShell activeTab="Recommendations">
      <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10, height: "100%", boxSizing: "border-box", overflow: "hidden" }}>
        {LS_RECS.map((rec, i) => {
          const rp = i === 0 ? rec1P : rec2P;
          return (
            <div key={rec.name} style={{ opacity: rp, transform: `translateY(${(1 - rp) * 7}px)`, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "10px 13px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{rec.name}</div>
                <span style={{ borderRadius: 999, border: `1px solid oklch(0.82 0.10 ${rec.tagHue})`, background: `oklch(0.96 0.06 ${rec.tagHue})`, color: `oklch(0.44 0.18 ${rec.tagHue})`, padding: "2px 8px", fontSize: 10.5, fontWeight: 600, flexShrink: 0, marginLeft: 8 }}>{rec.tag}</span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", lineHeight: 1.45 }}>{rec.note}</div>
            </div>
          );
        })}
        {/* message draft */}
        <div style={{ opacity: msgP, transform: `translateY(${(1 - msgP) * 7}px)`, flex: 1, minHeight: 0 }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-primary)", marginBottom: 6 }}>✦ Message draft</div>
          <div style={{ borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "10px 13px", fontSize: 12.5, lineHeight: 1.65, color: "var(--text-primary)" }}>
            {typedMsg}
            {p > 0.50 && p < 0.94 && <span style={{ animation: "ls-blink 0.7s infinite" }}>▍</span>}
          </div>
          <div style={{ marginTop: 5, textAlign: "right", fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>tap to send to WhatsApp</div>
        </div>
      </div>
    </LsShell>
  );
}

/* ================================================================
   Scene 6 — Priority position
   Verb: place. The priority list materialises; Emma's #3 card expands.
   ================================================================ */
function LsScenePriority({ p }) {
  const listP    = lsEase(lsSt(p, 0.04, 0.46));
  const expandP  = lsEase(lsSt(p, 0.50, 0.72));
  return (
    <DeviceFrame label="Priority list" url="app.sellthinker.com/priority">
      <div style={{ height: 490, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", padding: "11px 20px", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Today's priority list</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Tuesday · ranked by who's closest to revenue</div>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.97 0.03 275)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, color: "oklch(0.36 0.16 275)" }}>5 priorities</span>
        </div>
        <div style={{ flex: 1, padding: "10px 18px", display: "flex", flexDirection: "column", gap: 7, overflow: "hidden" }}>
          {LS_PRIORITY.map((lead, i) => {
            const rowP   = lsEase(lsSt(listP, i * 0.14, i * 0.14 + 0.5));
            const isEmma = !!lead.active;
            return (
              <div key={lead.rank} style={{ borderRadius: "var(--r-md)", border: `1px solid ${isEmma ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: isEmma ? "color-mix(in oklab, var(--brand-primary) 5%, transparent)" : "var(--bg-surface)", padding: "8px 14px", opacity: rowP, transform: `translateY(${(1 - rowP) * 5}px)`, transition: "border-color 200ms, background 200ms" }}>
                <div style={{ display: "grid", gridTemplateColumns: "26px 10px 1fr auto", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: isEmma ? "var(--brand-primary)" : "var(--text-muted)", fontWeight: isEmma ? 600 : 400 }}>#{lead.rank}</span>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: LS_DOT[lead.tone] }} />
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{lead.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{lead.note}</div>
                  </div>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 13, fontWeight: 700, color: isEmma ? "oklch(0.58 0.20 22)" : "var(--text-muted)" }}>{lead.score}</span>
                </div>
                {isEmma && expandP > 0.05 && (
                  <div style={{ marginTop: 9, borderTop: "1px solid var(--border-subtle)", paddingTop: 9, opacity: expandP, display: "flex", gap: 7, flexWrap: "wrap" }}>
                    {["Score: 82 · Hot", "5 days no outreach", "Upsell window open", "Seasonal pattern active"].map(tag => (
                      <span key={tag} style={{ display: "inline-flex", borderRadius: 999, border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--brand-primary) 7%, transparent)", padding: "2px 9px", fontSize: 11, color: "var(--text-secondary)" }}>{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ---- Demo assembly ---- */
function LeadScoringDemo() {
  const scenes = [
    { id: "arrive",   label: "Open a profile",      duration: 7000,  render: p => <LsSceneArrive p={p} />,        callout: { title: "A full brief on every lead",     body: "Click a name. Their buying history, persona, and next move are already built.",                              position: "tr", tone: "primary" } },
    { id: "score",    label: "The score",            duration: 9000,  render: p => <LsSceneScore p={p} />,         callout: { title: "Six signals, one number",         body: "Not just the last message. Purchase history, stage pattern, catalogue behaviour — all weighted.",          position: "tr", tone: "hot"     } },
    { id: "convs",    label: "Conversation history", duration: 10000, render: p => <LsSceneConversations p={p} />, callout: { title: "Every conversation, remembered", body: "Three chats, two closes, one active. The timeline tells you how she buys — not just today.",              position: "tr", tone: "warm"    } },
    { id: "patterns", label: "Repeat patterns",      duration: 9500,  render: p => <LsScenePatterns p={p} />,      callout: { title: "Regulars, treated like regulars", body: "Same profile, deeper lens. Her rhythm, basket, and tone — learned from history, never entered by hand.", position: "br", tone: "green"   } },
    { id: "persona",  label: "Persona",              duration: 9000,  render: p => <LsScenePersona p={p} />,       callout: { title: "Who she is as a buyer",           body: "Archetype, signals, and a plain-language brief. Know the person before you open the chat.",             position: "tr", tone: "violet"  } },
    { id: "recs",     label: "What to send",         duration: 11000, render: p => <LsSceneRecs p={p} />,          callout: { title: "Drafted for her specifically",    body: "Product matches and a message template written around her purchase history and browsing patterns.",       position: "br", tone: "green"   } },
    { id: "priority", label: "Priority position",    duration: 7000,  render: p => <LsScenePriority p={p} />,      callout: { title: "She's #3 today",                 body: "5 days without outreach, upsell window open. The list already knew she was worth your time.",           position: "bl", tone: "warm"    } },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`
        @keyframes ls-blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes ls-ring  { from{transform:scale(0.3);opacity:0.7} to{transform:scale(2.5);opacity:0} }
      `}</style>
    </>
  );
}

Object.assign(window, { LeadScoringDemo });
