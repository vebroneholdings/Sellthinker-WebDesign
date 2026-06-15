/* global React, SiteShell, useLead, DeviceFrame, ChatRow, AlertCard, Eyebrow, Icon,
   CONVERSATIONS, FEATURES, FEATURE_GROUPS, featureHref, Reveal */

const { useState: useHS } = React;

/* ---------- Hero ---------- */
function Hero() {
  const { open } = useLead();
  const top = CONVERSATIONS.slice(0, 5);
  return (
    <section className="home-hero">
      <div className="hh-grid-bg" aria-hidden />
      <div className="mw7 hh-grid">
        <div className="hh-copy">
          <Reveal className="pill-eyebrow"><span className="dot" /><span className="t-mono-sm" style={{letterSpacing:"0.12em"}}>SELLTHINKER · OPERATOR SOFTWARE</span></Reveal>
          <Reveal as="h1" className="h-hero mt-5" delay={1}>
            Stop guessing<br/>
            <span style={{color:"var(--text-muted)"}}>which conversation to</span><br/>
            open <span className="hh-underline">first</span>.
          </Reveal>
          <Reveal as="p" className="lede mt-5" delay={2} style={{maxWidth: 36+"em"}}>
            SellThinker reads every Instagram DM and WhatsApp chat, scores buyer intent, surfaces priority, and tells you exactly when and where to act — so you close more in the same hours.
          </Reveal>
          <Reveal className="hh-ctas mt-6" delay={3}>
            <button onClick={() => open("hero")} className="btn-primary-lg">Get early access — $49/mo <Icon name="arrowRight" size={16} /></button>
            <a href="product.html" className="btn-ghost-lg">See it in motion <Icon name="arrowUpRight" size={15} /></a>
          </Reveal>
          <Reveal className="hh-trust mt-7" delay={4}>
            <span>Instagram DM</span><span className="sep">·</span>
            <span>WhatsApp Business</span><span className="sep">·</span>
            <span>200 chats/day · $49</span>
          </Reveal>
        </div>

        <Reveal className="hh-visual" delay={2}>
          <div className="hh-glow" aria-hidden />
          <DeviceFrame label="SellThinker — priority" url="app.sellthinker.com/priority">
            <div>{top.map(c => <ChatRow key={c.id} conv={c} showActions={false} />)}</div>
          </DeviceFrame>
          <div className="hh-alert"><AlertCard compact /></div>
        </Reveal>
      </div>
      <style>{`
        .home-hero { position: relative; overflow: hidden; border-bottom: 1px solid var(--border-subtle);
          background: radial-gradient(80% 60% at 12% 0%, oklch(0.94 0.06 55 / 55%), transparent 60%), radial-gradient(70% 50% at 100% 8%, oklch(0.93 0.05 280 / 50%), transparent 55%), var(--bg-base); }
        .hh-grid-bg { position: absolute; inset: 0; opacity: 0.5; pointer-events: none;
          background-image: linear-gradient(to right, oklch(0.30 0.05 280 / 5%) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.30 0.05 280 / 5%) 1px, transparent 1px);
          background-size: 48px 48px; mask-image: linear-gradient(to bottom, black, transparent 80%); -webkit-mask-image: linear-gradient(to bottom, black, transparent 80%); }
        .hh-grid { position: relative; display: grid; grid-template-columns: 1.05fr 1fr; gap: 48px; align-items: center; padding-top: 80px; padding-bottom: 112px; }
        .hh-underline { position: relative; color: var(--brand-primary); }
        .hh-underline::after { content: ""; position: absolute; left: -2px; right: -2px; bottom: -2px; height: 1px; background: color-mix(in oklab, var(--brand-primary) 40%, transparent); }
        .hh-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
        .hh-trust { display: flex; flex-wrap: wrap; gap: 8px 12px; font-family: var(--f-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted); }
        .hh-trust .sep { color: color-mix(in oklab, var(--text-primary) 25%, transparent); }
        .hh-visual { position: relative; }
        .hh-glow { position: absolute; inset: -32px; z-index: -1; border-radius: 28px; filter: blur(40px); background: linear-gradient(135deg, color-mix(in oklab, var(--brand-primary) 10%, transparent), transparent, color-mix(in oklab, var(--state-recovery) 10%, transparent)); }
        .hh-alert { position: absolute; left: -24px; right: 48px; bottom: -40px; z-index: 10; max-width: 28rem; }
        @media (max-width: 980px) {
          .hh-grid { grid-template-columns: 1fr; gap: 56px; padding-bottom: 80px; }
          .hh-alert { position: static; margin-top: 16px; right: 0; left: 0; max-width: none; }
        }
      `}</style>
    </section>
  );
}

/* ---------- Operator ---------- */
function Operator() {
  const principles = [
    { k: "01", t: "We don't reply for you", d: "SellThinker tells you what to do. You stay in control of every send. (If you want auto-replies, you want Closer.)" },
    { k: "02", t: "We read intent, not keywords", d: "\"Available?\" after 3 days of silence is cold. \"Available in M, paying now\" is hot. Same word. Different signal." },
    { k: "03", t: "We surface, you decide", d: "12 chats ranked every morning. Open this one. Then this one. Stop scrolling for memory." },
  ];
  return (
    <section className="sec-lg bdr-b">
      <div className="mw7">
        <div style={{maxWidth: 48+"rem"}}>
          <Reveal><Eyebrow tone="primary">Operator software · not automation</Eyebrow></Reveal>
          <Reveal as="h2" className="h-sec mt-3" delay={1}>Built for the person<br/>actually doing the closing.</Reveal>
          <Reveal as="p" className="t-body-md mt-5" delay={2} style={{maxWidth: 42+"rem", fontSize: 16}}>
            SellThinker sits in front of every chat you're already in. It scores, sorts, and surfaces — so the conversation that's about to convert isn't buried under the one asking about return policy.
          </Reveal>
        </div>
        <div className="op-grid mt-8">
          {principles.map((p, i) => (
            <Reveal key={p.k} delay={i+1} className="op-card">
              <div className="t-mono-sm" style={{textTransform:"uppercase", letterSpacing:"0.14em", color:"var(--text-muted)"}}>{p.k}</div>
              <h3 className="op-t">{p.t}</h3>
              <p className="op-d">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .op-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .op-card { border: 1px solid var(--border-subtle); background: var(--bg-surface); border-radius: var(--r-lg); padding: 24px; transition: border-color var(--d-base); }
        .op-card:hover { border-color: var(--border-strong); }
        .op-t { font-family: var(--f-display); font-size: 20px; font-weight: 600; letter-spacing: -0.01em; margin: 12px 0 0; }
        .op-d { margin: 12px 0 0; font-size: 14px; line-height: 1.6; color: var(--text-muted); }
        @media (max-width: 860px) { .op-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

/* ---------- Day section ---------- */
function DaySection() {
  const slots = [
    { icon: "sunrise", time: "07:42", label: "Morning", t: "Priority list, sorted", d: "Twelve chats waiting. Three Hot, four Warm, the rest can wait. Open the first one." },
    { icon: "sun", time: "Throughout", label: "All day", t: "States update silently", d: "A buyer sends a screenshot. A cold chat goes warm. You see the change the moment it happens." },
    { icon: "moon", time: "18:15", label: "End of day", t: "Recovery alerts queued", d: "Three leads hit the 3-day cliff. Catch them in their re-engagement window — or lose them." },
  ];
  return (
    <section className="sec-lg bdr-b surf-tint">
      <div className="mw7">
        <Reveal style={{maxWidth: 32+"rem"}}>
          <Eyebrow>A day with SellThinker</Eyebrow>
          <h2 className="h-sec mt-3">From inbox chaos to a list of moves.</h2>
        </Reveal>
        <div className="day-grid mt-7">
          {slots.map((s, i) => (
            <Reveal key={s.time} delay={i+1} className="day-card">
              <div className="day-card-top">
                <span className="day-ico"><Icon name={s.icon} size={20} /></span>
                <span className="t-mono-sm" style={{textTransform:"uppercase", letterSpacing:"0.14em", color:"var(--text-muted)"}}>{s.label} · {s.time}</span>
              </div>
              <h3 className="day-t">{s.t}</h3>
              <p className="day-d">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .day-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border-subtle); border: 1px solid var(--border-subtle); border-radius: var(--r-lg); overflow: hidden; }
        .day-card { background: var(--bg-base); padding: 32px; }
        .day-card-top { display: flex; align-items: center; justify-content: space-between; }
        .day-ico { color: var(--brand-primary); }
        .day-t { font-family: var(--f-display); font-size: 24px; font-weight: 600; letter-spacing: -0.018em; margin: 24px 0 0; }
        .day-d { margin: 12px 0 0; font-size: 14px; color: var(--text-muted); line-height: 1.6; }
        @media (max-width: 860px) { .day-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

/* ---------- Feature grid ---------- */
function FeatureGrid() {
  return (
    <section className="sec-lg bdr-b">
      <div className="mw7">
        <Reveal>
          <Eyebrow tone="primary">Every feature</Eyebrow>
          <h2 className="h-sec mt-3">Seven things you'll stop having to remember.</h2>
        </Reveal>
        <div className="mt-7" style={{display:"flex", flexDirection:"column", gap: 48}}>
          {FEATURE_GROUPS.map(group => (
            <div key={group.label}>
              <Reveal className="fg-grouphead">
                <span className="t-mono-sm" style={{textTransform:"uppercase", letterSpacing:"0.14em", color:"var(--text-muted)"}}>{group.label}</span>
                <span className="fg-rule" />
              </Reveal>
              <div className="fg-grid">
                {group.items.map((f, i) => (
                  <Reveal key={f.slug} delay={(i%4)+1}>
                    <a href={featureHref(f.slug)} className="fg-card">
                      <div className="fg-card-top">
                        <span className="t-mono-sm" style={{textTransform:"uppercase", letterSpacing:"0.14em", color:"var(--text-muted)"}}>{f.slug.replace(/-/g, " ")}</span>
                        <Icon name="arrowUpRight" size={14} className="fg-arrow" />
                      </div>
                      <h4 className="fg-t">{f.title}</h4>
                      <p className="fg-d">{f.desc}</p>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .fg-grouphead { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
        .fg-rule { height: 1px; flex: 1; background: var(--border-subtle); }
        .fg-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border-subtle); border: 1px solid var(--border-subtle); border-radius: var(--r-lg); overflow: hidden; }
        .fg-card { display: block; background: var(--bg-base); padding: 20px; transition: background var(--d-base); }
        .fg-card:hover { background: var(--bg-surface); }
        .fg-card-top { display: flex; align-items: center; justify-content: space-between; }
        .fg-arrow { color: color-mix(in oklab, var(--text-muted) 50%, transparent); transition: color var(--d-fast); }
        .fg-card:hover .fg-arrow { color: var(--brand-primary); }
        .fg-t { font-family: var(--f-display); font-size: 17px; font-weight: 600; letter-spacing: -0.01em; margin: 12px 0 0; }
        .fg-d { margin: 6px 0 0; font-size: 13.5px; color: var(--text-muted); line-height: 1.5; }
        @media (max-width: 1024px) { .fg-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .fg-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

/* ---------- Proof ---------- */
function Proof() {
  return (
    <section className="sec-lg bdr-b surf-tint">
      <div className="mw4" style={{textAlign:"center"}}>
        <Reveal>
          <Eyebrow tone="primary">Voice of operator</Eyebrow>
          <blockquote className="proof-q mt-6">
            "I used to scroll my DMs hoping to remember who I was talking to yesterday. SellThinker just shows me the four people who are ready to pay. I close 30% more in the same hours."
          </blockquote>
          <div className="proof-attr mt-6">Riya M. · Apparel D2C · Mumbai · 180 chats/day</div>
        </Reveal>
      </div>
      <style>{`
        .proof-q { font-family: var(--f-display); font-weight: 500; line-height: 1.25; letter-spacing: -0.015em; font-size: clamp(24px, 3.2vw, 40px); margin: 0; }
        .proof-attr { font-family: var(--f-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted); }
      `}</style>
    </section>
  );
}

function PageHome() {
  return (
    <SiteShell active="home">
      <Hero />
      <Operator />
      <DaySection />
      <FeatureGrid />
      <Proof />
    </SiteShell>
  );
}

Object.assign(window, { PageHome });
