/* global React, SiteShell, useLead, Icon, Reveal, ChatbotAuditDemo, featureHref, ALL_FEATURES */

/* The six-leak taxonomy. Four run live in the scan; all six land in the report. */
const CBA_TAXONOMY = [
  { n: "01", t: "No-payment-link leaks", d: "Clear intent, a buyer ready to pay — and no link ever sent.", live: true,  impact: "$1,520", count: 8,  sev: "high" },
  { n: "02", t: "Intent-miss leaks",     d: "A buying signal landed a generic FAQ reply instead of a close.", live: true,  impact: "$1,330", count: 19, sev: "high" },
  { n: "03", t: "Recovery leaks",        d: "Went cold past 24 hours with no follow-up while still warm.",   live: true,  impact: "$840",   count: 14, sev: "med"  },
  { n: "04", t: "Response-time leaks",   d: "Buyer asked, the reply came too late — or never came at all.",   live: true,  impact: "$420",   count: 12, sev: "med"  },
  { n: "05", t: "Dead-end leaks",        d: "Bot loops, \u201cdidn't understand,\u201d no handoff to a human.",      live: false, impact: "$110",   count: 3,  sev: "low"  },
  { n: "06", t: "Wrong-product leaks",   d: "Buyer meant a different SKU than the one they were answered on.", live: false, impact: "$60",    count: 2,  sev: "low"  },
];

const CBA_FIXES = [
  { k: "Fix 01", t: "Gate the payment link on intent, not message count", d: "Send the link the moment a buyer signals \u201cready,\u201d not on a fixed step. Recovers the 8 silent yes-moments first." },
  { k: "Fix 02", t: "Route buying signals away from the FAQ flow", d: "\u201cDo you have this in M?\u201d is a close, not a support ticket. Hand high-intent chats to a real reply." },
  { k: "Fix 03", t: "Open a recovery window at the 24-hour cliff", d: "A timed, human-approved nudge while the buyer is still deciding — never an auto-blast." },
];

const CBA_FAQ = [
  { q: "Is this an auto-reply bot that messages my buyers?", a: "No. SellThinker is intelligence, not automation. The audit reads your chats and shows you where they leak; live SellThinker guides you to the right next move. You stay in control of every message — it never sends anything for you." },
  { q: "What about the privacy of my chat data?", a: "Your conversations are used only to prepare your audit, never shared or sold, and never used to message your buyers. You can ask us to delete everything chat-derived at any time and it's gone within 24 hours." },
  { q: "Which platforms does it work with?", a: "All of them. ManyChat, Wati, AiSensy, or fully manual replies — the audit is platform-agnostic. Paste a few chats, drop in screenshots, or skip the sample and we'll guide you after sign-up." },
  { q: "Do I need to install or connect anything?", a: "Not for the audit. Answer a few questions, optionally share a sample, and our team prepares your leak report by hand. Connecting channels only happens later, if you decide to run SellThinker live." },
  { q: "Who prepares the audit?", a: "For early sign-ups, a human on our team reviews your flow and writes the report — read by a person, not a model. That's why we keep the queue small and turn it around within 24 hours." },
];

function CbaScorecard() {
  const sevColor = { high: "var(--state-recovery)", med: "oklch(0.52 0.14 65)", low: "var(--text-muted)" };
  const sevLabel = { high: "high", med: "medium", low: "low" };
  return (
    <div className="cba-card">
      <div className="cba-card-head">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Icon name="file" size={13} />
          <span className="t-mono-sm" style={{ textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>leak-report · @yourstore · 200 chats</span>
        </span>
        <span className="cba-card-badge">v1.0</span>
      </div>

      <div className="cba-card-hero">
        <div>
          <div className="t-mono-sm" style={{ textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--text-muted)" }}>Estimated leaked revenue</div>
          <div className="cba-card-num">$4,280<span>/mo</span></div>
        </div>
        <div className="cba-card-hero-meta">
          <div><b>53</b> leaks found</div>
          <div><b>200</b> conversations</div>
          <div><b>6</b> leak types</div>
        </div>
      </div>

      <div className="cba-rows">
        {CBA_TAXONOMY.map(l => (
          <div key={l.n} className="cba-row">
            <span className="cba-row-n">{l.n}</span>
            <div className="cba-row-main">
              <div className="cba-row-t">{l.t.replace(" leaks", "")}</div>
              <div className="cba-row-bar"><span style={{ width: `${Math.min(100, l.count * 5)}%`, background: sevColor[l.sev] }} /></div>
            </div>
            <span className="cba-row-count">{l.count}</span>
            <span className="cba-row-sev" style={{ color: sevColor[l.sev], borderColor: `color-mix(in oklab, ${sevColor[l.sev]} 40%, transparent)`, background: `color-mix(in oklab, ${sevColor[l.sev]} 9%, transparent)` }}>{sevLabel[l.sev]}</span>
            <span className="cba-row-impact">{l.impact}</span>
          </div>
        ))}
      </div>

      <div className="cba-fixes">
        <div className="t-mono-sm" style={{ textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)", marginBottom: 12 }}>Three highest-impact fixes</div>
        {CBA_FIXES.map(f => (
          <div key={f.k} className="cba-fix">
            <span className="cba-fix-k">{f.k}</span>
            <div>
              <div className="cba-fix-t">{f.t}</div>
              <p className="cba-fix-d">{f.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CbaAuditCTA({ source, children, variant = "primary" }) {
  const { open } = useLead();
  const cls = variant === "primary" ? "btn-primary-lg" : "btn-ghost-lg";
  return <button onClick={() => open(source, { mode: "audit" })} className={cls}>{children}</button>;
}

function PageChatbotAudit() {
  React.useEffect(() => { document.title = "Chatbot audit — SellThinker"; }, []);
  const LADDER = [
    { k: "01 · Reveal", t: "The audit shows the leak", d: "A scorecard of exactly where buyers drop off — quantified, ranked by revenue, with the chat evidence underneath. Low friction, no commitment.", tone: "var(--state-recovery)" },
    { k: "02 · Prevent", t: "Live SellThinker stops it", d: "Running on your DMs, it flags the exact moments the audit found — \u201cready to close, send a link now\u201d — and you act on the guidance. Human-in-the-loop, never auto-sent.", tone: "var(--brand-primary)" },
    { k: "03 · Prove", t: "The re-audit shows the lift", d: "Run it again in 30 days: \u201cBefore: 19 missed payment moments. Now: 4.\u201d Proof the fix worked — tied to the diagnosis, not a marketing claim.", tone: "var(--state-ready)" },
  ];
  return (
    <SiteShell active="audit">
      {/* Hero */}
      <section className="cba-hero bdr-b">
        <div className="cba-hero-bg" aria-hidden />
        <div className="mw7 cba-hero-grid">
          <div>
            <Reveal className="pill-eyebrow tone-recovery"><Icon name="sparkles" size={12} /><span className="t-mono-sm" style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}>Intelligence · Free audit</span></Reveal>
            <Reveal as="h1" className="h-hero mt-5" delay={1}>Find out what's leaking<br />in your sales chats.</Reveal>
            <Reveal as="p" className="lede mt-5" delay={2} style={{ maxWidth: 34 + "rem" }}>We scan a batch of your recent buyer conversations and show you exactly where they drop off — with one number that matters. Works with ManyChat, Wati, AiSensy, or your own manual replies.</Reveal>
            <Reveal className="hh-ctas mt-6" delay={3} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <CbaAuditCTA source="chatbot-audit-hero">Run my free audit <Icon name="arrowRight" size={16} /></CbaAuditCTA>
              <a href="#scan" className="btn-ghost-lg">Watch the 30-second audit</a>
            </Reveal>
            <Reveal className="cba-trust mt-7" delay={4}>
              <span className="cba-trust-label">Platform-agnostic</span>
              <span className="cba-trust-list">ManyChat · Wati · AiSensy · Manual replies</span>
            </Reveal>
          </div>
          <Reveal delay={2} className="cba-hero-card">
            <div className="cba-hero-glow" aria-hidden />
            <div className="cba-mini">
              <div className="cba-mini-label">Estimated leaked revenue</div>
              <div className="cba-mini-num">$4,280<span>/mo</span></div>
              <div className="cba-mini-sub">53 leaks across 200 conversations</div>
              <div className="cba-mini-rows">
                {CBA_TAXONOMY.slice(0, 4).map(l => (
                  <div key={l.n} className="cba-mini-row">
                    <span>{l.t.replace(" leaks", "")}</span>
                    <span className="cba-mini-count">{l.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The demo */}
      <section id="scan" className="sec-lg bdr-b surf-tint">
        <div className="mw7">
          <Reveal style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 40px" }}>
            <div className="eyebrow-label tone-primary">The audit, in motion</div>
            <h2 className="h-sec mt-3">Scan, fix, and proof — in 30 seconds.</h2>
            <p className="t-body-md mt-3" style={{ fontSize: 15 }}>It reads your real chats and flags the biggest leak types, lands on the number you're losing each month, then shows the live saves — and the lift after the first 30 days.</p>
          </Reveal>
          <Reveal delay={1}><ChatbotAuditDemo /></Reveal>
        </div>
      </section>

      {/* What we check — taxonomy */}
      <section className="sec-lg bdr-b">
        <div className="mw7">
          <Reveal>
            <div className="eyebrow-label tone-muted">What the audit checks</div>
            <h2 className="h-sec mt-3">Six places money leaks out of a chat.</h2>
            <p className="lede mt-4" style={{ maxWidth: 40 + "rem" }}>The live scan surfaces the four biggest. Your full report covers all six — ranked by what each is costing you.</p>
          </Reveal>
          <div className="cba-tax-grid mt-7">
            {CBA_TAXONOMY.map((l, i) => (
              <Reveal key={l.n} delay={(i % 3) + 1} className="cba-tax-card">
                <div className="cba-tax-top">
                  <span className="t-mono-sm" style={{ color: "var(--text-muted)", letterSpacing: "0.14em" }}>{l.n}</span>
                  {l.live
                    ? <span className="cba-tax-tag live">In the live scan</span>
                    : <span className="cba-tax-tag">In your report</span>}
                </div>
                <h4 className="cba-tax-t">{l.t}</h4>
                <p className="cba-tax-d">{l.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you'll get back — the scorecard */}
      <section className="sec-lg bdr-b surf-tint">
        <div className="mw6">
          <Reveal style={{ maxWidth: 620 }}>
            <div className="eyebrow-label tone-primary">What you'll get back</div>
            <h2 className="h-sec mt-3">A scorecard you can act on tomorrow.</h2>
            <p className="t-body-md mt-3" style={{ fontSize: 15 }}>Every leak quantified and ranked by revenue, the estimated total you're losing, and the three fixes that move it most — prepared by hand for your first audit.</p>
          </Reveal>
          <Reveal delay={1} className="mt-7"><CbaScorecard /></Reveal>
        </div>
      </section>

      {/* Positioning ladder */}
      <section className="sec-lg bdr-b">
        <div className="mw7">
          <Reveal>
            <div className="eyebrow-label tone-muted">How this fits</div>
            <h2 className="h-sec mt-3">The audit finds the leaks. SellThinker stops them.</h2>
          </Reveal>
          <div className="cba-ladder mt-7">
            {LADDER.map((s, i) => (
              <Reveal key={s.k} delay={i + 1} className="cba-ladder-card">
                <span className="cba-ladder-k" style={{ color: s.tone }}>{s.k}</span>
                <h4 className="cba-ladder-t">{s.t}</h4>
                <p className="cba-ladder-d">{s.d}</p>
                <span className="cba-ladder-bar" style={{ background: s.tone }} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={1} className="cba-loop mt-6">
            <Icon name="alert" size={15} style={{ color: "var(--brand-primary)", flexShrink: 0, marginTop: 2 }} />
            <p>Human-in-the-loop, always. SellThinker reads, scores, and guides — it never replies for you. The only action on this page is your free audit.</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec-lg bdr-b surf-tint">
        <div className="mw3">
          <Reveal><h2 className="h-sec">Questions</h2></Reveal>
          <Reveal className="cba-faq mt-7" delay={1}>
            {CBA_FAQ.map(f => (
              <details key={f.q} className="cba-det">
                <summary><span>{f.q}</span><span className="cba-det-plus">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cba-final">
        <div className="cba-final-bg" aria-hidden />
        <div className="mw4" style={{ textAlign: "center", position: "relative" }}>
          <Reveal as="h2" className="h-feat">See your leak report in 24 hours.</Reveal>
          <Reveal as="p" className="lede mt-4" delay={1} style={{ maxWidth: 36 + "rem", margin: "16px auto 0" }}>Answer a few questions, optionally share a sample. We'll prepare your scorecard by hand and send it to your inbox and WhatsApp — free, no card, no commitment.</Reveal>
          <Reveal className="hh-ctas mt-7" delay={2} style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <CbaAuditCTA source="chatbot-audit-final">Run my free audit <Icon name="arrowRight" size={16} /></CbaAuditCTA>
            <a href="product.html" className="btn-ghost-lg">See how SellThinker works</a>
          </Reveal>
        </div>
      </section>

      <style>{`
        .cba-hero { position: relative; overflow: hidden; background: var(--bg-base); }
        .cba-hero-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; background:
          radial-gradient(70% 60% at 8% 0%, color-mix(in oklab, var(--state-recovery) 12%, transparent), transparent 60%),
          radial-gradient(60% 50% at 100% 6%, color-mix(in oklab, var(--brand-primary) 12%, transparent), transparent 55%); }
        .cba-hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1.08fr 0.92fr; gap: 56px; align-items: center; padding: 84px 24px 92px; }
        @media (max-width: 980px) { .cba-hero-grid { grid-template-columns: 1fr; gap: 48px; padding: 64px 24px 72px; } }
        .cba-trust { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
        .cba-trust-label { font-family: var(--f-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--brand-primary); border: 1px solid var(--brand-primary-ring); background: var(--brand-primary-soft); border-radius: var(--r-pill); padding: 4px 10px; }
        .cba-trust-list { font-family: var(--f-mono); font-size: 12px; color: var(--text-muted); letter-spacing: 0.02em; }

        .cba-hero-card { position: relative; }
        .cba-hero-glow { position: absolute; inset: -20px; z-index: 0; border-radius: 28px; filter: blur(44px); background: linear-gradient(135deg, color-mix(in oklab, var(--state-recovery) 16%, transparent), transparent 55%, color-mix(in oklab, var(--brand-primary) 14%, transparent)); }
        .cba-mini { position: relative; z-index: 1; border: 1px solid var(--border-strong); background: var(--bg-surface); border-radius: var(--r-xl); box-shadow: var(--shadow-xl); padding: 28px; }
        .cba-mini-label { font-family: var(--f-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.16em; color: var(--text-muted); }
        .cba-mini-num { font-family: var(--f-display); font-size: 56px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; margin-top: 8px; color: var(--text-primary); font-feature-settings: "tnum"; }
        .cba-mini-num span { font-size: 17px; font-weight: 600; color: var(--text-muted); margin-left: 4px; }
        .cba-mini-sub { margin-top: 8px; font-size: 12.5px; color: var(--text-muted); }
        .cba-mini-rows { margin-top: 18px; display: flex; flex-direction: column; gap: 1px; background: var(--border-subtle); border: 1px solid var(--border-subtle); border-radius: var(--r-md); overflow: hidden; }
        .cba-mini-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 12px; background: var(--bg-surface); font-size: 12.5px; color: var(--text-secondary); }
        .cba-mini-count { font-family: var(--f-mono); font-size: 12px; font-weight: 600; color: var(--text-primary); }

        /* taxonomy grid */
        .cba-tax-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 900px) { .cba-tax-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .cba-tax-grid { grid-template-columns: 1fr; } }
        .cba-tax-card { border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: var(--r-lg); padding: 22px; box-shadow: var(--shadow-sm); }
        .cba-tax-top { display: flex; align-items: center; justify-content: space-between; }
        .cba-tax-tag { font-family: var(--f-mono); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 9px; border-radius: var(--r-pill); border: 1px solid var(--border-subtle); background: var(--bg-surface-2); color: var(--text-muted); }
        .cba-tax-tag.live { color: var(--brand-primary); border-color: var(--brand-primary-ring); background: var(--brand-primary-soft); }
        .cba-tax-t { font-family: var(--f-display); font-size: 17px; font-weight: 600; letter-spacing: -0.01em; margin: 16px 0 0; }
        .cba-tax-d { margin: 8px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--text-muted); }

        /* scorecard */
        .cba-card { border: 1px solid var(--border-strong); background: var(--bg-surface); border-radius: var(--r-xl); box-shadow: var(--shadow-xl); overflow: hidden; }
        .cba-card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 24px; border-bottom: 1px solid var(--border-subtle); background: var(--bg-surface-2); }
        .cba-card-badge { font-family: var(--f-mono); font-size: 10px; color: var(--text-muted); border: 1px solid var(--border-subtle); border-radius: var(--r-pill); padding: 2px 9px; }
        .cba-card-hero { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; padding: 28px 24px; border-bottom: 1px solid var(--border-subtle); background: linear-gradient(135deg, color-mix(in oklab, var(--state-recovery) 6%, transparent), transparent 70%); }
        .cba-card-num { font-family: var(--f-display); font-size: clamp(44px, 6vw, 60px); font-weight: 700; letter-spacing: -0.04em; line-height: 1; margin-top: 6px; color: var(--text-primary); font-feature-settings: "tnum"; }
        .cba-card-num span { font-size: 18px; font-weight: 600; color: var(--text-muted); margin-left: 4px; }
        .cba-card-hero-meta { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--text-muted); }
        .cba-card-hero-meta b { font-family: var(--f-mono); color: var(--text-primary); font-weight: 600; margin-right: 6px; }
        .cba-rows { padding: 8px 12px; }
        .cba-row { display: grid; grid-template-columns: 28px 1fr 34px 64px 64px; gap: 14px; align-items: center; padding: 13px 12px; border-bottom: 1px solid var(--border-subtle); }
        .cba-row:last-child { border-bottom: none; }
        .cba-row-n { font-family: var(--f-mono); font-size: 11px; color: var(--text-muted); }
        .cba-row-t { font-size: 14px; font-weight: 600; color: var(--text-primary); }
        .cba-row-bar { margin-top: 6px; height: 4px; border-radius: var(--r-pill); background: var(--bg-surface-3); overflow: hidden; }
        .cba-row-bar span { display: block; height: 100%; border-radius: var(--r-pill); }
        .cba-row-count { font-family: var(--f-mono); font-size: 14px; font-weight: 600; color: var(--text-primary); text-align: right; }
        .cba-row-sev { font-family: var(--f-mono); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.08em; text-align: center; padding: 3px 0; border-radius: var(--r-pill); border: 1px solid; }
        .cba-row-impact { font-family: var(--f-mono); font-size: 13px; font-weight: 600; color: var(--text-primary); text-align: right; }
        @media (max-width: 620px) { .cba-row { grid-template-columns: 22px 1fr 56px; } .cba-row-count, .cba-row-sev { display: none; } }
        .cba-fixes { padding: 22px 24px; border-top: 1px solid var(--border-subtle); background: var(--bg-surface-2); }
        .cba-fix { display: flex; gap: 14px; padding: 12px 0; border-bottom: 1px solid var(--border-subtle); }
        .cba-fix:last-child { border-bottom: none; }
        .cba-fix-k { font-family: var(--f-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--brand-primary); flex-shrink: 0; padding-top: 2px; width: 44px; }
        .cba-fix-t { font-family: var(--f-display); font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }
        .cba-fix-d { margin: 5px 0 0; font-size: 13px; line-height: 1.55; color: var(--text-muted); }

        /* ladder */
        .cba-ladder { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 860px) { .cba-ladder { grid-template-columns: 1fr; } }
        .cba-ladder-card { position: relative; border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: var(--r-lg); padding: 24px; box-shadow: var(--shadow-sm); overflow: hidden; }
        .cba-ladder-k { font-family: var(--f-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; }
        .cba-ladder-t { font-family: var(--f-display); font-size: 19px; font-weight: 600; letter-spacing: -0.015em; margin: 12px 0 0; }
        .cba-ladder-d { margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: var(--text-muted); }
        .cba-ladder-bar { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; }
        .cba-loop { display: flex; gap: 12px; align-items: flex-start; border: 1px solid var(--brand-primary-ring); background: var(--brand-primary-soft); border-radius: var(--r-md); padding: 16px 18px; }
        .cba-loop p { margin: 0; font-size: 14px; line-height: 1.55; color: var(--text-primary); }

        /* faq */
        .cba-faq { border: 1px solid var(--border-subtle); border-radius: var(--r-xl); background: var(--bg-surface); box-shadow: var(--shadow-sm); overflow: hidden; }
        .cba-det { padding: 20px 22px; border-bottom: 1px solid var(--border-subtle); }
        .cba-det:last-child { border-bottom: none; }
        .cba-det summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; cursor: pointer; list-style: none; font-family: var(--f-display); font-size: 16px; font-weight: 600; }
        .cba-det summary::-webkit-details-marker { display: none; }
        .cba-det-plus { color: var(--text-muted); transition: transform var(--d-base); flex-shrink: 0; }
        .cba-det[open] .cba-det-plus { transform: rotate(45deg); }
        .cba-det p { margin: 12px 0 0; font-size: 14.5px; line-height: 1.6; color: var(--text-muted); }

        /* final */
        .cba-final { position: relative; overflow: hidden; padding: 96px 0; background: var(--bg-base); }
        .cba-final-bg { position: absolute; inset: 0; pointer-events: none; background:
          radial-gradient(60% 70% at 50% 0%, color-mix(in oklab, var(--brand-primary) 10%, transparent), transparent 60%); }
      `}</style>
    </SiteShell>
  );
}

Object.assign(window, { PageChatbotAudit });
