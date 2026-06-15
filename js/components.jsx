/* global React */
/* ============================================================
   SellThinker — primitives + data (ported from repo)
   Loaded after lib.jsx, before shell.jsx and page scripts.
   ============================================================ */

const { useState: useCS, useEffect: useCE, useRef: useCR } = React;

/* ---------- Tiny icon set (lucide-style strokes) ---------- */
const I = {
  arrowRight:  "M5 12h14M13 6l6 6-6 6",
  arrowUpRight:"M7 17 17 7M8 7h9v9",
  check:       "M20 6 9 17l-5-5",
  x:           "M18 6 6 18M6 6l12 12",
  plus:        "M12 5v14M5 12h14",
  minus:       "M5 12h14",
  clock:       "M12 7v5l3 2",
  lock:        "M6 10V8a6 6 0 1 1 12 0v2",
  sunrise:     "M12 2v6M4.2 10.2 5.6 11.6M2 18h2M20 18h2M18.4 11.6l1.4-1.4M22 22H2M8 18a4 4 0 0 1 8 0",
  sun:         "M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4 4.2 19.8M19.8 4.2l-1.4 1.4",
  moon:        "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  alert:       "M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  msg:         "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  file:        "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6",
  sparkles:    "M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15l-1.9-4.1L5.5 9l4.6-1.4L12 3z",
  menu:        "M3 6h18M3 12h18M3 18h18",
  chevron:     "M6 9l6 6 6-6",
};
function Icon({ name, size = 16, stroke = 1.6, className = "", style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      className={className} style={style} aria-hidden="true">
      <path d={I[name]} />
    </svg>
  );
}

/* ---------- Brand glyph ---------- */
function BrandGlyph({ size = 28 }) {
  return <span className="brand-glyph" style={{ width: size, height: size }} aria-hidden="true" />;
}

/* ---------- Platform icons ---------- */
function IgIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <defs>
        <linearGradient id="igc-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEDA77"/><stop offset="25%" stopColor="#F58529"/>
          <stop offset="55%" stopColor="#DD2A7B"/><stop offset="85%" stopColor="#8134AF"/>
          <stop offset="100%" stopColor="#515BD4"/>
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#igc-grad)"/>
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.6"/>
      <circle cx="17.4" cy="6.6" r="1.05" fill="#fff"/>
    </svg>
  );
}
function WaIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 21 L4.5 16.5 A9 9 0 1 1 8 19.5 Z" fill="#25D366"/>
      <path d="M9.2 8.4c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6 0 1.5 1.1 3 1.3 3.2.2.2 2.1 3.4 5.2 4.6 2.6 1 3.1.8 3.7.8.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2.1Z" fill="#fff"/>
    </svg>
  );
}

/* ---------- Data (ported exactly from repo) ---------- */
const CONVERSATIONS = [
  { id:"1", handle:"@reema.boutique", channel:"ig", preview:"Available in size M, I'll pay now if it's in stock", state:"ready", score:"hot", scoreValue:94, time:"2m", hotPulse:true },
  { id:"2", handle:"@kavya.curated", channel:"wa", preview:"Sent screenshot of the chiffon set, wanted price", state:"action", score:"hot", scoreValue:88, time:"11m" },
  { id:"3", handle:"@nuralabel", channel:"ig", preview:"Is the gold-plated chain hypoallergenic?", state:"action", score:"warm", scoreValue:71, time:"28m" },
  { id:"4", handle:"@studio.miel", channel:"wa", preview:"Payment link expired — can you resend?", state:"payment", score:"hot", scoreValue:91, time:"1h" },
  { id:"5", handle:"@arushi.wears", channel:"ig", preview:"Loved the reel! Available in blush?", state:"action", score:"warm", scoreValue:64, time:"1h" },
  { id:"6", handle:"@thelabel.co", channel:"wa", preview:"Hi, I'd asked about the cord set 3 days ago", state:"recovery", score:"warm", scoreValue:58, time:"3d" },
  { id:"7", handle:"@maya.threads", channel:"ig", preview:"Just dropping by, will check later", state:"action", score:"cold", scoreValue:22, time:"4h" },
  { id:"8", handle:"@oorja.studio", channel:"wa", preview:"Got the package! Beautiful 💛", state:"closed", score:"warm", scoreValue:50, time:"1d" },
  { id:"9", handle:"@nida.atelier", channel:"ig", preview:"Available? Asking for my sister", state:"action", score:"cold", scoreValue:31, time:"2d" },
  { id:"10", handle:"@silkroad.in", channel:"wa", preview:"Sending payment now, what's the UPI?", state:"ready", score:"hot", scoreValue:96, time:"5m" },
  { id:"11", handle:"@coco.linens", channel:"ig", preview:"Can I get this stitched to size 8?", state:"action", score:"warm", scoreValue:67, time:"45m" },
  { id:"12", handle:"@blush.bazaar", channel:"wa", preview:"Returning the brown one, exchange?", state:"recovery", score:"cold", scoreValue:38, time:"2d" },
];

const FEATURES = {
  core: [
    { slug:"unified-inbox", title:"Unified inbox", desc:"Instagram + WhatsApp in one view." },
    { slug:"conversation-stage-analysis", title:"Conversation stage analysis", desc:"The backbone every other SellThinker feature reads from." },
    { slug:"daily-priority-list", title:"Daily priority list", desc:"Open this conversation first." },
    { slug:"lead-scoring", title:"Lead scoring", desc:"The whole buyer — score, history, repeat patterns." },
    { slug:"recovery-alerts", title:"Lead recovery intelligence", desc:"The 3-day cliff, caught. The loop, closed." },
    { slug:"product-catalog", title:"Product catalog", desc:"SKUs that speak buyer — audited weekly." },
    { slug:"crm-sync", title:"CRM sync", desc:"Your sheet, live — read back every Monday." },
    { slug:"chatbot-audit", title:"Chatbot audit", desc:"Scan your chat flow. See exactly where it's leaking sales." },
  ],
};
/* Job-to-be-done grouping for nav / footer / homepage grid */
const FEATURE_GROUPS = [
  { label: "Run the day", slugs: ["unified-inbox", "daily-priority-list", "recovery-alerts"] },
  { label: "The intelligence underneath", slugs: ["conversation-stage-analysis", "lead-scoring", "product-catalog", "crm-sync", "chatbot-audit"] },
].map(g => ({ ...g, items: g.slugs.map(s => FEATURES.core.find(f => f.slug === s)) }));
const ALL_FEATURES = [...FEATURES.core];
const featureHref = (slug) => `${slug}.html`;

/* ---------- Eyebrow ---------- */
function Eyebrow({ children, tone = "muted" }) {
  return <div className={`eyebrow-label tone-${tone}`}>{children}</div>;
}

/* ---------- StateBadge ---------- */
const STATE_CFG = {
  ready:    { label: "Ready to close", cls: "st-ready" },
  action:   { label: "Action needed",  cls: "st-action" },
  payment:  { label: "Payment sent",   cls: "st-payment" },
  recovery: { label: "Recovery",       cls: "st-recovery" },
  closed:   { label: "Closed",         cls: "st-closed" },
};
function StateBadge({ state, compact = false }) {
  const c = STATE_CFG[state] || STATE_CFG.action;
  return (
    <span className={`state-badge ${c.cls}`}>
      <span className="sb-dot" />
      {!compact && c.label}
    </span>
  );
}

/* ---------- ScoreChip ---------- */
const SCORE_CFG = { hot: "Hot", warm: "Warm", cold: "Cold" };
function ScoreChip({ score, value }) {
  return (
    <span className={`score-chip sc-${score}`}>
      <span>{SCORE_CFG[score]}</span>
      {value !== undefined && <span className="sc-val">{value}</span>}
    </span>
  );
}

/* ---------- ChatRow ---------- */
function ChatRow({ conv, showActions = true }) {
  return (
    <div className={`chat-row ${conv.hotPulse ? "is-pulse" : ""}`}>
      <div className="cr-avatar-wrap">
        <div className="cr-avatar" />
        <span className="cr-channel">{conv.channel === "ig" ? <IgIcon size={10} /> : <WaIcon size={10} />}</span>
      </div>
      <div className="cr-body">
        <div className="cr-top">
          <span className="cr-handle">{conv.handle}</span>
          <StateBadge state={conv.state} compact />
        </div>
        <p className="cr-preview">{conv.preview}</p>
      </div>
      <div className="cr-right">
        <ScoreChip score={conv.score} value={conv.scoreValue} />
        <span className="cr-time"><Icon name="clock" size={12} />{conv.time}</span>
        {showActions && (
          <div className="cr-actions">
            <button>Reply</button>
            <button>Snooze</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- AlertCard ---------- */
function AlertCard({ compact = false }) {
  return (
    <div className="alert-card">
      <div className="ac-row">
        <div className="ac-icon"><Icon name="alert" size={16} /></div>
        <div className="ac-main">
          <div className="ac-head">
            <span className="ac-tag">Recovery window</span>
            <span className="ac-dot">·</span>
            <span className="ac-handle">@kavya.curated</span>
          </div>
          <div className="ac-meta">
            <span>Last reply: <b>3d 4h ago</b></span>
            <span>Score then: <b>Warm · 74</b></span>
            <span>Reach out within: <b>6h</b></span>
            <span>Pattern: <b>Catalogue revisit</b></span>
          </div>
          {!compact && (
            <div className="ac-suggest">
              <div className="ac-suggest-label"><Icon name="msg" size={12} /><span>Suggested opening</span></div>
              <p>"Hi Kavya, the chiffon set you were asking about just went into a 20% Friday window — wanted to catch you before it ends."</p>
            </div>
          )}
          <div className="ac-buttons">
            <button className="ac-btn-primary">Open in WhatsApp</button>
            <button className="ac-btn">Snooze 1h</button>
            <button className="ac-btn">Mark resolved</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- DeviceFrame (browser chrome) ---------- */
function DeviceFrame({ children, label, url, className = "" }) {
  const display = url || `app.sellthinker.com/${(label || "inbox").toLowerCase().replace(/\s+/g, "-")}`;
  const title = label || "SellThinker — Inbox";
  return (
    <div className={`device-frame ${className}`}>
      <div className="df-tabbar">
        <div className="df-lights">
          <span style={{ background: "#ff5f57" }} />
          <span style={{ background: "#febc2e" }} />
          <span style={{ background: "#28c840" }} />
        </div>
        <div className="df-tab">
          <span className="df-tab-icon" />
          <span className="df-tab-title">{title}</span>
        </div>
        <button className="df-plus"><Icon name="plus" size={13} /></button>
      </div>
      <div className="df-urlbar">
        <div className="df-nav-icons">
          <Icon name="arrowRight" size={13} style={{ transform: "rotate(180deg)" }} />
          <Icon name="arrowRight" size={13} />
        </div>
        <div className="df-url">
          <Icon name="lock" size={11} style={{ color: "oklch(0.55 0.15 152)" }} />
          <span>{display}</span>
        </div>
        <div className="df-avatar" />
      </div>
      <div className="df-body">{children}</div>
    </div>
  );
}

/* ---------- FAQ (accordion) ---------- */
function FAQ({ items }) {
  const [open, setOpen] = useCS(null);
  return (
    <div className="faq">
      {items.map((it, i) => (
        <div key={i} className={`faq-item ${open === i ? "is-open" : ""}`}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span>{it.q}</span>
            <span className="plus" aria-hidden />
          </button>
          <div className="faq-a"><div className="faq-a-inner">{it.a}</div></div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  Icon, BrandGlyph, IgIcon, WaIcon, Eyebrow,
  StateBadge, ScoreChip, ChatRow, AlertCard, DeviceFrame, FAQ,
  CONVERSATIONS, FEATURES, FEATURE_GROUPS, ALL_FEATURES, featureHref,
});
