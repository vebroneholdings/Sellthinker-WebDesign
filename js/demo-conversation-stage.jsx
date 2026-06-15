/* global React, StateBadge, ScoreChip, SceneRunner */
/* ConversationStageDemo — shows the four-stage lifecycle of a buyer chat */

const CD_STAGES = [
  { key: "browsing", label: "Just looking" },
  { key: "action",   label: "Needs a reply" },
  { key: "ready",    label: "Ready to buy" },
  { key: "recovery", label: "Gone quiet" },
];

const CD_BADGE = {
  browsing: { bg: "oklch(0.95 0.04 240)", bd: "oklch(0.82 0.08 240)", col: "oklch(0.38 0.14 240)" },
  action:   { bg: "oklch(0.95 0.06 60)",  bd: "oklch(0.82 0.10 60)",  col: "oklch(0.42 0.16 60)"  },
  ready:    { bg: "oklch(0.95 0.07 22)",  bd: "oklch(0.82 0.12 22)",  col: "oklch(0.46 0.18 22)"  },
  recovery: { bg: "oklch(0.95 0.06 42)",  bd: "oklch(0.82 0.10 42)",  col: "oklch(0.44 0.16 42)"  },
};
const CD_SCORE = {
  cool: { bg: "oklch(0.95 0.04 240)", bd: "oklch(0.82 0.08 240)", col: "oklch(0.38 0.14 240)" },
  warm: { bg: "oklch(0.95 0.06 60)",  bd: "oklch(0.82 0.10 60)",  col: "oklch(0.42 0.16 60)"  },
  hot:  { bg: "oklch(0.95 0.07 22)",  bd: "oklch(0.82 0.12 22)",  col: "oklch(0.46 0.18 22)"  },
};
const CD_DOT = {
  browsing: "oklch(0.55 0.12 240)", action: "oklch(0.62 0.16 60)",
  ready: "oklch(0.58 0.18 22)", recovery: "oklch(0.60 0.14 42)", closed: "oklch(0.55 0.05 0)",
};

const CD_MSGS = [
  { from: "buyer",  text: "Hey! Saw your reel — gorgeous pieces 😍", t: "10:12" },
  { from: "buyer",  text: "What sizes do you usually carry?", t: "10:14" },
  { from: "seller", text: "Thanks lovely! We stock S, M and L 💛 anything caught your eye?", t: "10:20" },
  { from: "buyer",  text: "The ivory linen dress from yesterday's post", t: "10:21" },
  { from: "buyer",  text: "Do you have it in M? And how does it run, true to size?", t: "10:22" },
  { from: "seller", text: "Yes — one M left in ivory. Runs true to size, slightly loose at the waist.", t: "10:23" },
  { from: "buyer",  text: "Perfect. I'll pay now if you can hold it for me 🙏", t: "10:24" },
  { from: "buyer",  text: "Can you send a link?", t: "10:24" },
];

const CD_VIEWS = {
  s1: { stage:"browsing", confidence:28, cues:["Saying hi, not buying yet","No product picked","Question is broad"], next:"Reply with a quick size guide", headerTime:"Today · 10:14", scoreLabel:"Cold · 22", scoreTone:"cool", badge:"Just looking", badgeKey:"browsing", msgCount:2, inbox:[{id:"anita",n:"A",name:"@anita.k",preview:"is the link still valid?",stage:"ready",score:88},{id:"priya",n:"P",name:"@priya_w",preview:"shipping to Pune?",stage:"action",score:62},{id:"reema",n:"R",name:"@reema.boutique",preview:"what sizes do you carry?",stage:"browsing",score:22,active:true},{id:"neha",n:"N",name:"@nehaaa",preview:"love the colour 😍",stage:"browsing",score:18},{id:"kira",n:"K",name:"@kira.studio",preview:"did you get my transfer?",stage:"recovery",score:54}] },
  s2: { stage:"action", confidence:71, cues:["Picked a specific dress","Asking about size and fit","Waiting on your reply"], next:"Confirm the ivory M is in stock", headerTime:"Today · 10:22", scoreLabel:"Warm · 64", scoreTone:"warm", badge:"Needs a reply", badgeKey:"action", msgCount:5, inbox:[{id:"anita",n:"A",name:"@anita.k",preview:"is the link still valid?",stage:"ready",score:88},{id:"reema",n:"R",name:"@reema.boutique",preview:"do you have it in M? true to size?",stage:"action",score:64,active:true},{id:"priya",n:"P",name:"@priya_w",preview:"shipping to Pune?",stage:"action",score:62},{id:"kira",n:"K",name:"@kira.studio",preview:"did you get my transfer?",stage:"recovery",score:54},{id:"neha",n:"N",name:"@nehaaa",preview:"love the colour 😍",stage:"browsing",score:18}] },
  s3: { stage:"ready", confidence:94, cues:["Said the words 'pay now'","Item confirmed in stock","Asked for the payment link"], next:"Send the payment link", headerTime:"Today · 10:24", scoreLabel:"Hot · 94", scoreTone:"hot", badge:"Ready to buy", badgeKey:"ready", msgCount:8, reasoning:"She's chatted with you twice before and bought in March — paid within an hour of asking. She said 'pay now', the ivory M is in stock, and waiting drops her score 15pts/hr.", draft:"Yay! Holding the ivory M for you 💛 Here's your secure link — pay by 6pm and I'll ship today: pay.signals/r4f8k", inbox:[{id:"reema",n:"R",name:"@reema.boutique",preview:"I'll pay now — can you send a link?",stage:"ready",score:94,active:true},{id:"anita",n:"A",name:"@anita.k",preview:"is the link still valid?",stage:"ready",score:88},{id:"priya",n:"P",name:"@priya_w",preview:"shipping to Pune?",stage:"action",score:62},{id:"kira",n:"K",name:"@kira.studio",preview:"did you get my transfer?",stage:"recovery",score:54},{id:"neha",n:"N",name:"@nehaaa",preview:"love the colour 😍",stage:"browsing",score:18}] },
  s4: { stage:"recovery", confidence:67, cues:["Two days of silence","Last seen yesterday","Never opened the link"], next:"Send a soft nudge — 'still holding it for you'", headerTime:"+ 2 days · 14:38", scoreLabel:"Warm · 58", scoreTone:"warm", badge:"Gone quiet", badgeKey:"recovery", msgCount:7, gapNote:"+ 2 days · no reply", inbox:[{id:"anita",n:"A",name:"@anita.k",preview:"is the link still valid?",stage:"ready",score:88},{id:"priya",n:"P",name:"@priya_w",preview:"shipping to Pune?",stage:"action",score:62},{id:"reema",n:"R",name:"@reema.boutique",preview:"(link sent · no reply for 2 days)",stage:"recovery",score:58,active:true},{id:"kira",n:"K",name:"@kira.studio",preview:"did you get my transfer?",stage:"recovery",score:54},{id:"neha",n:"N",name:"@nehaaa",preview:"love the colour 😍",stage:"browsing",score:18}] },
};

const CD_STAGE_CARDS = [
  { key:"browsing", label:"Just looking",  copy:"Saying hi. Not buying yet.", score:"+22", bg:"linear-gradient(135deg, oklch(0.52 0.16 240), oklch(0.40 0.14 248))" },
  { key:"action",   label:"Needs a reply", copy:"Picked something. Waiting on you.", score:"+64", bg:"linear-gradient(135deg, oklch(0.68 0.18 60), oklch(0.54 0.18 50))" },
  { key:"ready",    label:"Ready to buy",  copy:"Said the words 'pay now.'", score:"+94", bg:"linear-gradient(135deg, oklch(0.58 0.20 22), oklch(0.46 0.20 18))" },
  { key:"recovery", label:"Gone quiet",    copy:"Silence. Don't lose her.", score:"−12", bg:"linear-gradient(135deg, oklch(0.56 0.14 42), oklch(0.44 0.14 38))" },
];

function cdSt(t, from, to) { return Math.max(0, Math.min(1, (t - from) / (to - from))); }

/* ---- Shared timeline strip ---- */
function CdTimeline({ activeStage, note }) {
  return (
    <div style={{ gridColumn: "1 / -1", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "12px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>Where she is in the journey</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-muted)" }}>{note || "updating live"}</span>
      </div>
      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ position: "absolute", left: 8, right: 8, top: 7, height: 1, background: "var(--border-subtle)" }} />
        {CD_STAGES.map((s, si) => {
          const isActive = s.key === activeStage;
          const isPast = si < CD_STAGES.findIndex(x => x.key === activeStage);
          return (
            <div key={s.key} style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
              <div style={{ position: "relative", width: 14, height: 14, borderRadius: "50%", border: `2px solid ${isActive ? "var(--brand-primary)" : isPast ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: isActive ? "var(--brand-primary)" : isPast ? "color-mix(in oklab, var(--brand-primary) 30%, transparent)" : "var(--bg-surface)" }}>
                {isActive && <span style={{ position: "absolute", inset: -5, borderRadius: "50%", border: "1px solid color-mix(in oklab, var(--brand-primary) 40%, transparent)" }} />}
              </div>
              <span style={{ fontSize: 10.5, fontWeight: isActive ? 500 : 400, color: isActive ? "var(--text-primary)" : "var(--text-muted)" }}>{s.label}</span>
            </div>
          );
        })}
      </div>
      {!activeStage && <div style={{ marginTop: 8, textAlign: "center", fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-muted)" }}>Pick a chat on the right to see her stage update in real time</div>}
    </div>
  );
}

/* ---- Intro panel ---- */
function CdIntroPanel({ progress }) {
  const introInbox = [
    { id:"anita", n:"A", name:"@anita.k",        preview:"is the link still valid?",  stage:"ready",    score:88 },
    { id:"priya", n:"P", name:"@priya_w",         preview:"shipping to Pune?",         stage:"action",   score:62 },
    { id:"kira",  n:"K", name:"@kira.studio",     preview:"did you get my transfer?",  stage:"recovery", score:54 },
    { id:"reema", n:"R", name:"@reema.boutique",  preview:"what sizes do you carry?",  stage:"browsing", score:22 },
    { id:"neha",  n:"N", name:"@nehaaa",          preview:"love the colour 😍",        stage:"browsing", score:18 },
  ];
  const reemaIdx = introInbox.findIndex(r => r.id === "reema");
  const rowH = 48;
  const cursorY = 14 + Math.min(1, progress / 0.7) * (reemaIdx * rowH + rowH / 2 - 14);
  const clicked = progress >= 0.75;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 260px", borderRadius: "var(--r-xl)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
      <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 60%, transparent)", padding: "10px 20px" }}>
        <div>
          <div style={{ fontFamily: "var(--f-display)", fontSize: 14, fontWeight: 600 }}>Today's queue</div>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>5 chats · sorted by who's closest to buying</div>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>✦ Signals on</span>
      </div>

      {/* Left: editorial poster */}
      <div style={{ position: "relative", overflow: "hidden", padding: "24px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(155deg, oklch(0.22 0.06 275), oklch(0.13 0.04 265))", color: "white" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(oklch(0.85 0.04 275) 1px, transparent 1.2px)", backgroundSize: "10px 10px", opacity: 0.14 }} />
        <div style={{ position: "relative", fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.22em", color: "rgba(255,255,255,0.6)" }}>Issue 01 · A field guide</div>
        <div style={{ position: "relative" }}>
          <h2 style={{ fontFamily: "var(--f-display)", fontSize: 40, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.02em", textTransform: "uppercase", margin: 0 }}>The<br />Four<br />Stages<br />of a <span style={{ color: "oklch(0.78 0.18 65)" }}>Sale</span></h2>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ width: 36, height: 1, background: "rgba(255,255,255,0.35)", marginBottom: 7 }} />
          <p style={{ fontFamily: "var(--f-display)", fontSize: 11.5, fontStyle: "italic", color: "rgba(255,255,255,0.68)", margin: 0, lineHeight: 1.45 }}>A four-act drama,<br />told on Instagram DMs.</p>
          {clicked && <div style={{ marginTop: 10, display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.10)", padding: "2px 9px", fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.14em" }}>✦ Opening @reema.boutique</div>}
        </div>
      </div>

      {/* Center: 2×2 stage grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr" }}>
        {CD_STAGE_CARDS.map((card, i) => {
          const appear = cdSt(progress, i * 0.07, i * 0.07 + 0.28);
          return (
            <div key={card.key} style={{ position: "relative", overflow: "hidden", padding: 14, display: "flex", flexDirection: "column", justifyContent: "space-between", background: card.bg, color: "white", borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none", borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.1)" : "none", opacity: appear, transform: `translateY(${(1 - appear) * 8}px)`, transition: "none" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 14px)", opacity: 0.10 }} />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontFamily: "var(--f-display)", fontSize: 20, fontWeight: 800, lineHeight: 1, color: "rgba(255,255,255,0.9)" }}>0{i + 1}</span>
                <span style={{ borderRadius: 999, border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.12)", padding: "1px 6px", fontFamily: "var(--f-mono)", fontSize: 9, fontWeight: 600 }}>{card.score}</span>
              </div>
              <div style={{ position: "relative" }}>
                <div style={{ fontFamily: "var(--f-display)", fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>{card.label}</div>
                <p style={{ margin: "2px 0 0", fontSize: 10.5, lineHeight: 1.35, color: "rgba(255,255,255,0.82)" }}>{card.copy}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: inbox with cursor */}
      <div style={{ position: "relative", padding: "14px 14px", borderLeft: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>Your inbox</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>sorted by heat</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {introInbox.map(row => {
            const hl = row.id === "reema" && clicked;
            return (
              <div key={row.id} style={{ display: "flex", alignItems: "center", gap: 7, borderRadius: "var(--r-sm)", border: `1px solid ${hl ? "color-mix(in oklab, var(--brand-primary) 50%, transparent)" : "var(--border-subtle)"}`, background: hl ? "color-mix(in oklab, var(--brand-primary) 10%, transparent)" : "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: "6px 9px", transition: "all 200ms" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--bg-surface-2)", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{row.n}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.name}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.preview}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2, flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 600 }}>{row.score}</span>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: CD_DOT[row.stage] || "var(--text-muted)" }} />
                </div>
              </div>
            );
          })}
        </div>
        {/* Cursor */}
        <div style={{ position: "absolute", left: 20, top: 42 + cursorY, pointerEvents: "none", transform: `scale(${clicked ? 0.82 : 1})`, transition: "top 500ms cubic-bezier(0.34,1.2,0.64,1), transform 100ms" }}>
          <svg width="16" height="16" viewBox="0 0 24 24"><path d="M3 2 L20 12 L12 13 L9 21 Z" fill="white" stroke="oklch(0.20 0.03 270)" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          {clicked && <span style={{ position: "absolute", left: -7, top: -7, width: 30, height: 30, borderRadius: "50%", border: "2px solid var(--brand-primary)", animation: "cd-ring 0.5s ease-out forwards" }} />}
        </div>
      </div>

      <CdTimeline activeStage={null} note="waiting for a chat" />
    </div>
  );
}

/* ---- Stage panel (scenes 1–4) ---- */
function CdStagePanel({ view, progress }) {
  const hasReasoning = !!view.reasoning;
  const msgProg = hasReasoning ? Math.min(1, progress / 0.3) : progress;
  const msgsShown = Math.max(1, Math.min(view.msgCount, Math.ceil(msgProg * (view.msgCount + 0.5))));
  const cuesShown = Math.min(view.cues.length, Math.floor(msgProg * (view.cues.length + 0.4)) + 1);
  const reasoningOpen = hasReasoning && progress >= 0.3 && progress < 0.78;
  const showDraft = !!view.draft && progress >= 0.82;
  const bt = CD_BADGE[view.badgeKey] || CD_BADGE.action;
  const sc = CD_SCORE[view.scoreTone] || CD_SCORE.cool;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 290px 255px", borderRadius: "var(--r-xl)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
      {/* Header */}
      <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 60%, transparent)", padding: "10px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: "oklch(0.92 0.06 22)", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 13, fontWeight: 700, color: "oklch(0.42 0.16 22)", flexShrink: 0 }}>R</div>
          <div>
            <div style={{ fontFamily: "var(--f-display)", fontSize: 13.5, fontWeight: 600, lineHeight: 1.2 }}>@reema.boutique</div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>Instagram · {view.headerTime}</div>
          </div>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: `1px solid ${sc.bd}`, background: sc.bg, color: sc.col, padding: "3px 10px", fontSize: 11, fontWeight: 600, transition: "all 300ms" }}>{view.scoreLabel}</span>
      </div>

      {/* Left: conversation thread */}
      <div style={{ height: 390, display: "flex", flexDirection: "column", borderRight: "1px solid var(--border-subtle)", padding: 18 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>The conversation</span>
          {view.gapNote && <span style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 999, border: "1px dashed oklch(0.82 0.10 42)", background: "oklch(0.97 0.04 42)", padding: "2px 7px", fontSize: 10, color: "oklch(0.46 0.16 42)", fontWeight: 500 }}>⏱ {view.gapNote}</span>}
        </div>
        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", gap: 7 }}>
          {CD_MSGS.slice(0, msgsShown).map((m, i) => (
            <div key={`${view.stage}-${i}`} style={{ display: "flex", gap: 7, justifyContent: m.from === "seller" ? "flex-end" : "flex-start" }}>
              {m.from === "buyer" && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "oklch(0.78 0.10 22)", flexShrink: 0, marginTop: 7 }} />}
              <div style={{ maxWidth: "78%" }}>
                <div style={{ borderRadius: 14, padding: "5px 10px", fontSize: 12, lineHeight: 1.4, background: m.from === "seller" ? "var(--brand-primary)" : "var(--bg-surface-2)", color: m.from === "seller" ? "var(--text-on-brand)" : "var(--text-primary)", borderBottomRightRadius: m.from === "seller" ? 4 : 14, borderBottomLeftRadius: m.from === "seller" ? 14 : 4 }}>{m.text}</div>
                <div style={{ marginTop: 2, fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)", textAlign: m.from === "seller" ? "right" : "left" }}>{m.t}</div>
              </div>
            </div>
          ))}
          {showDraft && view.draft && (
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 3 }}>
              <div style={{ maxWidth: "84%" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 3, marginBottom: 2, fontFamily: "var(--f-mono)", fontSize: 8.5, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--brand-primary)" }}>✦ drafted for you</div>
                <div style={{ borderRadius: 14, borderBottomRightRadius: 4, border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 6%, transparent)", padding: "5px 10px", fontSize: 12, lineHeight: 1.4 }}>{view.draft}</div>
                <div style={{ marginTop: 2, fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--text-muted)", textAlign: "right" }}>tap to send</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Middle: stage analysis */}
      <div style={{ height: 390, display: "flex", flexDirection: "column", borderRight: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 30%, transparent)", padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
          <span style={{ fontSize: 11 }}>✦</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>What Signals sees</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, border: `1px solid ${bt.bd}`, background: bt.bg, color: bt.col, padding: "3px 10px", fontSize: 12, fontWeight: 600, width: "fit-content" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", flexShrink: 0 }} />{view.badge}
          </span>
          <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 7 }}>
            <span style={{ fontFamily: "var(--f-display)", fontSize: 40, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, transition: "all 400ms" }}>{view.confidence}%</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>sure</span>
          </div>
          <div style={{ marginTop: 5, height: 5, borderRadius: 3, background: "var(--bg-muted)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${view.confidence}%`, background: "var(--brand-primary)", borderRadius: 3, transition: "width 600ms ease-out" }} />
          </div>
          <div style={{ marginTop: 12, flex: 1 }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 5 }}>Why</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {view.cues.slice(0, cuesShown).map(c => (
                <div key={c} style={{ display: "flex", alignItems: "flex-start", gap: 5, fontSize: 12, opacity: 0.85 }}>
                  <span style={{ width: 14, height: 14, borderRadius: "50%", background: "oklch(0.92 0.08 152)", color: "oklch(0.40 0.14 152)", display: "grid", placeItems: "center", fontSize: 9, flexShrink: 0, marginTop: 1 }}>✓</span>
                  {c}
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: "auto", borderRadius: "var(--r-md)", border: "1px solid color-mix(in oklab, var(--brand-primary) 25%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 8%, transparent)", padding: 10 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.1em", color: "color-mix(in oklab, var(--brand-primary) 80%, transparent)" }}>Do this next</span>
              {hasReasoning && <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "color-mix(in oklab, var(--brand-primary) 80%, transparent)" }}>{reasoningOpen ? "⟳ thinking…" : "AI reasoning"}</span>}
            </div>
            <div style={{ marginTop: 3, display: "flex", alignItems: "flex-start", gap: 5, fontSize: 12.5, fontWeight: 600, lineHeight: 1.35 }}>
              <span style={{ color: "var(--brand-primary)", flexShrink: 0 }}>⚡</span>{view.next}
            </div>
            {reasoningOpen && view.reasoning && (
              <div style={{ marginTop: 7, borderRadius: "var(--r-sm)", border: "1px solid color-mix(in oklab, var(--brand-primary) 20%, transparent)", background: "color-mix(in oklab, var(--bg-surface) 70%, transparent)", padding: 9 }}>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--brand-primary)", marginBottom: 5 }}>⬡ Why send the link now</div>
                <p style={{ margin: 0, fontSize: 11, lineHeight: 1.5, opacity: 0.85 }}>{view.reasoning}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right: mini inbox */}
      <div style={{ height: 390, display: "flex", flexDirection: "column", padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>Your inbox</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>sorted by heat</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {view.inbox.map(row => (
            <div key={row.id} style={{ display: "flex", alignItems: "center", gap: 7, borderRadius: "var(--r-sm)", border: `1px solid ${row.active ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: row.active ? "color-mix(in oklab, var(--brand-primary) 8%, transparent)" : "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: "6px 9px", transition: "all 300ms ease" }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--bg-surface-2)", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{row.n}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.name}</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.preview}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2, flexShrink: 0 }}>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 600 }}>{row.score}</span>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: CD_DOT[row.stage] || "var(--text-muted)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <CdTimeline activeStage={view.stage} />
    </div>
  );
}

function ConversationStageDemo() {
  const scenes = [
    { id:"s0", label:"Today's queue",  duration:10000, render: p => <CdIntroPanel progress={p} />, callout:{ title:"Four stages, one inbox", body:"Every chat lives in one of four stages. The inbox on the right ranks them by heat — hot at the top.", position:"tr", tone:"primary" } },
    { id:"s1", label:"Just looking",   duration:7000,  render: p => <CdStagePanel view={CD_VIEWS.s1} progress={p} />, callout:{ title:"She's window-shopping", body:"A normal inbox marks this 'unread'. Signals already knows she isn't ready to buy — so she sits low.", position:"tr", tone:"primary" } },
    { id:"s2", label:"Needs a reply",  duration:8000,  render: p => <CdStagePanel view={CD_VIEWS.s2} progress={p} />, callout:{ title:"The mood just shifted", body:"She picked a specific dress and is waiting on you. Watch her jump up the inbox on the right.", position:"tr", tone:"warm" } },
    { id:"s3", label:"Ready to buy",   duration:14000, render: p => <CdStagePanel view={CD_VIEWS.s3} progress={p} />, callout:{ title:"She just said 'pay now'", body:"Stage flips to Ready to buy. Signals opens its reasoning then drafts the exact reply to send.", position:"tr", tone:"hot" } },
    { id:"s4", label:"Gone quiet",     duration:7500,  render: p => <CdStagePanel view={CD_VIEWS.s4} progress={p} />, callout:{ title:"Two days, no reply", body:"Most tools forget. Signals moves her to Gone quiet and writes you a soft nudge — so the sale doesn't vanish.", position:"tr", tone:"violet" } },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`@keyframes cd-ring{from{transform:scale(0.3);opacity:0.7}to{transform:scale(2.5);opacity:0}}`}</style>
    </>
  );
}

Object.assign(window, { ConversationStageDemo });
