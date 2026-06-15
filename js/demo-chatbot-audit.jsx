/* global React, DeviceFrame, SceneRunner, Icon */
/* ============================================================
   SellThinker — Chatbot Audit demo (~25s, 7 beats)
   1 Stream  · reads your real chats
   2 Scan    · flags four leak types, then holds them lit
   3 Tally   · counts them up, then holds the numbers
   4 Reveal  · the one number — with the breakdown beside it
   5 Moment  · the seller is nudged at the exact moment (desktop)
   6 Saves   · three live saves, shown together
   7 Proof   · before / after the first 30 days
   Pacing rule: entrances are quick; each beat then HOLDS its
   readable end-state so the value can be digested. A docked
   caption strip (never overlapping the UI) carries the "so what".
   ============================================================ */
const { useState: useCbaS } = React;

/* ---- motion helpers ---- */
const cbaEase = (t) => t * t * (3 - 2 * t);
const cbaSt = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));

/* ---- optional sound (module-scoped, lazily created on user gesture) ---- */
let cbaAC = null;
let cbaSoundOn = false;
const cbaLast = {};            // last tallied value per leak (tick on increase)
let cbaPingSeller = false;     // notification ping latch
let cbaPingPaid = false;       // payment ping latch
function cbaAudio() {
  if (!cbaAC) { try { cbaAC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { cbaAC = null; } }
  return cbaAC;
}
function cbaBeep(freq, dur, vol, type = "sine") {
  if (!cbaSoundOn) return;
  const ac = cbaAudio(); if (!ac) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    o.connect(g); g.connect(ac.destination);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.start(now); o.stop(now + dur + 0.02);
  } catch (e) { /* no-op */ }
}
const cbaTick = () => cbaBeep(760 + Math.random() * 90, 0.05, 0.05, "triangle");
const cbaPing = () => { cbaBeep(1245, 0.16, 0.06); setTimeout(() => cbaBeep(1660, 0.18, 0.05), 90); };

/* ---- the four leak types surfaced live (all six live in the scorecard) ---- */
const CBA_LEAKS = [
  { key: "payment",  label: "No payment link", short: "Buyer said yes — no link sent",  tally: "ready to pay · no link",   count: 8,  impact: 1520, color: "var(--state-payment)",  glyph: "$" },
  { key: "intent",   label: "Intent missed",   short: "Buying signal → generic reply",   tally: "buying signals missed",    count: 19, impact: 1330, color: "oklch(0.52 0.14 65)",   icon: "alert" },
  { key: "recovery", label: "Recovery",        short: "Went cold 3 days — no follow-up",  tally: "went cold · no follow-up", count: 14, impact: 840,  color: "var(--state-recovery)", icon: "msg" },
  { key: "response", label: "Response time",   short: "Buyer waited 6h for a reply",      tally: "slow replies",             count: 12, impact: 420,  color: "var(--state-cold)",     icon: "clock" },
];
const CBA_TOTAL_LEAKS = 53;
const CBA_REVENUE = 4280;
const cbaLeak = (k) => CBA_LEAKS.find(l => l.key === k);

/* ---- docked caption per beat — replaces floating callouts (no UI overlap) ---- */
const CBA_CAPTIONS = [
  { t: "Your real conversations",    b: "Every buyer chat from the last 30 days — read in seconds, no setup.", c: "var(--brand-primary)" },
  { t: "Detection, not reporting",   b: "Four leak types light up the moment the scan catches them.",          c: "var(--state-recovery)" },
  { t: "Counted, not guessed",       b: "Each leak tallied across 200 conversations — a number, not a vibe.",   c: "oklch(0.55 0.13 65)" },
  { t: "The one number that matters", b: "$4,280 slipping out every month — broken down by exactly where.",     c: "var(--state-recovery)" },
  { t: "Caught the second it matters", b: "SellThinker flags the moment a chat turns into a buyer — you approve the move.", c: "var(--brand-primary)" },
  { t: "Three live saves",           b: "Close, recover, and fix a flat reply — you approve every one.",        c: "var(--state-ready)" },
  { t: "Proof, 30 days later",       b: "Before: 19 missed payment moments. After: 18 recovered.",              c: "var(--state-ready)" },
];

/* ---- chat stream — generic, plausible, geo-neutral ---- */
const CBA_STREAM = [
  { from: "buyer",  text: "saw the floral one in your reel — still available?", time: "9:02", voice: true },
  { from: "seller", text: "yes! it's one of our bestsellers ✨", time: "9:14" },
  { from: "buyer",  text: "can I pay now? 🙌", time: "9:15", leak: "payment", voice: true },
  { from: "buyer",  text: "do you have this in medium?", time: "11:40", voice: true },
  { from: "seller", text: "thanks for reaching out! check our page 😊", time: "12:51", leak: "intent" },
  { from: "buyer",  text: "hey, is it back in stock yet?", time: "3d ago", leak: "recovery" },
  { from: "buyer",  text: "hello? are you there?", time: "6h ago", leak: "response", voice: true },
];

/* tiny voice-presence waveform on buyer bubbles (reads as audio, not a glitch) */
function CbaWave({ on }) {
  const hs = [5, 9, 6, 8];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 2, height: 10, marginLeft: 3 }}>
      {hs.map((h, i) => (
        <span key={i} style={{ width: 2.5, borderRadius: 2, background: "currentColor", opacity: 0.5, height: h, transformOrigin: "center", animation: on ? `cba-wave 0.9s ease-in-out ${i * 0.12}s infinite` : "none" }} />
      ))}
    </span>
  );
}

/* small distinct speaker icon for the sound toggle (on vs muted) */
function CbaSpeaker({ on }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" />
      {on ? <path d="M16 9.5a3.5 3.5 0 0 1 0 5" /> : <path d="M22 9.5l-4.5 5M17.5 9.5l4.5 5" />}
    </svg>
  );
}

/* ============================================================
   Beats 1–4: chat stream (left) + scanner rail (right)
   ============================================================ */
function CbaStream({ scene, t }) {
  const scanY = scene === 1 ? cbaEase(cbaSt(t, 0.04, 0.5)) : (scene > 1 ? 1 : 0);
  const flagOrder = ["payment", "intent", "recovery", "response"];
  return (
    <div style={{ position: "relative", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 9, height: "100%", overflow: "hidden", background: "color-mix(in oklab, var(--bg-surface-2) 22%, var(--bg-base))", opacity: scene >= 3 ? 0.34 : 1, transition: "opacity 600ms ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>Conversation history</span>
        <span style={{ flex: 1 }} />
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: scene === 0 ? "var(--state-ready)" : "var(--text-muted)", animation: scene === 0 ? "cba-live 1.4s ease-in-out infinite" : "none" }} />
          {scene === 0 ? "reading…" : "scanned"}
        </span>
      </div>
      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 9, flex: 1 }}>
        {scene === 1 && (
          <div style={{ position: "absolute", left: -16, right: -16, top: `calc(${scanY * 100}% - 1px)`, height: 2, zIndex: 5, pointerEvents: "none", background: "linear-gradient(90deg, transparent, color-mix(in oklab, var(--brand-primary) 80%, transparent), transparent)", boxShadow: "0 0 18px 4px color-mix(in oklab, var(--brand-primary) 35%, transparent)" }}>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 1, height: 64, background: "linear-gradient(to top, color-mix(in oklab, var(--brand-primary) 12%, transparent), transparent)" }} />
          </div>
        )}
        {CBA_STREAM.map((m, i) => {
          const appear = scene === 0 ? cbaSt(t, i * 0.06, i * 0.06 + 0.18) : 1;
          const isSeller = m.from === "seller";
          const leak = m.leak ? cbaLeak(m.leak) : null;
          const fIdx = leak ? flagOrder.indexOf(leak.key) : -1;
          const fThresh = [0.12, 0.22, 0.32, 0.42][fIdx] || 0;
          const flagOn = leak && (scene === 1 ? t > fThresh : scene >= 1 && scene < 3);
          return (
            <div key={i} style={{ position: "relative", display: "flex", justifyContent: isSeller ? "flex-end" : "flex-start", opacity: appear, transform: `translateY(${(1 - appear) * 7}px)`, transition: "opacity 400ms ease" }}>
              <div style={{
                position: "relative", maxWidth: "78%", borderRadius: 13, padding: "7px 11px", fontSize: 12, lineHeight: 1.42,
                background: isSeller ? "var(--brand-primary)" : "var(--bg-surface)",
                color: isSeller ? "var(--text-on-brand)" : "var(--text-primary)",
                border: isSeller ? "none" : "1px solid var(--border-subtle)",
                borderBottomRightRadius: isSeller ? 4 : 13, borderBottomLeftRadius: isSeller ? 13 : 4,
                boxShadow: flagOn ? `0 0 0 1.5px ${leak.color}, 0 6px 16px -8px ${leak.color}` : "none",
                transition: "box-shadow 360ms ease",
              }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {m.text}
                  {m.voice && !isSeller && <CbaWave on={scene === 0} />}
                </span>
                <span style={{ display: "block", marginTop: 2, fontSize: 9.5, opacity: 0.6, fontFamily: "var(--f-mono)" }}>{m.time}</span>
                {leak && (
                  <span style={{
                    position: "absolute", top: -9, right: isSeller ? "auto" : -8, left: isSeller ? -8 : "auto",
                    display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap",
                    borderRadius: 999, padding: "2px 8px", fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", letterSpacing: "0.02em",
                    background: `color-mix(in oklab, ${leak.color} 14%, var(--bg-surface))`,
                    border: `1px solid color-mix(in oklab, ${leak.color} 45%, transparent)`, color: leak.color,
                    opacity: flagOn ? 1 : 0, transform: flagOn ? "scale(1)" : "scale(0.6)",
                    transformOrigin: isSeller ? "left center" : "right center",
                    transition: "opacity 240ms ease, transform 320ms cubic-bezier(0.34,1.5,0.64,1)",
                  }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: leak.color }} />
                    {leak.short}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CbaLeakIcon({ leak, size = 26 }) {
  return (
    <span style={{ width: size, height: size, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", color: leak.color, background: `color-mix(in oklab, ${leak.color} 13%, transparent)`, border: `1px solid color-mix(in oklab, ${leak.color} 35%, transparent)` }}>
      {leak.glyph ? <span style={{ fontFamily: "var(--f-mono)", fontSize: 13, fontWeight: 700 }}>{leak.glyph}</span> : <Icon name={leak.icon} size={13} />}
    </span>
  );
}

function CbaRail({ scene, t }) {
  // reset tick memory at the very start of the loop
  if (scene === 0 && t < 0.04) { CBA_LEAKS.forEach(l => { cbaLast[l.key] = 0; }); }
  const tallyVal = (leak, i) => {
    if (scene < 2) return 0;
    if (scene > 2) return leak.count;
    const v = Math.round(leak.count * cbaEase(cbaSt(t, 0.04 + i * 0.05, 0.28 + i * 0.05)));
    if (v > (cbaLast[leak.key] || 0)) { cbaLast[leak.key] = v; cbaTick(); }
    return v;
  };
  const heroVal = scene >= 3 ? Math.round(CBA_REVENUE * cbaEase(cbaSt(t, 0.04, 0.36))) : 0;
  const railHead = scene <= 1 ? "Leak scan" : scene === 2 ? "Leaks tallied" : "Estimated impact";
  return (
    <div style={{ borderLeft: "1px solid var(--border-subtle)", background: "var(--bg-surface)", display: "flex", flexDirection: "column", padding: 16, minWidth: 0, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
        <span style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--brand-primary)", color: "var(--text-on-brand)", display: "grid", placeItems: "center", fontSize: 9, fontWeight: 700 }}>✦</span>
        <span style={{ fontFamily: "var(--f-display)", fontSize: 12.5, fontWeight: 700, letterSpacing: "-0.01em" }}>{railHead}</span>
        {scene <= 1 && <span style={{ marginLeft: "auto", fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)" }}>{scene === 0 ? `${Math.round(cbaEase(t) * 200)}/200` : "200/200"}</span>}
      </div>

      {scene <= 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {CBA_LEAKS.map((l, i) => {
            const caught = scene === 1 && t > [0.10, 0.20, 0.30, 0.40][i];
            return (
              <div key={l.key} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 11px", borderRadius: "var(--r-md)", border: `1px solid ${caught ? `color-mix(in oklab, ${l.color} 45%, transparent)` : "var(--border-subtle)"}`, background: caught ? `color-mix(in oklab, ${l.color} 8%, var(--bg-surface))` : "var(--bg-surface-2)", opacity: caught ? 1 : 0.4, transition: "all 320ms ease" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, background: caught ? l.color : "var(--border-strong)", transition: "background 320ms" }} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: caught ? "var(--text-primary)" : "var(--text-muted)" }}>{l.label}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.short}</div>
                </div>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: l.color, opacity: caught ? 1 : 0, transition: "opacity 320ms" }}>✓</span>
              </div>
            );
          })}
        </div>
      )}

      {scene === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {CBA_LEAKS.map((l, i) => (
            <div key={l.key} style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: "var(--r-md)", border: `1px solid color-mix(in oklab, ${l.color} 30%, transparent)`, background: `color-mix(in oklab, ${l.color} 7%, var(--bg-surface))` }}>
              <CbaLeakIcon leak={l} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--text-primary)" }}>{l.label}</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{l.tally}</div>
              </div>
              <span style={{ fontFamily: "var(--f-display)", fontSize: 26, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em", color: l.color, fontFeatureSettings: "'tnum'" }}>{tallyVal(l, i)}</span>
            </div>
          ))}
        </div>
      )}

      {scene === 3 && (
        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--text-muted)" }}>Estimated leaked revenue</div>
          <div style={{ marginTop: 6, lineHeight: 0.95 }}>
            <span style={{ fontFamily: "var(--f-display)", fontWeight: 700, letterSpacing: "-0.04em", fontSize: 46, color: "var(--text-primary)", fontFeatureSettings: "'tnum'", animation: "cba-hero 3s ease-in-out infinite" }}>${heroVal.toLocaleString()}</span>
            <span style={{ fontFamily: "var(--f-display)", fontSize: 15, fontWeight: 600, color: "var(--text-muted)" }}> /mo</span>
          </div>
          <div style={{ marginTop: 6, fontSize: 11.5, color: "var(--text-muted)" }}>{CBA_TOTAL_LEAKS} leaks · 200 conversations</div>

          <div style={{ marginTop: 16, height: 1, background: "var(--border-subtle)" }} />
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 9 }}>
            {CBA_LEAKS.map((l, i) => {
              const rowIn = cbaEase(cbaSt(t, 0.3 + i * 0.06, 0.5 + i * 0.06));
              return (
                <div key={l.key} style={{ display: "flex", alignItems: "center", gap: 9, opacity: rowIn, transform: `translateX(${(1 - rowIn) * 8}px)` }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", flexShrink: 0, background: l.color }} />
                  <span style={{ fontSize: 11.5, color: "var(--text-secondary)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.label}</span>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>${l.impact.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "auto", paddingTop: 12, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.02em" }}>+ 2 more leak types in your report · $170</div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   Beat 5: the seller moment — nudged at the exact moment (desktop)
   ============================================================ */
function CbaSellerMoment({ t }) {
  const threadIn = cbaEase(cbaSt(t, 0.02, 0.22));
  const cardIn = cbaEase(cbaSt(t, 0.24, 0.46));
  const sent = t > 0.64;
  if (t > 0.26 && t < 0.32 && !cbaPingSeller) { cbaPingSeller = true; cbaPing(); }
  if (t < 0.24) cbaPingSeller = false;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", height: 442, overflow: "hidden" }}>
      {/* conversation */}
      <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 9, background: "color-mix(in oklab, var(--bg-surface-2) 22%, var(--bg-base))", opacity: threadIn, transform: `translateY(${(1 - threadIn) * 8}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--state-payment)", animation: "cba-live 1.4s ease-in-out infinite" }} />
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 600, color: "var(--text-primary)" }}>@thelabel.co</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)" }}>· live now</span>
        </div>
        {[
          { from: "buyer", text: "saw the floral set on your reel — still available? 🙌", time: "just now" },
          { from: "seller", text: "yes! it's back in stock ✨", time: "just now" },
          { from: "buyer", text: "can I pay now?", time: "just now", hot: true },
        ].map((m, i) => {
          const isSeller = m.from === "seller";
          return (
            <div key={i} style={{ position: "relative", display: "flex", justifyContent: isSeller ? "flex-end" : "flex-start" }}>
              <div style={{ position: "relative", maxWidth: "80%", borderRadius: 13, padding: "8px 12px", fontSize: 12.5, lineHeight: 1.42, background: isSeller ? "var(--brand-primary)" : "var(--bg-surface)", color: isSeller ? "var(--text-on-brand)" : "var(--text-primary)", border: isSeller ? "none" : "1px solid var(--border-subtle)", borderBottomRightRadius: isSeller ? 4 : 13, borderBottomLeftRadius: isSeller ? 13 : 4, boxShadow: m.hot ? "0 0 0 1.5px var(--state-payment), 0 6px 16px -8px var(--state-payment)" : "none" }}>
                {m.text}
                <span style={{ display: "block", marginTop: 2, fontSize: 9.5, opacity: 0.6, fontFamily: "var(--f-mono)" }}>{m.time}</span>
                {m.hot && (
                  <span style={{ position: "absolute", top: -9, left: -8, display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap", borderRadius: 999, padding: "2px 8px", fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", background: "color-mix(in oklab, var(--state-payment) 14%, var(--bg-surface))", border: "1px solid color-mix(in oklab, var(--state-payment) 45%, transparent)", color: "var(--state-payment)" }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--state-payment)" }} />ready to pay
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* live guidance panel */}
      <div style={{ borderLeft: "1px solid var(--border-subtle)", background: "var(--bg-surface)", display: "flex", flexDirection: "column", padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
          <span style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--brand-primary)", color: "var(--text-on-brand)", display: "grid", placeItems: "center", fontSize: 9, fontWeight: 700 }}>✦</span>
          <span style={{ fontFamily: "var(--f-display)", fontSize: 12.5, fontWeight: 700, letterSpacing: "-0.01em" }}>Live guidance</span>
        </div>
        <div style={{ opacity: cardIn, transform: `translateY(${(1 - cardIn) * 10}px)`, borderRadius: "var(--r-lg)", border: "1px solid color-mix(in oklab, var(--state-payment) 42%, transparent)", background: "color-mix(in oklab, var(--state-payment) 8%, var(--bg-surface))", padding: "13px 14px", boxShadow: "var(--shadow-md)" }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--state-payment)", fontWeight: 600, marginBottom: 6 }}>High-intent moment</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4 }}>The buyer's ready. Send a payment link before the moment passes.</div>
          <div style={{ marginTop: 12, borderRadius: 11, padding: "11px 12px", textAlign: "center", fontSize: 12.5, fontWeight: 600, background: sent ? "var(--state-ready)" : "var(--brand-primary)", color: "var(--text-on-brand)", transition: "background 320ms ease, transform 320ms ease", transform: sent ? "scale(1)" : "scale(1)" }}>
            {sent ? "Payment link sent ✓" : "Send payment link"}
          </div>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 14, fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5 }}>You approve every message. SellThinker never sends for you.</div>
      </div>
    </div>
  );
}

/* ============================================================
   Beat 6: three live saves — shown together (non-blocking)
   ============================================================ */
const CBA_SAVES = [
  { tag: "Close",   tone: "var(--state-payment)",  buyer: "love this piece! how much? 😍", guide: "Payment intent — send the link now.", outcome: "Link sent · paid in 4 min" },
  { tag: "Recover", tone: "var(--state-recovery)", buyer: "sounds perfect", meta: "18h of silence", guide: "Going cold — send a gentle nudge.", outcome: "Replied in 2h · recovered" },
  { tag: "Fix",     tone: "var(--brand-primary)",  seller: "Thanks for your interest!", guide: "Too flat for buying intent — try this:", better: "Yes! It's in stock — want a quick payment link?", outcome: "Reply upgraded" },
];

function CbaSaveCard({ v, p }) {
  const inP = cbaEase(p);
  return (
    <div style={{ opacity: inP, transform: `translateY(${(1 - inP) * 12}px)`, display: "flex", flexDirection: "column", gap: 11, borderRadius: "var(--r-lg)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "15px 15px 16px", boxShadow: "var(--shadow-sm)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: v.tone }} />
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: v.tone }}>{v.tag}</span>
      </div>

      {/* the message */}
      {v.seller ? (
        <div style={{ position: "relative", alignSelf: "flex-end", maxWidth: "90%", borderRadius: 12, padding: "8px 12px", fontSize: 12, lineHeight: 1.4, background: "color-mix(in oklab, var(--state-grey) 16%, var(--bg-surface))", color: "var(--text-primary)", border: "1px dashed color-mix(in oklab, var(--state-grey) 50%, transparent)", borderBottomRightRadius: 4 }}>
          {v.seller}
          <span style={{ position: "absolute", top: -9, right: -6, fontFamily: "var(--f-mono)", fontSize: 8, fontWeight: 700, letterSpacing: "0.04em", color: "var(--state-grey)", background: "var(--bg-surface)", border: "1px solid color-mix(in oklab, var(--state-grey) 40%, transparent)", borderRadius: 999, padding: "2px 7px" }}>too generic</span>
        </div>
      ) : (
        <div style={{ alignSelf: "flex-start", maxWidth: "92%", borderRadius: 12, padding: "8px 12px", fontSize: 12, lineHeight: 1.4, background: "var(--bg-surface-2)", color: "var(--text-primary)", border: "1px solid var(--border-subtle)", borderBottomLeftRadius: 4 }}>
          {v.buyer}
        </div>
      )}
      {v.meta && <div style={{ alignSelf: "center", fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 5, marginTop: -4 }}><Icon name="clock" size={11} />{v.meta}</div>}

      {/* guidance */}
      <div style={{ borderRadius: "var(--r-md)", border: `1px solid color-mix(in oklab, ${v.tone} 38%, transparent)`, background: `color-mix(in oklab, ${v.tone} 8%, var(--bg-surface))`, padding: "10px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
          <span style={{ width: 15, height: 15, borderRadius: "50%", background: v.tone, color: "var(--text-on-brand)", display: "grid", placeItems: "center", fontSize: 8.5, fontWeight: 700, flexShrink: 0 }}>✦</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 8.5, textTransform: "uppercase", letterSpacing: "0.1em", color: v.tone, fontWeight: 600 }}>SellThinker</span>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4 }}>{v.guide}</div>
        {v.better && <div style={{ marginTop: 8, borderRadius: 8, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "8px 10px", fontSize: 11.5, color: "var(--text-primary)", lineHeight: 1.4 }}>{v.better}</div>}
      </div>

      {/* outcome */}
      <div style={{ marginTop: "auto", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 7, borderRadius: 999, padding: "6px 12px", background: "color-mix(in oklab, var(--state-ready) 12%, transparent)", border: "1px solid color-mix(in oklab, var(--state-ready) 38%, transparent)" }}>
        <span style={{ width: 15, height: 15, borderRadius: "50%", background: "var(--state-ready)", color: "var(--text-on-brand)", display: "grid", placeItems: "center", fontSize: 9 }}>✓</span>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: "var(--text-primary)" }}>{v.outcome}</span>
      </div>
    </div>
  );
}

function CbaSaves({ t }) {
  return (
    <div style={{ height: 442, display: "flex", flexDirection: "column", background: "color-mix(in oklab, var(--bg-surface-2) 25%, var(--bg-base))" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "13px 18px", borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.12em" }}>CAUGHT LIVE</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 600, color: "var(--text-primary)" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--state-ready)" }} />3 saves · this week
        </span>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, padding: "18px 18px", alignItems: "stretch" }}>
        {CBA_SAVES.map((v, k) => (
          <CbaSaveCard key={k} v={v} p={cbaSt(t, k * 0.1, k * 0.1 + 0.34)} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Beat 7: before / after — the first 30 days
   ============================================================ */
function CbaBeforeAfter({ t }) {
  const afterIn = cbaEase(cbaSt(t, 0.1, 0.42));
  if (t > 0.3 && t < 0.34 && !cbaPingPaid) { cbaPingPaid = true; cbaPing(); }
  if (t < 0.28) cbaPingPaid = false;
  const bars = [38, 52, 47, 63, 71, 80];
  return (
    <div style={{ height: 442, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "var(--border-subtle)" }}>
      {/* before */}
      <div style={{ background: "var(--bg-surface)", padding: "30px 26px", display: "flex", flexDirection: "column", justifyContent: "center", opacity: 0.66 }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>Before · audit</span>
        <div style={{ marginTop: 10, fontFamily: "var(--f-display)", fontSize: 40, fontWeight: 700, letterSpacing: "-0.04em", color: "var(--text-muted)" }}>$4,280<span style={{ fontSize: 14 }}>/mo</span></div>
        <div style={{ marginTop: 4, fontSize: 12, color: "var(--text-muted)" }}>leaking · 53 leaks across 200 chats</div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 7 }}>
          {["19 missed payment moments", "14 went cold, no follow-up"].map(x => (
            <div key={x} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "var(--text-muted)" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--state-recovery)" }} />{x}</div>
          ))}
        </div>
      </div>
      {/* after */}
      <div style={{ background: "var(--bg-surface)", padding: "30px 26px", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, color-mix(in oklab, var(--state-ready) 8%, transparent), transparent 70%)", opacity: afterIn }} />
        <span style={{ position: "relative", fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--state-ready)" }}>After · 30 days live</span>
        <div style={{ position: "relative", marginTop: 10, opacity: afterIn, transform: `translateY(${(1 - afterIn) * 10}px)` }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, borderRadius: "var(--r-md)", border: "1px solid color-mix(in oklab, var(--state-ready) 36%, transparent)", background: "color-mix(in oklab, var(--state-ready) 9%, transparent)", padding: "9px 13px" }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--state-ready)", color: "var(--text-on-brand)", display: "grid", placeItems: "center", fontSize: 12 }}>✓</span>
            <div><div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>18 recovered</div><div style={{ fontSize: 10.5, color: "var(--text-muted)" }}>of 19 missed moments</div></div>
          </div>
          <div style={{ marginTop: 18, display: "flex", alignItems: "flex-end", gap: 5, height: 60 }}>
            {bars.map((h, k) => <span key={k} style={{ flex: 1, height: `${afterIn * h}%`, borderRadius: "3px 3px 0 0", background: k >= 4 ? "var(--state-ready)" : "color-mix(in oklab, var(--state-ready) 45%, var(--bg-surface-3))", transition: "height 200ms" }} />)}
          </div>
          <div style={{ marginTop: 8, fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--text-muted)", letterSpacing: "0.1em" }}>WEEKLY REVENUE · TRENDING UP</div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Docked caption strip — carries the "so what" in reserved space
   ============================================================ */
function CbaCaption({ i }) {
  const c = CBA_CAPTIONS[i];
  if (!c) return null;
  return (
    <div key={i} style={{ height: 58, flexShrink: 0, display: "flex", alignItems: "center", gap: 13, padding: "0 20px", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-surface-2)", animation: "cba-cap 460ms ease both" }}>
      <span style={{ width: 26, height: 26, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", background: `color-mix(in oklab, ${c.c} 16%, var(--bg-surface))`, border: `1px solid color-mix(in oklab, ${c.c} 45%, transparent)`, color: c.c, fontSize: 12, fontWeight: 700 }}>✦</span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: "var(--f-display)", fontSize: 14.5, fontWeight: 700, letterSpacing: "-0.01em", color: "var(--text-primary)", lineHeight: 1.2 }}>{c.t}</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.3, marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.b}</div>
      </div>
    </div>
  );
}

/* ============================================================
   Frame switch + runner
   ============================================================ */
function CbaFrame({ scene, t }) {
  let body;
  if (scene <= 3) {
    body = (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", height: 442, position: "relative", overflow: "hidden" }}>
        <CbaStream scene={scene} t={t} />
        <CbaRail scene={scene} t={t} />
      </div>
    );
  } else if (scene === 4) {
    body = <CbaSellerMoment t={t} />;
  } else if (scene === 5) {
    body = <CbaSaves t={t} />;
  } else {
    body = <CbaBeforeAfter t={t} />;
  }
  return (
    <DeviceFrame label="SellThinker · Chatbot audit" url="app.sellthinker.com/audit">
      <div style={{ display: "flex", flexDirection: "column" }}>
        {body}
        <CbaCaption i={scene} />
      </div>
    </DeviceFrame>
  );
}

function ChatbotAuditDemo() {
  const [snd, setSnd] = useCbaS(false);
  const toggleSound = () => {
    const n = !snd; setSnd(n); cbaSoundOn = n;
    if (n) { const ac = cbaAudio(); if (ac && ac.state === "suspended") ac.resume(); cbaPing(); }
  };
  const scenes = [
    { id: "stream", label: "Reads your chats",  duration: 3000, render: t => <CbaFrame scene={0} t={t} /> },
    { id: "scan",   label: "Flags the leaks",   duration: 3000, render: t => <CbaFrame scene={1} t={t} /> },
    { id: "tally",  label: "Counts them up",    duration: 2800, render: t => <CbaFrame scene={2} t={t} /> },
    { id: "reveal", label: "The number",        duration: 4400, render: t => <CbaFrame scene={3} t={t} /> },
    { id: "moment", label: "The moment",        duration: 3800, render: t => <CbaFrame scene={4} t={t} /> },
    { id: "catch",  label: "Three live saves",  duration: 4800, render: t => <CbaFrame scene={5} t={t} /> },
    { id: "proof",  label: "Before / after",    duration: 4200, render: t => <CbaFrame scene={6} t={t} /> },
  ];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>30-second audit · scan → fix → proof</span>
        <button onClick={toggleSound} aria-pressed={snd} style={{ display: "inline-flex", alignItems: "center", gap: 7, borderRadius: 999, border: `1px solid ${snd ? "var(--brand-primary)" : "var(--border-subtle)"}`, background: snd ? "var(--brand-primary-soft)" : "var(--bg-surface)", color: snd ? "var(--brand-primary)" : "var(--text-muted)", padding: "5px 12px", fontSize: 12, fontWeight: 500, cursor: "pointer", transition: "all 180ms" }}>
          <CbaSpeaker on={snd} />{snd ? "Sound on" : "Sound off"}
        </button>
      </div>
      <SceneRunner scenes={scenes} />
      <style>{`
        @keyframes cba-live { 0%,100% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--state-ready) 60%, transparent); } 50% { box-shadow: 0 0 0 4px color-mix(in oklab, var(--state-ready) 0%, transparent); } }
        @keyframes cba-hero { 0%,100% { text-shadow: 0 0 30px color-mix(in oklab, var(--brand-primary) 16%, transparent); } 50% { text-shadow: 0 0 44px color-mix(in oklab, var(--brand-primary) 30%, transparent); } }
        @keyframes cba-wave { 0%,100% { transform: scaleY(0.5); } 50% { transform: scaleY(1.5); } }
        @keyframes cba-cap { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: none; } }
      `}</style>
    </div>
  );
}

Object.assign(window, { ChatbotAuditDemo });
