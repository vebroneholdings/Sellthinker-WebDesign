/* global React, SceneRunner, DeviceFrame, IgIcon */
/* ProductCatalogDemo — the living catalog + the weekly audit (two acts)
   Arc: Speak buyer → Alias learned → Stock-aware → The weekly audit
        → Wanted but out of stock → Demand with no SKU → One-click fix
   Cast: Mira (@mira.wears) + the ivory chiffon co-ord set. */

function ctSt(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
function ctEase(t) { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); }
function ctType(s, p) { return s.slice(0, Math.ceil(s.length * Math.max(0, Math.min(1, p)))); }
function ctSnap(p, at, len = 0.06) { return ctEase(ctSt(p, at, at + len)); }

/* ---- data ---- */
const CT_SKUS = [
  { name: "Ivory chiffon co-ord set", price: "₹2,450", stock: "6 in stock", tone: "ok",  aliases: ["the ivory one", "chiffon set", "white coord"], hue: 60 },
  { name: "Blush satin slip dress",   price: "₹2,100", stock: "2 left · M", tone: "low", aliases: ["blush dress", "that reel dress"],              hue: 30 },
  { name: "Gold layered chain",       price: "₹1,350", stock: "Out of stock", tone: "out", aliases: ["gold chain", "the layered one"],            hue: 85 },
];
const CT_STOCK_TONE = {
  ok:  { col: "oklch(0.40 0.14 152)", bg: "oklch(0.96 0.06 152)", bd: "oklch(0.82 0.10 152)" },
  low: { col: "oklch(0.46 0.15 60)",  bg: "oklch(0.97 0.04 60)",  bd: "oklch(0.84 0.09 60)"  },
  out: { col: "oklch(0.46 0.18 22)",  bg: "oklch(0.96 0.06 22)",  bd: "oklch(0.84 0.10 22)"  },
};
const CT_FINDINGS = [
  { rank: 1, kind: "Stockout, still wanted", impact: "₹9.4k at risk",  desc: "Gold layered chain — out of stock 6 days, 7 chats still asking", tone: "out" },
  { rank: 2, kind: "Demand with no SKU",     impact: "₹8.1k untapped", desc: "9 chats asked for 'sage green' this month — nothing matches",     tone: "low" },
  { rank: 3, kind: "Alias mismatch",         impact: "₹3.2k friction", desc: "Buyers say 'co-ord' — two SKUs are titled 'coordinate set'",      tone: "ok"  },
];

/* ---- narration strip (mirrors the recovery demo's chrome) ---- */
function CtNarration({ step, total = 7, title, text, show = 1 }) {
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

/* ---- shared SKU row ---- */
function CtSkuRow({ sku, op = 1, highlight, extraChip }) {
  const st = CT_STOCK_TONE[sku.tone];
  return (
    <div style={{ opacity: op, transform: `translateY(${(1 - op) * 6}px)`, display: "grid", gridTemplateColumns: "38px 1fr auto", gap: 12, alignItems: "center", borderRadius: "var(--r-md)", border: `1px solid ${highlight ? "color-mix(in oklab, var(--brand-primary) 40%, transparent)" : "var(--border-subtle)"}`, background: highlight ? "color-mix(in oklab, var(--brand-primary) 5%, transparent)" : "var(--bg-surface)", padding: "10px 13px", transition: "border-color 250ms, background 250ms" }}>
      <div style={{ width: 38, height: 38, borderRadius: 8, background: `linear-gradient(135deg, oklch(0.90 0.05 ${sku.hue}), oklch(0.80 0.08 ${sku.hue - 25}))`, flexShrink: 0 }} />
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{sku.name}</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-muted)" }}>{sku.price}</span>
        </div>
        <div style={{ marginTop: 4, display: "flex", flexWrap: "wrap", gap: 5 }}>
          {sku.aliases.map(a => (
            <span key={a} style={{ fontFamily: "var(--f-mono)", fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "var(--bg-muted)", color: "var(--text-muted)" }}>"{a}"</span>
          ))}
          {extraChip}
        </div>
      </div>
      <span style={{ borderRadius: 999, border: `1px solid ${st.bd}`, background: st.bg, color: st.col, padding: "2px 9px", fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{sku.stock}</span>
    </div>
  );
}

/* ---- chat bubble ---- */
function CtBubble({ side = "left", children, op = 1, time }) {
  const left = side === "left";
  return (
    <div style={{ display: "flex", justifyContent: left ? "flex-start" : "flex-end", opacity: op, transform: `translateY(${(1 - op) * 6}px)` }}>
      <div style={{ maxWidth: "76%", borderRadius: left ? "14px 14px 14px 4px" : "14px 14px 4px 14px", background: left ? "var(--bg-surface)" : "oklch(0.93 0.05 152)", border: `1px solid ${left ? "var(--border-subtle)" : "oklch(0.85 0.07 152)"}`, padding: "8px 12px", fontSize: 12.5, lineHeight: 1.5 }}>
        {children}
        {time && <div style={{ marginTop: 3, textAlign: "right", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--text-muted)" }}>{time}</div>}
      </div>
    </div>
  );
}

function CtChatHeader() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "10px 16px", flexShrink: 0 }}>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, oklch(0.82 0.08 30), oklch(0.70 0.12 55))", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 11, fontWeight: 700, color: "white" }}>M</div>
        {typeof IgIcon === "function" && <span style={{ position: "absolute", right: -3, bottom: -3 }}><IgIcon size={14} /></span>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--f-display)", fontSize: 13.5, fontWeight: 700, letterSpacing: "-0.01em" }}>Mira</div>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>@mira.wears · Instagram</div>
      </div>
      <span style={{ borderRadius: 999, border: "1px solid oklch(0.82 0.10 60)", background: "oklch(0.96 0.05 60)", color: "oklch(0.42 0.16 60)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600 }}>Warm · 68</span>
    </div>
  );
}

/* ================================================================
   Scene 1 — Speak buyer
   Verb: resolve. "the ivory one" lands; the catalog answers in SKU.
   ================================================================ */
function CtSceneSpeak({ p }) {
  const cardP = ctSnap(p, 0.36, 0.10);
  const chipsP = ctSt(p, 0.52, 0.80);
  return (
    <>
      <DeviceFrame label="Inbox — Mira" url="app.sellthinker.com/inbox/mira">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <CtChatHeader />
          <div style={{ flex: 1, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 9, background: "color-mix(in oklab, var(--bg-surface-2) 30%, transparent)", overflow: "hidden" }}>
            <CtBubble side="left" op={ctSnap(p, 0.04)} time="11:42 AM">hii! is <b>the ivory one</b> back? 🥺 the one from your reel</CtBubble>
            {/* resolution card */}
            <div style={{ opacity: cardP, transform: `translateY(${(1 - cardP) * 8}px)`, alignSelf: "stretch" }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-primary)", margin: "4px 0 6px" }}>✦ "the ivory one" → matched in your catalog</div>
              <CtSkuRow sku={CT_SKUS[0]} highlight />
            </div>
            {/* match-confidence chips */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Matched from 14 past chats", "Confidence 97%", "Restocked Tuesday"].map((c, i) => {
                const cp = ctEase(ctSt(chipsP, i * 0.18, i * 0.18 + 0.4));
                return <span key={c} style={{ opacity: cp, transform: `translateY(${(1 - cp) * 4}px)`, display: "inline-flex", borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "3px 10px", fontSize: 11, color: "var(--text-secondary)" }}>{c}</span>;
              })}
            </div>
            <div style={{ flex: 1 }} />
            <CtBubble side="right" op={ctSnap(p, 0.82)} time="11:43 AM">Yes! The ivory chiffon co-ord is back — 6 in stock. Want me to hold your size? 🤍</CtBubble>
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={1} show={ctSnap(p, 0.02)} title="Buyers don't speak SKU." text="'The ivory one' resolves to the exact product in one step — no scrolling your own catalog at midnight." />
    </>
  );
}

/* ================================================================
   Scene 2 — Alias learned
   Verb: learn. A new phrase gets logged against the SKU — you confirm.
   ================================================================ */
function CtSceneLearn({ p }) {
  const promptP = ctSnap(p, 0.12, 0.10);
  const confirmP = ctSnap(p, 0.58, 0.08);
  const joinedP = ctSnap(p, 0.70, 0.10);
  return (
    <>
      <DeviceFrame label="Product catalog" url="app.sellthinker.com/catalog">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "11px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Product catalog</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>34 SKUs · aliases learned from real chats</div>
            </div>
            <span style={{ borderRadius: 999, border: "1px solid oklch(0.85 0.08 275)", background: "oklch(0.97 0.03 275)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, color: "oklch(0.36 0.16 275)" }}>1 new alias to review</span>
          </div>
          <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 9, overflow: "hidden" }}>
            <CtSkuRow sku={CT_SKUS[0]} op={ctSnap(p, 0.04)} highlight={promptP > 0.5}
              extraChip={joinedP > 0.1 ? (
                <span style={{ opacity: joinedP, fontFamily: "var(--f-mono)", fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "color-mix(in oklab, var(--brand-primary) 10%, transparent)", color: "var(--brand-primary)", border: "1px solid color-mix(in oklab, var(--brand-primary) 30%, transparent)" }}>"the reel set" ✓</span>
              ) : null} />
            {/* alias suggestion card */}
            <div style={{ opacity: promptP * (1 - joinedP), transform: `translateY(${(1 - promptP) * 8}px)`, display: joinedP > 0.95 ? "none" : "block", borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "11px 14px" }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--brand-primary)", marginBottom: 6 }}>New phrase heard in 3 chats this week</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>"the reel set"</span>
                <span style={{ fontSize: 11.5, color: "var(--text-muted)" }}>→ Ivory chiffon co-ord set</span>
                <span style={{ marginLeft: "auto", display: "inline-flex", gap: 7 }}>
                  <span style={{ borderRadius: 999, padding: "5px 14px", fontSize: 11.5, fontWeight: 600, background: confirmP > 0.4 ? "oklch(0.55 0.14 152)" : "var(--brand-primary)", color: "var(--text-on-brand)", transition: "background 250ms" }}>{confirmP > 0.4 ? "✓ Added" : "Add alias"}</span>
                  <span style={{ borderRadius: 999, padding: "5px 12px", fontSize: 11.5, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", color: "var(--text-muted)" }}>Skip</span>
                </span>
              </div>
              <div style={{ marginTop: 7, fontSize: 11, color: "var(--text-muted)" }}>From chats with @mira.wears, @tanvi.closet, @ritu.style — all about the same reel.</div>
            </div>
            {joinedP > 0.5 && (
              <div style={{ opacity: ctSnap(p, 0.80), display: "flex", justifyContent: "center" }}>
                <span style={{ borderRadius: 999, border: "1px solid oklch(0.80 0.10 152)", background: "oklch(0.95 0.06 152)", color: "oklch(0.36 0.14 152)", padding: "6px 16px", fontSize: 12, fontWeight: 500 }}>Catalog speaks a little more buyer now — 30 seconds, once a week.</span>
              </div>
            )}
            <CtSkuRow sku={CT_SKUS[1]} op={ctSnap(p, 0.10)} />
            <CtSkuRow sku={CT_SKUS[2]} op={ctSnap(p, 0.16)} />
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={2} show={ctSnap(p, 0.02)} title="It learns the language." text="Three buyers said 'the reel set' this week. One click logs it against the SKU — you approve, nothing is automatic." />
    </>
  );
}

/* ================================================================
   Scene 3 — Stock-aware
   Verb: protect. The composer flags a 2-left piece before you over-promise.
   ================================================================ */
function CtSceneStock({ p }) {
  const flagP = ctSnap(p, 0.34, 0.10);
  const typedP = ctSt(p, 0.52, 0.86);
  const typed = ctType("Yes! The blush slip dress is in — heads up, only 2 left in M so I'd grab it today. Want me to hold one while you decide? 🌸", typedP);
  return (
    <>
      <DeviceFrame label="Inbox — Mira" url="app.sellthinker.com/inbox/mira">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <CtChatHeader />
          <div style={{ flex: 1, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 9, background: "color-mix(in oklab, var(--bg-surface-2) 30%, transparent)", overflow: "hidden" }}>
            <CtBubble side="left" op={ctSnap(p, 0.04)} time="6:15 PM">also do you still have the blush dress? M?</CtBubble>
            {/* stock flag */}
            <div style={{ opacity: flagP, transform: `translateY(${(1 - flagP) * 8}px)` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, borderRadius: "var(--r-md)", border: "1px solid oklch(0.84 0.09 60)", background: "oklch(0.97 0.04 60)", padding: "10px 13px" }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, oklch(0.90 0.05 30), oklch(0.80 0.08 10))", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600 }}>Blush satin slip dress · M</div>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "oklch(0.46 0.15 60)", fontWeight: 600, marginTop: 1 }}>◷ 2 LEFT — flagged before you reply</div>
                </div>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--text-muted)" }}>₹2,100</span>
              </div>
            </div>
            <div style={{ flex: 1 }} />
            {/* composer with suggestion */}
            <div style={{ opacity: ctSnap(p, 0.46), borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "10px 13px" }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-primary)", marginBottom: 6 }}>✦ Suggested reply — stock-aware</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.6, minHeight: 48 }}>
                {typed}
                {typedP > 0.01 && typedP < 0.99 && <span style={{ animation: "ct-blink 0.7s infinite" }}>▍</span>}
              </div>
              <div style={{ marginTop: 7, display: "flex", justifyContent: "flex-end", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Edit in your voice</span>
                <span style={{ borderRadius: 999, padding: "6px 15px", background: "var(--brand-primary)", color: "var(--text-on-brand)", fontSize: 11.5, fontWeight: 600 }}>Send</span>
              </div>
            </div>
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={3} show={ctSnap(p, 0.02)} title="Never over-promise." text="The catalog knows it's a 2-left piece — so the reply says so, and scarcity does the closing for you." />
    </>
  );
}

/* ================================================================
   Scene 4 — The weekly audit  (Act II opens)
   Verb: audit. The weekly job compares chat language vs catalog.
   ================================================================ */
function CtSceneAudit({ p }) {
  const scanP = ctEase(ctSt(p, 0.06, 0.34));
  const doneP = ctSnap(p, 0.36, 0.08);
  return (
    <>
      <DeviceFrame label="Catalog audit" url="app.sellthinker.com/catalog/audit">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "11px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Weekly catalog audit</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Sunday 11 PM · your chats vs your catalog</div>
            </div>
            <span style={{ borderRadius: 999, border: `1px solid ${doneP > 0.5 ? "oklch(0.80 0.10 152)" : "var(--border-subtle)"}`, background: doneP > 0.5 ? "oklch(0.95 0.06 152)" : "var(--bg-surface)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, color: doneP > 0.5 ? "oklch(0.36 0.14 152)" : "var(--text-muted)", transition: "all 300ms" }}>{doneP > 0.5 ? "✓ 412 chats scanned" : "Scanning…"}</span>
          </div>
          <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 11, overflow: "hidden", flex: 1 }}>
            {/* scan bar */}
            <div style={{ borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "11px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", marginBottom: 6 }}>
                <span>This week's chat language → 34 SKUs</span>
                <span style={{ fontFamily: "var(--f-mono)" }}>{Math.round(scanP * 412)} / 412</span>
              </div>
              <div style={{ height: 5, borderRadius: 3, background: "var(--bg-muted)", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${scanP * 100}%`, background: "var(--brand-primary)", borderRadius: 3 }} />
              </div>
            </div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", opacity: doneP }}>3 findings · ranked by revenue impact</div>
            {CT_FINDINGS.map((f, i) => {
              const fp = ctSnap(p, 0.44 + i * 0.13, 0.10);
              const st = CT_STOCK_TONE[f.tone];
              return (
                <div key={f.rank} style={{ opacity: fp, transform: `translateY(${(1 - fp) * 7}px)`, display: "grid", gridTemplateColumns: "26px 1fr auto", gap: 11, alignItems: "center", borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "11px 14px" }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--text-muted)" }}>#{f.rank}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{f.kind}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.desc}</div>
                  </div>
                  <span style={{ borderRadius: 999, border: `1px solid ${st.bd}`, background: st.bg, color: st.col, padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, whiteSpace: "nowrap" }}>{f.impact}</span>
                </div>
              );
            })}
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={4} show={ctSnap(p, 0.02)} title="The audit keeps it honest." text="Aliases decay; stock drifts; demand moves. Once a week the gap between your chats and your catalog becomes a ranked list." />
    </>
  );
}

/* ================================================================
   Scene 5 — Wanted, but out of stock
   Verb: flag. Finding #1 expands — the chain people still ask for.
   ================================================================ */
function CtSceneStockout({ p }) {
  const barP = ctEase(ctSt(p, 0.30, 0.62));
  const days = [2, 1, 0, 1, 2, 1]; // asks per day while out of stock
  return (
    <>
      <DeviceFrame label="Audit — finding #1" url="app.sellthinker.com/catalog/audit/1">
        <div style={{ height: 452, padding: "16px 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ opacity: ctSnap(p, 0.04), display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ borderRadius: 999, border: "1px solid oklch(0.84 0.10 22)", background: "oklch(0.96 0.06 22)", color: "oklch(0.46 0.18 22)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600 }}>FINDING #1 · ₹9.4K AT RISK</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Stockout, still wanted</span>
          </div>
          <CtSkuRow sku={CT_SKUS[2]} op={ctSnap(p, 0.10)} highlight />
          {/* demand-while-out chart */}
          <div style={{ opacity: ctSnap(p, 0.24), borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "12px 14px" }}>
            <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginBottom: 8 }}>Chats asking for it — <b style={{ color: "var(--text-primary)" }}>while it's been out of stock</b></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8, height: 64, alignItems: "end" }}>
              {days.map((d, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: "100%", height: `${Math.max(4, barP * d * 26)}px`, borderRadius: "3px 3px 0 0", background: d > 0 ? "oklch(0.62 0.16 22)" : "var(--bg-muted)" }} />
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 8.5, color: "var(--text-muted)" }}>{["Tu", "We", "Th", "Fr", "Sa", "Su"][i]}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: "oklch(0.46 0.18 22)", fontWeight: 500, opacity: ctSnap(p, 0.58) }}>7 buyers asked. 7 got "sorry, out of stock." Each one was a sale you'd already earned.</div>
          </div>
          {/* actions */}
          <div style={{ marginTop: "auto", display: "flex", gap: 8, opacity: ctSnap(p, 0.72) }}>
            <span style={{ flex: 1, borderRadius: "var(--r-md)", border: "1px solid color-mix(in oklab, var(--brand-primary) 35%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 7%, transparent)", padding: "9px 13px", fontSize: 12, fontWeight: 600, color: "var(--brand-primary)", textAlign: "center" }}>Mark restocking · auto-answer "back Friday"</span>
            <span style={{ flex: 1, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "9px 13px", fontSize: 12, color: "var(--text-secondary)", textAlign: "center" }}>Retire SKU · stop suggesting it</span>
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={5} show={ctSnap(p, 0.02)} title="Stockouts stop being silent." text="The chain went out of stock — the asking didn't stop. Restock it, or stop paying for the 'sorry' replies." />
    </>
  );
}

/* ================================================================
   Scene 6 — Demand with no SKU
   Verb: reveal. Nine chats asked for sage green. You don't stock it.
   ================================================================ */
function CtSceneDemand({ p }) {
  const quotes = [
    { who: "@tanvi.closet", q: "do you have this in sage green?" },
    { who: "@ritu.style", q: "any green co-ords coming?" },
    { who: "@mira.wears", q: "sage!! please tell me you're doing sage 🥹" },
  ];
  return (
    <>
      <DeviceFrame label="Audit — finding #2" url="app.sellthinker.com/catalog/audit/2">
        <div style={{ height: 452, padding: "16px 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ opacity: ctSnap(p, 0.04), display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ borderRadius: 999, border: "1px solid oklch(0.84 0.09 60)", background: "oklch(0.97 0.04 60)", color: "oklch(0.46 0.15 60)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600 }}>FINDING #2 · ₹8.1K UNTAPPED</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Demand with no SKU</span>
          </div>
          {/* the cluster */}
          <div style={{ opacity: ctSnap(p, 0.12), display: "flex", alignItems: "center", gap: 13, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "13px 15px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "linear-gradient(135deg, oklch(0.88 0.06 150), oklch(0.74 0.09 155))", flexShrink: 0, display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 17, fontWeight: 800, color: "oklch(0.34 0.10 155)" }}>?</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "var(--f-display)", letterSpacing: "-0.01em" }}>"sage green" · no matching SKU</div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>9 chats this month — clustered because it's a pattern, not a one-off</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 24, fontWeight: 700, lineHeight: 1, color: "oklch(0.46 0.15 60)" }}>9</div>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginTop: 3 }}>chats asked</div>
            </div>
          </div>
          {/* receipts */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", opacity: ctSnap(p, 0.26) }}>Straight from the chats</div>
            {quotes.map((q, i) => {
              const qp = ctSnap(p, 0.32 + i * 0.13, 0.09);
              return (
                <div key={q.who} style={{ opacity: qp, transform: `translateX(${(1 - qp) * -10}px)`, display: "flex", alignItems: "center", gap: 10, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: "8px 12px" }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)", flexShrink: 0 }}>{q.who}</span>
                  <span style={{ fontSize: 12, fontStyle: "italic", color: "var(--text-primary)" }}>"{q.q}"</span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "auto", opacity: ctSnap(p, 0.78), borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "10px 13px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 13 }}>✦</span>
            <span style={{ fontSize: 12.5, lineHeight: 1.5 }}>Add a sage colourway to the next buying run? At your average basket, that's <b>₹8.1k</b> already asked for.</span>
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={6} show={ctSnap(p, 0.02)} title="Lost revenue becomes a decision." text="You can't stock what you don't know they want. Nine receipts say sage green — your next buying run just got data." />
    </>
  );
}

/* ================================================================
   Scene 7 — One-click fix
   Verb: act. Approvals land; catalog health climbs. Nothing automatic.
   ================================================================ */
function CtSceneFix({ p }) {
  const fixes = [
    { label: "Alias added", detail: '"the reel set" → Ivory chiffon co-ord', at: 0.10 },
    { label: "Marked restocking", detail: "Gold layered chain · auto-answer 'back Friday'", at: 0.26 },
    { label: "Rename approved", detail: "'Coordinate set' → 'Co-ord set' on 2 SKUs", at: 0.42 },
  ];
  const ringStart = 0.56;
  const ringP = ctEase(ctSt(p, ringStart, 0.86));
  const health = Math.round(72 + ringP * 19);
  const CIRC = 2 * Math.PI * 30;
  return (
    <>
      <DeviceFrame label="Audit — apply fixes" url="app.sellthinker.com/catalog/audit/apply">
        <div style={{ height: 452, padding: "16px 20px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 18, overflow: "hidden" }}>
          {/* approvals column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", opacity: ctSnap(p, 0.02) }}>This week's fixes · each one approved by you</div>
            {fixes.map((f, i) => {
              const fp = ctSnap(p, f.at, 0.08);
              const done = ctSnap(p, f.at + 0.07, 0.05);
              return (
                <div key={f.label} style={{ opacity: fp, transform: `translateY(${(1 - fp) * 7}px)`, display: "flex", alignItems: "center", gap: 11, borderRadius: "var(--r-md)", border: `1px solid ${done > 0.5 ? "oklch(0.80 0.10 152)" : "var(--border-subtle)"}`, background: done > 0.5 ? "oklch(0.97 0.04 152)" : "var(--bg-surface)", padding: "11px 13px", transition: "all 300ms" }}>
                  <span style={{ width: 24, height: 24, borderRadius: "50%", background: done > 0.5 ? "oklch(0.55 0.14 152)" : "var(--bg-surface-2)", color: done > 0.5 ? "white" : "var(--text-muted)", display: "grid", placeItems: "center", fontSize: 11, flexShrink: 0, transition: "all 300ms" }}>{done > 0.5 ? "✓" : "·"}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{f.label}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>{f.detail}</div>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: "auto", opacity: ctSnap(p, 0.84), fontSize: 11.5, color: "var(--text-muted)", lineHeight: 1.55 }}>
              Never auto-renamed, never auto-replied. Suggestions wait for your click — then everything downstream (search, scoring, recovery openings) gets sharper.
            </div>
          </div>
          {/* health column */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, borderRadius: "var(--r-lg)", border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 40%, transparent)", padding: 18 }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>Catalog health</div>
            <div style={{ position: "relative", width: 96, height: 96 }}>
              <svg width="96" height="96" viewBox="0 0 76 76" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="38" cy="38" r="30" fill="none" stroke="var(--bg-muted)" strokeWidth="6" />
                <circle cx="38" cy="38" r="30" fill="none" stroke="oklch(0.55 0.14 152)" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${(health / 100) * CIRC} ${CIRC}`} />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "oklch(0.40 0.13 152)" }}>{health}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: ringP }}>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--text-muted)" }}>72</span>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>→</span>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700, color: "oklch(0.40 0.13 152)" }}>91</span>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>· this week</span>
            </div>
            <div style={{ fontSize: 10.5, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5, opacity: ctSnap(p, 0.80) }}>Aliases fresh · stock honest<br />demand heard</div>
          </div>
        </div>
      </DeviceFrame>
      <CtNarration step={7} show={ctSnap(p, 0.02)} title="Three clicks, sharper everywhere." text="The loop closes: chats teach the catalog, the audit catches the drift, you approve the fixes. Repeat weekly." />
    </>
  );
}

/* ---- Demo assembly ---- */
function ProductCatalogDemo() {
  const scenes = [
    { id: "speak",    label: "Speak buyer",        duration: 9000,  render: p => <CtSceneSpeak p={p} />,    callout: { title: "Your catalog, in their words",  body: "'The ivory one' finds the SKU in one step. Learned from 14 past chats — not typed in by you.",      position: "tr", tone: "primary" } },
    { id: "learn",    label: "Alias learned",      duration: 9500,  render: p => <CtSceneLearn p={p} />,    callout: { title: "You approve, it remembers",     body: "New buyer phrases queue for a 30-second weekly review. High-confidence matches can auto-confirm.",    position: "br", tone: "violet"  } },
    { id: "stock",    label: "Stock-aware",        duration: 9000,  render: p => <CtSceneStock p={p} />,    callout: { title: "Flagged before you promise",    body: "A 2-left piece never gets quoted as 'available'. The reply mentions it — scarcity closes for you.",   position: "tr", tone: "warm"    } },
    { id: "audit",    label: "The weekly audit",   duration: 10000, render: p => <CtSceneAudit p={p} />,    callout: { title: "Chats vs catalog, weekly",      body: "412 chats compared against 34 SKUs. Three findings, ranked by what they're costing you.",             position: "br", tone: "primary" } },
    { id: "stockout", label: "Still wanted",       duration: 9000,  render: p => <CtSceneStockout p={p} />, callout: { title: "The silent stockout",           body: "Out of stock six days — seven buyers asked anyway. That's ₹9.4k of demand you already earned.",       position: "tr", tone: "hot"     } },
    { id: "demand",   label: "Demand, no SKU",     duration: 9000,  render: p => <CtSceneDemand p={p} />,   callout: { title: "Your buyers write the buy-list", body: "Nine chats asked for sage green. The audit clusters them into a buying decision, receipts included.", position: "tr", tone: "warm"    } },
    { id: "fix",      label: "One-click fix",      duration: 9500,  render: p => <CtSceneFix p={p} />,      callout: { title: "Suggestions, never auto-edits", body: "Every fix waits for your click. Approve three, and search, scoring, and recovery all get sharper.",    position: "br", tone: "green"   } },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`@keyframes ct-blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </>
  );
}

Object.assign(window, { ProductCatalogDemo });
