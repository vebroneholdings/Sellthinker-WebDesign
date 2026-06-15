/* global React, SiteShell, useLead, Eyebrow, Icon, FAQ, Reveal */

const { useState: usePS } = React;

const MATRIX = [
  ["Instagram + WhatsApp inbox", true, true],
  ["Lead scoring · Hot / Warm / Cold", true, true],
  ["Conversation stage analysis", true, true],
  ["Daily priority list", true, true],
  ["Lead recovery intelligence", true, true],
  ["Product catalogue with aliases + weekly audit", true, true],
  ["Buyer profiles with repeat patterns", true, true],
  ["CRM sync · Sheets / Airtable + Monday summary", true, true],
  ["Conversations / day", "200", "Unlimited"],
  ["Done-with-you reply drafts", false, true],
  ["Auto-send (with approval)", false, true],
  ["Dedicated onboarding & weekly review", false, true],
];

const PFAQ = [
  { q: "Is there a free trial?", a: "First 14 days are free. We onboard you onto Instagram + WhatsApp Business API during that window." },
  { q: "What does the integration require?", a: "An Instagram Business account and a WhatsApp Business API number. We walk you through both." },
  { q: "Will SellThinker reply for me?", a: "No. SellThinker tells you what to do. You stay in control of every send. (If you want auto-replies, you want Closer.)" },
  { q: "What happens above 200 chats/day?", a: "You upgrade to Closer ($179/mo) — or stay on SellThinker with an overage charge. Most people upgrade by then." },
  { q: "Do you store my chat history?", a: "We process messages to score them. Content is purged after 30 days. Catalogue and scoring metadata stays." },
  { q: "Cancellation?", a: "One click. No retention call. We email you a CSV of your scored conversation history on the way out." },
  { q: "Currency?", a: "USD on the site. INR / AED billed locally during onboarding." },
  { q: "Founders & company?", a: "Built by SellThinker Labs, Bangalore + Dubai. We've been the operators ourselves." },
];

function Cell({ v, muted }) {
  if (typeof v === "boolean") {
    return v
      ? <Icon name="check" size={16} style={{ color: muted ? "var(--text-muted)" : "var(--brand-primary)" }} />
      : <Icon name="minus" size={16} style={{ color: "color-mix(in oklab, var(--text-muted) 40%, transparent)" }} />;
  }
  return <span className="t-mono-sm" style={{ color: muted ? "var(--text-muted)" : "var(--text-primary)" }}>{v}</span>;
}

function PlanCard({ kind }) {
  const { open } = useLead();
  const primary = kind === "signals";
  const feats = primary ? [
    "IG DM + WhatsApp unified inbox",
    "Hot / Warm / Cold scoring on every chat",
    "Daily priority list of 12",
    "Lead recovery intelligence — catch fading leads at the right moment",
    "Buyer profiles with repeat patterns",
    "Google Sheets / Airtable sync + Monday summary",
  ] : [
    "Everything in SellThinker, no cap",
    "Drafted replies — you approve, we send",
    "Auto-send for routine flows",
    "Dedicated onboarding & weekly review",
    "Priority WhatsApp API support",
    "Custom catalogue & alias build",
  ];
  return (
    <Reveal delay={primary ? 0 : 1} className={`plan ${primary ? "plan-primary" : "plan-muted"}`}>
      <span className={`plan-badge ${primary ? "" : "muted"}`}>{primary ? "Available now" : "Launching Q4"}</span>
      <div className="t-mono-sm plan-eyebrow" style={{ color: primary ? "var(--brand-primary)" : "var(--text-muted)" }}>{primary ? "SellThinker" : "Closer"}</div>
      <h2 className="plan-h">{primary ? "You decide, faster" : "We close, for you"}</h2>
      <div className="plan-price"><span className="num">{primary ? "$49" : "$179"}</span><span className="per">/ month</span></div>
      <p className="plan-sub">{primary ? "200 chats/day · No setup fee · 14-day free trial" : "Unlimited chats · Done-with-you · 500+ chat sellers"}</p>
      {primary
        ? <button onClick={() => open("pricing-signals")} className="btn-primary-lg btn-block" style={{ marginTop: 24 }}>Get early access</button>
        : <button className="btn-ghost-lg btn-block" style={{ marginTop: 24 }}>Notify me at launch</button>}
      <ul className="plan-feats">
        {feats.map(f => (
          <li key={f}><Icon name="check" size={16} style={{ color: primary ? "var(--brand-primary)" : "var(--text-muted)", flex: "none", marginTop: 2 }} /><span>{f}</span></li>
        ))}
      </ul>
    </Reveal>
  );
}

function PagePricing() {
  return (
    <SiteShell active="pricing" hidePricingStrip>
      <section className="sec-lg bdr-b">
        <div className="mw7">
          <Reveal style={{ maxWidth: 48 + "rem" }}>
            <Eyebrow tone="primary">Pricing · two tiers</Eyebrow>
            <h1 className="h-hero mt-4">Two products,<br/>one belief:<br/><span style={{ color: "var(--text-muted)" }}>software should make operators faster.</span></h1>
          </Reveal>
          <div className="plan-grid mt-8">
            <PlanCard kind="signals" />
            <PlanCard kind="closer" />
          </div>
        </div>
      </section>

      <section className="sec-lg bdr-b">
        <div className="mw5">
          <Reveal>
            <Eyebrow>Compare</Eyebrow>
            <h2 className="h-sec mt-2">Every line, side by side.</h2>
          </Reveal>
          <Reveal className="matrix mt-7" delay={1}>
            <div className="matrix-head">
              <span>Feature</span>
              <span style={{ color: "var(--brand-primary)" }}>SellThinker · $49</span>
              <span>Closer · $179</span>
            </div>
            {MATRIX.map((row, i) => (
              <div key={i} className={`matrix-row ${i % 2 === 0 ? "" : "alt"}`}>
                <span>{row[0]}</span>
                <Cell v={row[1]} />
                <Cell v={row[2]} muted />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec-lg">
        <div className="mw3">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h-sec mt-2">Questions worth answering.</h2>
          </Reveal>
          <Reveal className="mt-7" delay={1}><FAQ items={PFAQ} /></Reveal>
        </div>
      </section>

      <style>{`
        .plan-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        @media (max-width: 900px) { .plan-grid { grid-template-columns: 1fr; } }
        .plan { position: relative; border-radius: var(--r-xl); padding: 32px; }
        .plan-primary { border: 1px solid color-mix(in oklab, var(--brand-primary) 40%, transparent); background: var(--bg-surface); box-shadow: var(--shadow-lg); }
        .plan-muted { border: 1px solid var(--border-subtle); background: color-mix(in oklab, var(--bg-surface) 40%, transparent); }
        .plan-badge { position: absolute; top: -12px; left: 32px; border-radius: var(--r-pill); border: 1px solid color-mix(in oklab, var(--brand-primary) 40%, transparent); background: var(--bg-base); padding: 4px 12px; font-family: var(--f-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--brand-primary); }
        .plan-badge.muted { border-color: var(--border-strong); color: var(--text-muted); }
        .plan-eyebrow { text-transform: uppercase; letter-spacing: 0.14em; }
        .plan-h { font-family: var(--f-display); font-size: 28px; font-weight: 600; letter-spacing: -0.02em; margin: 8px 0 0; }
        .plan-muted .plan-h { color: color-mix(in oklab, var(--text-primary) 85%, transparent); }
        .plan-price { margin-top: 24px; display: flex; align-items: baseline; gap: 8px; }
        .plan-price .num { font-family: var(--f-display); font-size: 56px; font-weight: 600; letter-spacing: -0.03em; line-height: 1; }
        .plan-muted .plan-price .num { color: color-mix(in oklab, var(--text-primary) 80%, transparent); }
        .plan-price .per { color: var(--text-muted); }
        .plan-sub { margin: 12px 0 0; color: var(--text-muted); }
        .plan-feats { list-style: none; margin: 32px 0 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
        .plan-feats li { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; }
        .plan-muted .plan-feats li { color: color-mix(in oklab, var(--text-primary) 80%, transparent); }

        .matrix { border: 1px solid var(--border-subtle); border-radius: var(--r-lg); overflow: hidden; }
        .matrix-head { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 12px; padding: 12px 24px; background: var(--bg-surface-2); border-bottom: 1px solid var(--border-subtle); font-family: var(--f-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted); }
        .matrix-row { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 12px; align-items: center; padding: 14px 24px; border-bottom: 1px solid var(--border-subtle); font-size: 14px; }
        .matrix-row:last-child { border-bottom: none; }
        .matrix-row.alt { background: color-mix(in oklab, var(--bg-surface) 40%, transparent); }
      `}</style>
    </SiteShell>
  );
}

Object.assign(window, { PagePricing });
