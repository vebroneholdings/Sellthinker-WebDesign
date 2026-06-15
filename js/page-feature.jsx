/* global React, SiteShell, useLead, DeviceFrame, ChatRow, StateBadge, ScoreChip,
   Icon, IgIcon, WaIcon, CONVERSATIONS, ALL_FEATURES, featureHref, Reveal,
   UnifiedInboxDemo, ConversationStageDemo, DailyPriorityListDemo, LeadScoringDemo, RecoveryIntelDemo */

/* ============================================================
   Feature mockups (light, repo-flavored)
   ============================================================ */
function Mk_PriorityList({ slice = [0, 6] }) {
  const rows = CONVERSATIONS.slice(slice[0], slice[1]);
  return <div>{rows.map(c => <ChatRow key={c.id} conv={c} showActions={false} />)}</div>;
}

function Mk_Stages() {
  const defs = [
    ["ready", "Sending UPI, asking for link, 'I'll take it'."],
    ["action", "Question pending — needs your reply to move."],
    ["payment", "Link sent, awaiting confirmation."],
    ["recovery", "Stalled 2–4 days. Re-engagement window open."],
    ["closed", "Paid & shipped — or politely lost."],
  ];
  return (
    <div className="mk-stages">
      {defs.map(([s, d], i) => (
        <div key={s} className="mk-stage-row">
          <span className="mk-stage-n">0{i + 1}</span>
          <StateBadge state={s} />
          <span className="mk-stage-d">{d}</span>
        </div>
      ))}
      <style>{`
        .mk-stages { padding: 20px; display: flex; flex-direction: column; gap: 8px; }
        .mk-stage-row { display: grid; grid-template-columns: 28px 140px 1fr; gap: 14px; align-items: center; padding: 12px; border: 1px solid var(--border-subtle); border-radius: var(--r-md); background: var(--bg-surface); }
        .mk-stage-n { font-family: var(--f-mono); font-size: 12px; color: var(--text-muted); }
        .mk-stage-d { font-size: 13px; color: var(--text-muted); }
        @media (max-width: 600px) { .mk-stage-row { grid-template-columns: 24px 1fr; } .mk-stage-d { grid-column: 1 / -1; } }
      `}</style>
    </div>
  );
}

function Mk_Recovery() {
  return <div style={{ padding: 24 }}>{React.createElement(window.AlertCard, {})}</div>;
}

function Mk_WeeklyReport() {
  const bars = [42, 64, 71, 58, 82, 49, 36];
  return (
    <div className="mk-report">
      <div className="mk-report-top">
        <div><div className="mk-report-num">38%</div><div className="t-mono-sm" style={{ color: "var(--text-muted)" }}>HOT → CLOSED</div></div>
        <div><div className="mk-report-num" style={{ color: "var(--state-closed)" }}>₹2.4L</div><div className="t-mono-sm" style={{ color: "var(--text-muted)" }}>EST. CLOSED</div></div>
        <div><div className="mk-report-num" style={{ color: "var(--state-recovery)" }}>11</div><div className="t-mono-sm" style={{ color: "var(--text-muted)" }}>LEAKED</div></div>
      </div>
      <div className="mk-report-bars">{bars.map((h, i) => <div key={i} style={{ height: `${h}%` }} />)}</div>
      <div className="t-mono-sm" style={{ color: "var(--text-muted)", letterSpacing: "0.12em" }}>CLOSES BY DAY · MON–SUN</div>
      <style>{`
        .mk-report { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .mk-report-top { display: flex; gap: 32px; flex-wrap: wrap; }
        .mk-report-num { font-family: var(--f-display); font-size: 32px; font-weight: 600; letter-spacing: -0.025em; line-height: 1; }
        .mk-report-bars { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; height: 96px; align-items: end; }
        .mk-report-bars > div { background: linear-gradient(to top, var(--brand-primary), var(--brand-primary-hover)); border-radius: 3px 3px 0 0; }
      `}</style>
    </div>
  );
}

function Mk_Catalog() {
  const rows = [
    ["Ivory chiffon co-ord set", ["the ivory one", "chiffon set", "white coord"], "In stock"],
    ["Gold-plated layered chain", ["gold chain", "the layered one"], "2 left"],
    ["Blush satin slip dress", ["blush dress", "that reel dress"], "In stock"],
  ];
  return (
    <div className="mk-cat">
      {rows.map(([sku, aliases, stock], i) => (
        <div key={i} className="mk-cat-row">
          <div className="mk-cat-thumb" />
          <div className="mk-cat-main">
            <div className="mk-cat-sku">{sku}</div>
            <div className="mk-cat-aliases">{aliases.map(a => <span key={a}>"{a}"</span>)}</div>
          </div>
          <span className={`mk-cat-stock ${stock === "2 left" ? "low" : ""}`}>{stock}</span>
        </div>
      ))}
      <style>{`
        .mk-cat { padding: 8px; }
        .mk-cat-row { display: grid; grid-template-columns: 40px 1fr auto; gap: 14px; align-items: center; padding: 14px; border-bottom: 1px solid var(--border-subtle); }
        .mk-cat-row:last-child { border-bottom: none; }
        .mk-cat-thumb { width: 40px; height: 40px; border-radius: 8px; background: linear-gradient(135deg, oklch(0.88 0.06 60), oklch(0.80 0.09 30)); }
        .mk-cat-sku { font-size: 14px; font-weight: 600; color: var(--text-primary); }
        .mk-cat-aliases { margin-top: 4px; display: flex; flex-wrap: wrap; gap: 6px; }
        .mk-cat-aliases span { font-family: var(--f-mono); font-size: 11px; padding: 2px 7px; border-radius: var(--r-pill); background: var(--bg-muted); color: var(--text-muted); }
        .mk-cat-stock { font-family: var(--f-mono); font-size: 11px; color: var(--state-closed); }
        .mk-cat-stock.low { color: var(--state-recovery); }
      `}</style>
    </div>
  );
}

function mockupFor(slug) {
  switch (slug) {
    case "unified-inbox":               return { node: <UnifiedInboxDemo />,      wide: true, bare: true };
    case "conversation-stage-analysis": return { node: <ConversationStageDemo />, wide: true, bare: true };
    case "daily-priority-list":         return { node: <DailyPriorityListDemo />, wide: true, bare: true };
    case "lead-scoring":      return { node: <LeadScoringDemo />, wide: true, bare: true };
    case "recovery-alerts":   return { node: <RecoveryIntelDemo />, wide: true, bare: true };
    case "product-catalog":   return { node: <ProductCatalogDemo />, wide: true, bare: true };
    case "crm-sync":          return { node: <CrmSyncDemo />, wide: true, bare: true };
    default:                  return { node: <Mk_PriorityList slice={[0, 6]} />, label: "SellThinker" };
  }
}

/* ============================================================
   Feature page template
   ============================================================ */
function FeatureCTA() {
  const { open } = useLead();
  return <button onClick={() => open("feature")} className="btn-primary-lg">Get early access <Icon name="arrowRight" size={16} /></button>;
}

function FeaturePage({ c }) {
  const mk = mockupFor(c.slug);
  const related = (c.tieIns || []).map(s => ALL_FEATURES.find(f => f.slug === s)).filter(Boolean);
  return (
    <SiteShell active="features">
      {/* Hero */}
      <section className="warm-canvas bdr-b">
        <div className="mw6" style={{ paddingTop: 80, paddingBottom: 56 }}>
          <Reveal className="pill-eyebrow"><span className="dot" /><span>{c.eyebrow}</span></Reveal>
          <Reveal as="h1" className="h-feat mt-4" delay={1} style={{ maxWidth: 18 + "ch" }}>{c.title}</Reveal>
          <Reveal as="p" className="lede mt-5" delay={2} style={{ maxWidth: 46 + "rem" }}>{c.lede}</Reveal>
          <Reveal className="hh-ctas mt-7" delay={3}>
            <FeatureCTA />
            <a href="product.html" className="btn-ghost-lg">See the whole product</a>
          </Reveal>
        </div>
      </section>

      {/* Mockup */}
      <section className="bdr-b surf-tint">
        <div className={mk.wide ? "mw7" : "mw6"} style={{ paddingTop: 64, paddingBottom: 80 }}>
          {mk.bare
              ? mk.node
              : (
                <Reveal>
                  <DeviceFrame label={mk.label || c.title}>{mk.node}</DeviceFrame>
                </Reveal>
              )}
        </div>
      </section>

      {/* Pillars */}
      <section className="bdr-b">
        <div className="mw6" style={{ paddingTop: 64, paddingBottom: 80 }}>
          <Reveal as="h2" className="h-sec" style={{ maxWidth: 32 + "rem" }}>What makes it different</Reveal>
          <div className={`feat-3 ${c.pillars.length === 4 ? "cols-2" : ""} mt-7`}>
            {c.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i + 1} className="feat-card">
                <div className="feat-card-t">{p.title}</div>
                <p className="feat-card-d">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bdr-b surf-tint">
        <div className="mw6" style={{ paddingTop: 64, paddingBottom: 80 }}>
          <div className="feat-how-head">
            <Reveal as="h2" className="h-sec" style={{ maxWidth: 32 + "rem" }}>How it works</Reveal>
            <Reveal as="p" className="t-body-md" delay={1} style={{ maxWidth: 28 + "rem", fontSize: 15 }}>No setup theater. Connect your channels and the patterns start surfacing inside the first hour.</Reveal>
          </div>
          <div className={`feat-3 ${c.steps.length === 4 ? "cols-2" : ""} mt-7`}>
            {c.steps.map((s, i) => (
              <Reveal key={s.title} delay={i + 1} className="feat-card">
                <span className="feat-step-n">0{i + 1}</span>
                <div className="feat-card-t mt-3">{s.title}</div>
                <p className="feat-card-d">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bdr-b">
        <div className="mw6" style={{ paddingTop: 64, paddingBottom: 80 }}>
          <Reveal as="h2" className="h-sec" style={{ maxWidth: 32 + "rem" }}>What changes for you</Reveal>
          <ul className="feat-outcomes mt-7">
            {c.outcomes.map((o, i) => (
              <Reveal key={o} as="li" delay={(i % 2) + 1} className="feat-outcome">
                <span className="feat-check"><Icon name="check" size={14} /></span>
                <span>{o}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bdr-b surf-tint">
        <div className="mw3" style={{ paddingTop: 64, paddingBottom: 80 }}>
          <Reveal as="h2" className="h-sec">Questions</Reveal>
          <Reveal className="feat-faq mt-7" delay={1}>
            {c.faq.map(f => (
              <details key={f.q} className="feat-det">
                <summary><span>{f.q}</span><span className="feat-det-plus">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bdr-b">
          <div className="mw6" style={{ paddingTop: 64, paddingBottom: 80 }}>
            <Reveal as="h2" className="h-sec">{c.tieInsLabel || "Pairs well with"}</Reveal>
            <div className="feat-3 mt-7">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i + 1}>
                  <a href={featureHref(r.slug)} className="feat-rel">
                    <div className="feat-card-t">{r.title}</div>
                    <p className="feat-card-d">{r.desc}</p>
                    <span className="feat-rel-more">Read more <Icon name="arrowRight" size={13} /></span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="warm-canvas">
        <div className="mw4" style={{ paddingTop: 80, paddingBottom: 80, textAlign: "center" }}>
          <Reveal as="h2" className="h-feat">Ready to see SellThinker on your inbox?</Reveal>
          <Reveal as="p" className="lede mt-4" delay={1}>Two minutes to connect. First priority list in your inbox tomorrow morning.</Reveal>
          <Reveal className="hh-ctas mt-7" delay={2} style={{ justifyContent: "center" }}>
            <FeatureCTA />
            <a href="chatbot-audit.html" className="btn-ghost-lg">Try the free audit</a>
          </Reveal>
        </div>
      </section>

      <style>{`
        .feat-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .feat-3.cols-2 { grid-template-columns: repeat(2, 1fr); }
        @media (max-width: 860px) { .feat-3, .feat-3.cols-2 { grid-template-columns: 1fr; } }
        .feat-card { border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: var(--r-xl); padding: 24px; box-shadow: var(--shadow-sm); }
        .feat-card-t { font-family: var(--f-display); font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
        .feat-card-d { margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: var(--text-muted); }
        .feat-step-n { font-family: var(--f-display); font-size: 44px; font-weight: 700; line-height: 1; color: color-mix(in oklab, var(--brand-primary) 20%, transparent); }
        .feat-how-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
        .feat-outcomes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 768px) { .feat-outcomes { grid-template-columns: 1fr; } }
        .feat-outcome { display: flex; gap: 12px; align-items: flex-start; border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: var(--r-md); padding: 16px; box-shadow: var(--shadow-sm); }
        .feat-check { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: oklch(0.92 0.08 152); color: oklch(0.40 0.14 152); margin-top: 1px; }
        .feat-outcome span:last-child { font-size: 14.5px; line-height: 1.55; color: color-mix(in oklab, var(--text-primary) 90%, transparent); }
        .feat-faq { border: 1px solid var(--border-subtle); border-radius: var(--r-xl); background: var(--bg-surface); box-shadow: var(--shadow-sm); overflow: hidden; }
        .feat-det { padding: 20px; border-bottom: 1px solid var(--border-subtle); }
        .feat-det:last-child { border-bottom: none; }
        .feat-det summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; cursor: pointer; list-style: none; font-family: var(--f-display); font-size: 16px; font-weight: 600; }
        .feat-det summary::-webkit-details-marker { display: none; }
        .feat-det-plus { color: var(--text-muted); transition: transform var(--d-base); }
        .feat-det[open] .feat-det-plus { transform: rotate(45deg); }
        .feat-det p { margin: 12px 0 0; font-size: 14.5px; line-height: 1.6; color: var(--text-muted); }
        .feat-rel { display: block; border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: var(--r-xl); padding: 20px; box-shadow: var(--shadow-sm); transition: border-color var(--d-base), box-shadow var(--d-base); }
        .feat-rel:hover { border-color: var(--border-strong); box-shadow: var(--shadow-md); }
        .feat-rel-more { margin-top: 16px; display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 500; color: var(--brand-primary); opacity: 0; transition: opacity var(--d-fast); }
        .feat-rel:hover .feat-rel-more { opacity: 1; }
      `}</style>
    </SiteShell>
  );
}

function PageFeature() {
  const slug = window.__FEATURE_SLUG || new URLSearchParams(location.search).get("f") || "lead-scoring";
  const c = FEATURE_CONTENT[slug];
  if (!c) {
    return (
      <SiteShell>
        <div style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: 40, textAlign: "center" }}>
          <div>
            <h1 className="h-sec">Feature not found</h1>
            <p className="t-body-md mt-3">That feature page doesn't exist yet. <a href="index.html" style={{ color: "var(--brand-primary)" }}>Back home →</a></p>
          </div>
        </div>
      </SiteShell>
    );
  }
  React.useEffect(() => { document.title = `${c.title.split(".")[0]} — SellThinker`; }, [c]);
  return <FeaturePage c={{ ...c, slug }} />;
}

Object.assign(window, { PageFeature, FeaturePage });
