/* global React, SceneRunner, DeviceFrame */
/* CrmSyncDemo — your sheet all week, one summary every Monday
   Arc: Connect → Map → Live sync → Both ways → Monday lands → Change next week
   Cast: Aanya's store syncing to "Orders & Leads" Google Sheet. */

function csSt(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
function csEase(t) { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); }
function csType(s, p) { return s.slice(0, Math.ceil(s.length * Math.max(0, Math.min(1, p)))); }
function csSnap(p, at, len = 0.06) { return csEase(csSt(p, at, at + len)); }

const CS_GREEN = { col: "oklch(0.40 0.14 152)", bg: "oklch(0.96 0.06 152)", bd: "oklch(0.80 0.10 152)" };

/* ---- narration strip ---- */
function CsNarration({ step, total = 6, title, text, show = 1 }) {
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

/* ---- mini sheet ---- */
const CS_COLS = ["Name", "Channel", "Stage", "Score", "Value"];
const CS_ROWS = [
  ["Reema K.", "WhatsApp", "Closed", "94", "₹3,200"],
  ["Anita S.", "Instagram", "Ready to close", "88", "₹2,450"],
  ["John G.", "WhatsApp", "Recovered", "74", "₹2,950"],
  ["Priya M.", "Instagram", "Action needed", "71", "—"],
];

function CsSheet({ rows = CS_ROWS, rowOps = [], flashCell, editCell, title = "Orders & Leads · Google Sheets" }) {
  return (
    <div style={{ borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid var(--border-subtle)", background: "oklch(0.97 0.02 152)", padding: "7px 12px" }}>
        <span style={{ width: 16, height: 16, borderRadius: 4, background: "oklch(0.55 0.14 152)", display: "grid", placeItems: "center", color: "white", fontSize: 9, fontWeight: 700 }}>S</span>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: "oklch(0.32 0.10 152)" }}>{title}</span>
        <span style={{ marginLeft: "auto", fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>live</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "28px repeat(5, 1fr)", fontSize: 10.5 }}>
        <div style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border-subtle)" }} />
        {CS_COLS.map((c, i) => (
          <div key={c} style={{ padding: "5px 8px", fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-muted)", background: "var(--bg-muted)", borderBottom: "1px solid var(--border-subtle)", borderLeft: "1px solid var(--border-subtle)" }}>{String.fromCharCode(65 + i)} · {c}</div>
        ))}
        {rows.map((r, ri) => {
          const op = rowOps[ri] !== undefined ? rowOps[ri] : 1;
          return (
            <React.Fragment key={ri}>
              <div style={{ opacity: op, padding: "6px 8px", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--text-muted)", background: "var(--bg-muted)", borderBottom: "1px solid var(--border-subtle)" }}>{ri + 2}</div>
              {r.map((cell, ci) => {
                const isFlash = flashCell && flashCell[0] === ri && op > 0.3;
                const isEdit = editCell && editCell.row === ri && editCell.col === ci;
                return (
                  <div key={ci} style={{ opacity: op, transform: `translateY(${(1 - op) * 5}px)`, padding: "6px 8px", borderBottom: "1px solid var(--border-subtle)", borderLeft: "1px solid var(--border-subtle)", background: isEdit ? "oklch(0.96 0.05 60)" : isFlash ? "color-mix(in oklab, oklch(0.55 0.14 152) 9%, transparent)" : "transparent", outline: isEdit ? "2px solid oklch(0.62 0.16 60)" : "none", outlineOffset: -2, fontWeight: ci === 0 ? 600 : 400, color: ci === 2 && (cell === "Closed" || cell === "Recovered") ? CS_GREEN.col : "var(--text-primary)", transition: "background 400ms" }}>
                    {isEdit ? editCell.value : cell}
                  </div>
                );
              })}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

/* ================================================================
   Scene 1 — Connect
   Verb: plug in. Your sheet, not our CRM.
   ================================================================ */
function CsSceneConnect({ p }) {
  const targets = [
    { name: "Google Sheets", sub: "The one your accountant already opens", icon: "S", iconBg: "oklch(0.55 0.14 152)", pick: true },
    { name: "Airtable", sub: "Bases, views, your existing setup", icon: "A", iconBg: "oklch(0.62 0.16 50)" },
    { name: "Notion", sub: "Beta — databases as destinations", icon: "N", iconBg: "oklch(0.30 0.02 270)" },
  ];
  const clickP = csSnap(p, 0.42, 0.06);
  const doneP = csSnap(p, 0.56, 0.08);
  return (
    <>
      <DeviceFrame label="CRM sync — connect" url="app.sellthinker.com/sync">
        <div style={{ height: 452, padding: "18px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ opacity: csSnap(p, 0.03) }}>
            <div style={{ fontFamily: "var(--f-display)", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>Where does your business already live?</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>SellThinker pushes into your system — it doesn't ask you to move.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {targets.map((t, i) => {
              const tp = csSnap(p, 0.10 + i * 0.08, 0.08);
              const picked = t.pick && clickP > 0.5;
              return (
                <div key={t.name} style={{ opacity: tp, transform: `translateY(${(1 - tp) * 7}px)`, display: "flex", alignItems: "center", gap: 12, borderRadius: "var(--r-md)", border: `1px solid ${picked ? CS_GREEN.bd : "var(--border-subtle)"}`, background: picked ? "oklch(0.98 0.02 152)" : "var(--bg-surface)", padding: "13px 15px", transition: "all 300ms" }}>
                  <span style={{ width: 34, height: 34, borderRadius: 8, background: t.iconBg, color: "white", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{t.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.sub}</div>
                  </div>
                  <span style={{ borderRadius: 999, padding: "6px 14px", fontSize: 11.5, fontWeight: 600, border: picked ? "none" : "1px solid var(--border-subtle)", background: picked ? "oklch(0.55 0.14 152)" : "var(--bg-surface-2)", color: picked ? "white" : "var(--text-secondary)", transition: "all 300ms" }}>{picked ? "✓ Connected" : "Connect"}</span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "auto", opacity: doneP, display: "flex", justifyContent: "center" }}>
            <span style={{ borderRadius: 999, border: `1px solid ${CS_GREEN.bd}`, background: CS_GREEN.bg, color: CS_GREEN.col, padding: "7px 18px", fontSize: 12, fontWeight: 500 }}>"Orders &amp; Leads" connected · formulas, tabs and formatting untouched</span>
          </div>
        </div>
      </DeviceFrame>
      <CsNarration step={1} show={csSnap(p, 0.02)} title="Your system, not a new one." text="One-click auth into the sheet you already trust. No migration weekend, no 47-column firehose." />
    </>
  );
}

/* ================================================================
   Scene 2 — Map
   Verb: aim. SellThinker fields land on your columns.
   ================================================================ */
function CsSceneMap({ p }) {
  const fields = ["Name", "Channel", "Stage", "Score", "Value"];
  return (
    <>
      <DeviceFrame label="CRM sync — field mapping" url="app.sellthinker.com/sync/map">
        <div style={{ height: 452, padding: "18px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
          <div style={{ opacity: csSnap(p, 0.03) }}>
            <div style={{ fontFamily: "var(--f-display)", fontSize: 15, fontWeight: 700 }}>Pick what lands where</div>
            <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>Only the columns you choose. Everything else in your sheet stays yours.</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr", gap: 8, alignItems: "stretch" }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>SellThinker fields</div>
            <div />
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", textAlign: "right" }}>Your columns</div>
            {fields.map((f, i) => {
              const lp = csSnap(p, 0.08 + i * 0.05, 0.07);
              const flyP = csEase(csSt(p, 0.30 + i * 0.10, 0.42 + i * 0.10));
              return (
                <React.Fragment key={f}>
                  <div style={{ opacity: lp, display: "flex", alignItems: "center", gap: 8, borderRadius: "var(--r-sm)", border: "1px solid color-mix(in oklab, var(--brand-primary) 30%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 6%, transparent)", padding: "8px 12px", fontSize: 12, fontWeight: 600, color: "var(--brand-primary)" }}>
                    <span style={{ fontSize: 10, opacity: 0.6 }}>⠿</span>{f}
                  </div>
                  <div style={{ display: "grid", placeItems: "center" }}>
                    <div style={{ width: `${flyP * 100}%`, height: 2, borderRadius: 2, background: flyP > 0.95 ? "oklch(0.55 0.14 152)" : "var(--brand-primary)", justifySelf: "start", transition: "background 200ms" }} />
                  </div>
                  <div style={{ opacity: lp, display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "var(--r-sm)", border: `1px solid ${flyP > 0.95 ? CS_GREEN.bd : "var(--border-subtle)"}`, background: flyP > 0.95 ? "oklch(0.98 0.02 152)" : "var(--bg-surface)", padding: "8px 12px", fontSize: 12, transition: "all 250ms" }}>
                    <span style={{ fontFamily: "var(--f-mono)", color: "var(--text-muted)" }}>Col {String.fromCharCode(65 + i)}</span>
                    {flyP > 0.95 && <span style={{ color: CS_GREEN.col, fontWeight: 600, fontSize: 11 }}>✓ {f}</span>}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
          <div style={{ marginTop: "auto", opacity: csSnap(p, 0.86), display: "flex", justifyContent: "flex-end", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Saved as a template — edit anytime</span>
            <span style={{ borderRadius: 999, padding: "7px 16px", background: "var(--brand-primary)", color: "var(--text-on-brand)", fontSize: 12, fontWeight: 600 }}>Start syncing</span>
          </div>
        </div>
      </DeviceFrame>
      <CsNarration step={2} show={csSnap(p, 0.02)} title="Field-mapped, not dumped." text="Drag five fields onto five columns. Your formulas and formatting never get touched." />
    </>
  );
}

/* ================================================================
   Scene 3 — Live sync
   Verb: stream. A close lands in the sheet four seconds later.
   ================================================================ */
function CsSceneLive({ p }) {
  const eventP = csSnap(p, 0.06, 0.08);
  const travelP = csEase(csSt(p, 0.30, 0.55));
  const landP = csSnap(p, 0.56, 0.08);
  const timerP = csSnap(p, 0.70, 0.08);
  const rowOps = [landP, 1, 1, 1];
  return (
    <>
      <DeviceFrame label="CRM sync — live" url="app.sellthinker.com/sync/activity">
        <div style={{ height: 452, padding: "16px 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden", position: "relative" }}>
          {/* chat event */}
          <div style={{ opacity: eventP, transform: `translateY(${(1 - eventP) * 7}px)` }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 6 }}>Just happened in the inbox</div>
            <div style={{ display: "flex", alignItems: "center", gap: 11, borderRadius: "var(--r-md)", border: `1px solid ${CS_GREEN.bd}`, background: CS_GREEN.bg, padding: "11px 14px" }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: "oklch(0.55 0.14 152)", color: "white", display: "grid", placeItems: "center", fontSize: 12, flexShrink: 0 }}>✓</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: CS_GREEN.col }}>Reema K. paid — chat closed</div>
                <div style={{ fontSize: 11, color: "oklch(0.42 0.10 152)", marginTop: 1 }}>WhatsApp · ₹3,200 · stage flipped to Closed</div>
              </div>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "oklch(0.42 0.10 152)" }}>9:14 AM</span>
            </div>
          </div>
          {/* traveling row chip */}
          {travelP > 0.01 && travelP < 0.99 && (
            <div style={{ position: "absolute", left: "50%", top: `${118 + travelP * 130}px`, transform: `translateX(-50%) scale(${1 - travelP * 0.15})`, zIndex: 10, opacity: Math.min(1, (1 - travelP) * 4 + 0.4) }}>
              <span style={{ display: "inline-flex", gap: 8, borderRadius: 999, border: "1px solid color-mix(in oklab, var(--brand-primary) 35%, transparent)", background: "var(--bg-surface)", boxShadow: "0 8px 24px -6px oklch(0 0 0 / 0.25)", padding: "6px 14px", fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-secondary)" }}>
                Reema K. · WhatsApp · Closed · 94 · ₹3,200
              </span>
            </div>
          )}
          <div style={{ textAlign: "center", opacity: eventP * 0.8 }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>↓ syncs without you touching anything</span>
          </div>
          <CsSheet rows={CS_ROWS} rowOps={rowOps} flashCell={landP > 0.3 && p < 0.86 ? [0] : null} />
          <div style={{ marginTop: "auto", opacity: timerP, display: "flex", justifyContent: "center" }}>
            <span style={{ borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "6px 16px", fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--text-secondary)" }}>chat event → sheet row · <b style={{ color: CS_GREEN.col }}>4.1s</b></span>
          </div>
        </div>
      </DeviceFrame>
      <CsNarration step={3} show={csSnap(p, 0.02)} title="Live means live." text="Reema pays at 9:14. Her row is in your sheet at 9:14:04. No exports, no Sunday-night copy-paste." />
    </>
  );
}

/* ================================================================
   Scene 4 — Both ways
   Verb: reflect. Edit the sheet; SellThinker follows.
   ================================================================ */
function CsSceneBothWays({ p }) {
  const editP = csSnap(p, 0.16, 0.10);
  const savedP = csSnap(p, 0.40, 0.06);
  const reflectP = csSnap(p, 0.58, 0.10);
  const rows = [
    ["Reema K.", "WhatsApp", "Closed", "94", "₹3,200"],
    ["Anita S.", "Instagram", savedP > 0.5 ? "Closed" : "Ready to close", "88", "₹2,450"],
    ["John G.", "WhatsApp", "Recovered", "74", "₹2,950"],
  ];
  return (
    <>
      <DeviceFrame label="CRM sync — bi-directional" url="app.sellthinker.com/sync/activity">
        <div style={{ height: 452, padding: "16px 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ opacity: csSnap(p, 0.03), fontFamily: "var(--f-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>You close Anita's sale offline · then mark it in the sheet</div>
          <CsSheet rows={rows} editCell={editP > 0.5 && savedP < 0.5 ? { row: 1, col: 2, value: "Closed▍" } : null} flashCell={savedP > 0.5 && p < 0.7 ? [1] : null} />
          {/* reflection into SellThinker */}
          <div style={{ opacity: reflectP, transform: `translateY(${(1 - reflectP) * 8}px)` }}>
            <div style={{ textAlign: "center", marginBottom: 8 }}>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>↓ reflected back into SellThinker</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 11, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "11px 14px" }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--bg-surface-2)", display: "grid", placeItems: "center", fontFamily: "var(--f-display)", fontSize: 10, fontWeight: 700, color: "var(--text-muted)", flexShrink: 0 }}>AS</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Anita S.</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Instagram · asking about the linen co-ord</div>
              </div>
              <span style={{ borderRadius: 999, border: `1px solid ${reflectP > 0.8 ? CS_GREEN.bd : "var(--border-subtle)"}`, background: reflectP > 0.8 ? CS_GREEN.bg : "var(--bg-surface-2)", color: reflectP > 0.8 ? CS_GREEN.col : "var(--text-muted)", padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, transition: "all 350ms" }}>{reflectP > 0.8 ? "● Closed" : "● Ready to close"}</span>
            </div>
          </div>
          <div style={{ marginTop: "auto", opacity: csSnap(p, 0.82), display: "flex", justifyContent: "center" }}>
            <span style={{ borderRadius: 999, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "6px 16px", fontSize: 11.5, color: "var(--text-secondary)" }}>No reconciliation games — one truth, both places.</span>
          </div>
        </div>
      </DeviceFrame>
      <CsNarration step={4} show={csSnap(p, 0.02)} title="Bi-directional where it matters." text="Mark it closed in the sheet, SellThinker's stage follows. Whichever surface you're in, it's true." />
    </>
  );
}

/* ================================================================
   Scene 5 — Monday lands
   Verb: read back. The week, bucketed into outcomes.
   ================================================================ */
function CsSceneMonday({ p }) {
  const bars = [42, 64, 71, 28, 82, 49, 36];
  const stats = [
    { n: "23", label: "Closed", col: CS_GREEN.col },
    { n: "11", label: "Leaked", col: "oklch(0.50 0.18 22)" },
    { n: "7", label: "Recovered", col: "var(--brand-primary)" },
    { n: "₹61k", label: "Est. closed", col: CS_GREEN.col },
  ];
  const barP = csEase(csSt(p, 0.30, 0.60));
  const diagP = csSnap(p, 0.62, 0.08);
  const typedDiag = csType("Wednesday lost 11 warm chats to slow reply time — your worst day, and it's fixable.", csSt(p, 0.66, 0.94));
  return (
    <>
      <DeviceFrame label="The Monday summary" url="app.sellthinker.com/reports/monday">
        <div style={{ height: 452, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "11px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
            <div>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 600 }}>Monday, 7:00 AM</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Your week, read back · also in your email</div>
            </div>
            <span style={{ borderRadius: 999, border: `1px solid ${CS_GREEN.bd}`, background: CS_GREEN.bg, padding: "3px 10px", fontFamily: "var(--f-mono)", fontSize: 10.5, fontWeight: 600, color: CS_GREEN.col }}>Outcomes, not events</span>
          </div>
          <div style={{ padding: "14px 20px", display: "flex", flexDirection: "column", gap: 13, flex: 1, overflow: "hidden" }}>
            <div style={{ display: "flex", gap: 10 }}>
              {stats.map((s, i) => {
                const sp = csSnap(p, 0.04 + i * 0.06, 0.08);
                return (
                  <div key={s.label} style={{ flex: 1, opacity: sp, transform: `translateY(${(1 - sp) * 6}px)`, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "11px 13px" }}>
                    <div style={{ fontFamily: "var(--f-display)", fontSize: 23, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1, color: s.col }}>{s.n}</div>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginTop: 5 }}>{s.label}</div>
                  </div>
                );
              })}
            </div>
            {/* closes by day */}
            <div style={{ borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "12px 14px", opacity: csSnap(p, 0.26) }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>Closes by day · Mon–Sun</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 7, height: 74, alignItems: "end" }}>
                {bars.map((h, i) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: "100%", height: `${Math.max(3, barP * h * 0.62)}px`, borderRadius: "3px 3px 0 0", background: i === 3 ? "oklch(0.62 0.16 22)" : "linear-gradient(to top, var(--brand-primary), var(--brand-primary-hover))" }} />
                    <span style={{ fontFamily: "var(--f-mono)", fontSize: 8.5, color: i === 3 ? "oklch(0.50 0.18 22)" : "var(--text-muted)", fontWeight: i === 3 ? 700 : 400 }}>{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* diagnosis */}
            <div style={{ marginTop: "auto", opacity: diagP, transform: `translateY(${(1 - diagP) * 6}px)` }}>
              <div style={{ borderRadius: "var(--r-md)", border: "1px dashed color-mix(in oklab, var(--brand-primary) 40%, transparent)", background: "color-mix(in oklab, var(--brand-primary) 5%, transparent)", padding: "10px 13px", fontSize: 12.5, lineHeight: 1.55 }}>
                ✦ {typedDiag}
                {p > 0.64 && p < 0.96 && <span style={{ animation: "cs-blink 0.7s infinite" }}>▍</span>}
              </div>
            </div>
          </div>
        </div>
      </DeviceFrame>
      <CsNarration step={5} show={csSnap(p, 0.02)} title="One summary worth opening." text="Closes, leaks, recoveries — and a diagnosis, not just a chart. Built for the operator, not the investor." />
    </>
  );
}

/* ================================================================
   Scene 6 — Change next week
   Verb: act. Three things to try — tested against next Monday.
   ================================================================ */
function CsSceneNextWeek({ p }) {
  const tries = [
    { t: "Set a midday reply pass on Wednesdays", d: "Your 11 leaked chats all went quiet between 12–3 PM.", at: 0.10 },
    { t: "Lead with the co-ord set this week", d: "Highest close rate of anything you sell right now — 41%.", at: 0.30 },
    { t: "Nudge the 4 leads sitting in Recovery", d: "All still inside their window. Worth ₹9.8k together.", at: 0.50 },
  ];
  const footP = csSnap(p, 0.78, 0.08);
  return (
    <>
      <DeviceFrame label="The Monday summary — what to try" url="app.sellthinker.com/reports/monday#next">
        <div style={{ height: 452, padding: "18px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ opacity: csSnap(p, 0.03) }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-primary)", marginBottom: 5 }}>✦ Three things to try this week</div>
            <div style={{ fontFamily: "var(--f-display)", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>Small moves. Tested against next Monday.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {tries.map((t, i) => {
              const tp = csSnap(p, t.at, 0.10);
              return (
                <div key={t.t} style={{ opacity: tp, transform: `translateY(${(1 - tp) * 8}px)`, display: "flex", gap: 12, borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "13px 15px" }}>
                  <span style={{ fontFamily: "var(--f-display)", fontSize: 22, fontWeight: 800, lineHeight: 1, color: "color-mix(in oklab, var(--brand-primary) 30%, transparent)", flexShrink: 0 }}>{i + 1}</span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{t.t}</div>
                    <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 3, lineHeight: 1.5 }}>{t.d}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "auto", opacity: footP, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, borderTop: "1px solid var(--border-subtle)", paddingTop: 12 }}>
            <span style={{ fontSize: 11.5, color: "var(--text-muted)", lineHeight: 1.5 }}>Every suggestion is something <b>you</b> do — SellThinker never sends anything for you.</span>
            <span style={{ borderRadius: 999, padding: "7px 16px", background: "var(--brand-primary)", color: "var(--text-on-brand)", fontSize: 12, fontWeight: 600, flexShrink: 0 }}>See you next Monday</span>
          </div>
        </div>
      </DeviceFrame>
      <CsNarration step={6} show={csSnap(p, 0.02)} title="The loop, weekly." text="Decisions get tested against next Monday's numbers, not gut feel. That's the whole reporting surface." />
    </>
  );
}

/* ---- Demo assembly ---- */
function CrmSyncDemo() {
  const scenes = [
    { id: "connect", label: "Connect",          duration: 8000,  render: p => <CsSceneConnect p={p} />,  callout: { title: "Your sheet, not our CRM",     body: "Google Sheets, Airtable, Notion. The tools you already pay nothing for.",                       position: "tr", tone: "primary" } },
    { id: "map",     label: "Map fields",       duration: 9500,  render: p => <CsSceneMap p={p} />,      callout: { title: "Only what you choose",        body: "Five fields onto five columns. Formulas, tabs and formatting stay untouched.",                  position: "br", tone: "violet"  } },
    { id: "live",    label: "Live sync",        duration: 9500,  render: p => <CsSceneLive p={p} />,     callout: { title: "Four seconds, median",        body: "A chat closes; the row lands. Your reporting and accountant workflow keep working.",            position: "tr", tone: "green"   } },
    { id: "both",    label: "Both ways",        duration: 8500,  render: p => <CsSceneBothWays p={p} />, callout: { title: "Edit there, true here",       body: "Mark 'closed' in the sheet and SellThinker reflects it. No reconciliation games.",              position: "tr", tone: "warm"    } },
    { id: "monday",  label: "Monday lands",     duration: 11000, render: p => <CsSceneMonday p={p} />,   callout: { title: "The week reads itself back",  body: "Closes, leaks, recoveries — plus the diagnosis. 'Wednesday leaked 11 warm chats' is actionable.", position: "br", tone: "primary" } },
    { id: "next",    label: "Change next week", duration: 8500,  render: p => <CsSceneNextWeek p={p} />, callout: { title: "Outcomes drive behaviour",    body: "Three concrete things to try, each tested against next Monday's numbers.",                      position: "tr", tone: "green"   } },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`@keyframes cs-blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </>
  );
}

Object.assign(window, { CrmSyncDemo });
