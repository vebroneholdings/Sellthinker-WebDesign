/* global React, SiteShell, useLead, DeviceFrame, ChatRow, StateBadge, ScoreChip,
   AlertCard, Icon, CONVERSATIONS, Reveal, featureHref,
   UnifiedInboxDemo, ConversationStageDemo, DailyPriorityListDemo, LeadScoringDemo */

const { useState: usePrS, useEffect: usePrE, useRef: usePrR } = React;

/* ---------- Hero ---------- */
function ProductHero() {
  const { open } = useLead();
  return (
    <section className="pr-hero bdr-b">
      <div className="hh-grid-bg" aria-hidden />
      <div className="mw6 pr-hero-inner">
        <Reveal className="pill-eyebrow"><span className="dot" /><span>The product · a guided tour</span></Reveal>
        <Reveal as="h1" className="h-hero mt-5" delay={1} style={{ maxWidth: 16 + "ch" }}>
          Watch a chaotic inbox<br/>become <span style={{ color: "var(--brand-primary)" }}>a list of moves.</span>
        </Reveal>
        <Reveal as="p" className="lede mt-5" delay={2} style={{ maxWidth: 40 + "rem" }}>
          Six features, one loop: read every chat, name its stage, score the buyer, rank your day, catch the cliff, and read it all back on Monday. Scroll through the whole thing.
        </Reveal>
        <Reveal className="hh-ctas mt-7" delay={3}>
          <button onClick={() => open("product-hero")} className="btn-primary-lg">Get early access — $49/mo <Icon name="arrowRight" size={16} /></button>
          <a href="#tour" className="btn-ghost-lg">Start the tour</a>
        </Reveal>
      </div>
      <style>{`
        .pr-hero { position: relative; overflow: hidden; background: radial-gradient(80% 60% at 12% 0%, oklch(0.94 0.06 55 / 55%), transparent 60%), radial-gradient(70% 50% at 100% 8%, oklch(0.93 0.05 280 / 50%), transparent 55%), var(--bg-base); }
        .pr-hero-inner { position: relative; padding: 88px 24px 88px; text-align: center; display: flex; flex-direction: column; align-items: center; }
        .pr-hero-inner .pill-eyebrow, .pr-hero-inner .hh-ctas { justify-content: center; }
      `}</style>
    </section>
  );
}

/* ---------- Chapter (sticky-ish alternating) ---------- */
function Chapter({ n, eyebrow, title, body, children, flip, tint }) {
  return (
    <section className={`pr-chap bdr-b ${tint ? "surf-tint" : ""}`}>
      <div className="mw7">
        <div className={`pr-chap-grid ${flip ? "flip" : ""}`}>
          <div className="pr-chap-copy">
            <Reveal className="pr-chap-n">{n}</Reveal>
            <Reveal delay={1}><div className="eyebrow-label tone-primary">{eyebrow}</div></Reveal>
            <Reveal as="h2" className="h-sec mt-3" delay={1}>{title}</Reveal>
            <Reveal as="p" className="t-body-md mt-4" delay={2} style={{ fontSize: 16, maxWidth: 34 + "rem" }}>{body}</Reveal>
          </div>
          <Reveal className="pr-chap-vis" delay={2}>{children}</Reveal>
        </div>
      </div>
      <style>{`
        .pr-chap { padding: 88px 0; }
        .pr-chap-grid { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 56px; align-items: center; }
        .pr-chap-grid.flip .pr-chap-copy { order: 2; }
        .pr-chap-grid.flip .pr-chap-vis { order: 1; }
        .pr-chap-n { font-family: var(--f-mono); font-size: 13px; letter-spacing: 0.16em; color: color-mix(in oklab, var(--brand-primary) 60%, transparent); }
        @media (max-width: 980px) { .pr-chap-grid { grid-template-columns: 1fr; gap: 32px; } .pr-chap-grid.flip .pr-chap-copy, .pr-chap-grid.flip .pr-chap-vis { order: 0; } }
      `}</style>
    </section>
  );
}

/* ---------- Animated demo wrapper ---------- */
function AnimChapter({ n, eyebrow, title, body, children, tint }) {
  return (
    <section className={`pr-chap bdr-b ${tint ? "surf-tint" : ""}`}>
      <div className="mw7">
        <div className="pr-anim-hd">
          <Reveal className="pr-chap-n">{n}</Reveal>
          <Reveal delay={1}><div className="eyebrow-label tone-primary">{eyebrow}</div></Reveal>
          <Reveal as="h2" className="h-sec mt-3" delay={1}>{title}</Reveal>
          <Reveal as="p" className="t-body-md mt-4" delay={2} style={{ fontSize: 16, maxWidth: 40 + "rem" }}>{body}</Reveal>
        </div>
        <Reveal className="pr-anim-vis" delay={2}>{children}</Reveal>
      </div>
      <style>{`
        .pr-anim-hd { padding-top: 64px; padding-bottom: 24px; }
        .pr-anim-vis { padding-bottom: 64px; }
      `}</style>
    </section>
  );
}



function SceneRecovery() {
  return <div style={{ maxWidth: 460 }}><AlertCard /></div>;
}

function SceneReport() {
  const bars = [42, 64, 71, 58, 82, 49, 36];
  return (
    <div className="device-frame">
      <div className="df-tabbar"><div className="df-lights"><span style={{background:"#ff5f57"}}/><span style={{background:"#febc2e"}}/><span style={{background:"#28c840"}}/></div><div className="df-tab"><span className="df-tab-icon"/><span className="df-tab-title">SellThinker — weekly report</span></div></div>
      <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {[["38%", "HOT → CLOSED", "var(--text-primary)"], ["₹2.4L", "EST. CLOSED", "var(--state-closed)"], ["11", "LEAKED", "var(--state-recovery)"]].map(([n, l, col]) => (
            <div key={l}><div style={{ fontFamily: "var(--f-display)", fontSize: 30, fontWeight: 600, letterSpacing: "-0.025em", color: col }}>{n}</div><div className="t-mono-sm" style={{ color: "var(--text-muted)" }}>{l}</div></div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6, height: 88, alignItems: "end" }}>
          {bars.map((h, i) => <div key={i} style={{ height: `${h}%`, background: "linear-gradient(to top, var(--brand-primary), var(--brand-primary-hover))", borderRadius: "3px 3px 0 0" }} />)}
        </div>
      </div>
    </div>
  );
}

function PageProduct() {
  const { open } = useLead();
  return (
    <SiteShell active="product">
      <ProductHero />
      <div id="tour" />
      <AnimChapter n="01 / 06" eyebrow="Unified inbox" title="Every chat, one ranked view." body="Instagram DMs and WhatsApp threads land in a single inbox — channel marked, never separated. Story-reply noise folds down; real buying conversations float up.">
        <UnifiedInboxDemo />
      </AnimChapter>
      <AnimChapter n="02 / 06" eyebrow="Conversation stage analysis" title="Every chat gets a stage. Re-evaluated on every reply." body="Browsing, Action needed, Ready to close, Recovery, Closed. The backbone every other feature reads from — assigned automatically, explained on hover, overridable in a click." tint>
        <ConversationStageDemo />
      </AnimChapter>
      <AnimChapter n="03 / 06" eyebrow="Daily priority list" title="Open this conversation first. Then this one." body="A ranked list of the chats that matter today, capped at what you can handle. By chat ten you've covered most of the day's revenue.">
        <DailyPriorityListDemo />
      </AnimChapter>
      <AnimChapter n="04 / 06" eyebrow="Lead scoring" title="Know this buyer, not just this chat." body="A profile built from every conversation, every order, every signal. See who they are as a buyer — their archetype, their history, and exactly what you should send them today." tint>
        <LeadScoringDemo />
      </AnimChapter>
      <Chapter n="05 / 06" eyebrow="Lead recovery intelligence" title="Recover leads before they're cold." body="When a fading lead hits its recovery window, SellThinker pings you — with a context-aware opening based on what they asked and what's in stock.">
        <SceneRecovery />
      </Chapter>
      <Chapter n="06 / 06" eyebrow="CRM sync · the Monday summary" title="Your sheet all week. One summary every Monday." body="Leads, closes, and recoveries stream live into the sheet you already trust — then Monday morning reads it back: outcomes, not events, plus three things to try this week." flip tint>
        <SceneReport />
      </Chapter>

      <section className="warm-canvas">
        <div className="mw4" style={{ padding: "88px 24px", textAlign: "center" }}>
          <Reveal as="h2" className="h-feat">That's the whole loop.</Reveal>
          <Reveal as="p" className="lede mt-4" delay={1}>Read, stage, score, rank, recover, report. Two minutes to connect — first priority list in your inbox tomorrow.</Reveal>
          <Reveal className="hh-ctas mt-7" delay={2} style={{ justifyContent: "center" }}>
            <button onClick={() => open("product-final")} className="btn-primary-lg">Get early access <Icon name="arrowRight" size={16} /></button>
            <a href="pricing.html" className="btn-ghost-lg">See pricing</a>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}

Object.assign(window, { PageProduct });
