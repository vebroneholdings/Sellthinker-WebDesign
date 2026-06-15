/* global React, DeviceFrame, StateBadge, ScoreChip, CONVERSATIONS, SceneRunner */
const { useMemo: useUiM } = React;

const UI_ROWS = CONVERSATIONS.slice(0, 8);

function IgSmall() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs><linearGradient id="ig-uid" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#FEDA77"/><stop offset="50%" stopColor="#DD2A7B"/><stop offset="100%" stopColor="#515BD4"/>
      </linearGradient></defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#ig-uid)"/>
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.6"/>
    </svg>
  );
}
function WaSmall() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 21 L4.5 16.5 A9 9 0 1 1 8 19.5 Z" fill="#25D366"/>
      <path d="M9.5 9c-.3-.7-.7-.7-1-.7h-.4c-.2 0-.5.1-.8.4-.5.5-1.3 1.5-1.3 3.2 0 1.7 1.3 3.4 1.5 3.6.2.3 2.6 4.2 6.5 5.7 3.2 1.2 3.9.9 4.6.9.7-.1 2.3-.9 2.6-1.8.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.7-.5-.5-.2-2.3-1.1-2.6-1.3-.3-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.2-.5.2-.9 0-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.4-2.2-2.8-.2-.4 0-.6.1-.8.1-.1.3-.4.5-.5l.3-.5c.1-.2 0-.5 0-.6l-.9-2z" fill="#fff"/>
    </svg>
  );
}

function UiSidebar({ scene, t }) {
  const filterHot = scene === 3 && t > 0.3;
  const items = [
    { label: "Priority", count: 12,              active: !filterHot, icon: "⚡" },
    { label: "All",      count: filterHot ? 6 : 23, active: false,  icon: "☰" },
    { label: "Hot",      count: 6,               active: filterHot, icon: "🔥", hot: true },
    { label: "Recovery", count: 3,               active: false,     icon: "↩" },
    { label: "Closed",   count: 47,              active: false,     icon: "✓" },
  ];
  return (
    <aside style={{ borderRight: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: 12, display: "flex", flexDirection: "column", gap: 3 }}>
      <div style={{ padding: "4px 8px 10px", fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-muted)" }}>Inbox</div>
      {items.map(it => (
        <div key={it.label} style={{
          display: "flex", alignItems: "center", gap: 7, borderRadius: "var(--r-sm)", padding: "5px 9px",
          border: `1px solid ${it.active ? "var(--border-strong)" : "transparent"}`,
          background: it.active ? "var(--bg-surface)" : "transparent",
          transition: "all 240ms ease",
        }}>
          <span style={{ fontSize: 11 }}>{it.icon}</span>
          <span style={{ fontSize: 12, flex: 1, color: it.hot ? "oklch(0.50 0.18 22)" : it.active ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: it.active ? 600 : 400 }}>{it.label}</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, background: "var(--bg-muted)", borderRadius: 999, padding: "1px 5px", color: "var(--text-muted)", transition: "all 240ms" }}>{it.count}</span>
        </div>
      ))}
      <div style={{ marginTop: "auto", borderRadius: "var(--r-md)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: 10 }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)" }}>✦ AI assist</div>
        <p style={{ margin: "3px 0 0", fontSize: 10.5, color: "var(--text-secondary)", lineHeight: 1.4 }}>Suggested replies live for hot leads.</p>
      </div>
    </aside>
  );
}

function UiChatList({ scene, t }) {
  const revealN = scene === 0 ? Math.min(UI_ROWS.length, Math.floor(t * (UI_ROWS.length + 1.2))) : UI_ROWS.length;
  const filterHot = scene === 3 && t > 0.3;
  const visible = filterHot ? UI_ROWS.filter(r => r.score === "hot") : UI_ROWS.slice(0, revealN);
  const sel = (scene === 1 || scene === 2) ? "1" : null;
  return (
    <div style={{ display: "flex", flexDirection: "column", background: "var(--bg-base)", minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 35%, transparent)", padding: "7px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, borderRadius: "var(--r-sm)", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "3px 8px", flex: 1 }}>
          <span style={{ fontSize: 10, color: "var(--text-muted)" }}>🔍</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Search conversations</span>
        </div>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-muted)", transition: "all 250ms", flexShrink: 0 }}>{visible.length} chats</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto" }}>
        {visible.map(c => {
          const dimmed = filterHot && c.score !== "hot";
          return (
            <div key={c.id} style={{
              position: "relative", display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 10,
              borderBottom: "1px solid var(--border-subtle)", padding: "9px 14px",
              background: sel === c.id ? "color-mix(in oklab, var(--brand-primary) 7%, transparent)" : "transparent",
              opacity: dimmed ? 0.15 : 1, transition: "opacity 350ms ease",
            }}>
              {sel === c.id && <span style={{ position: "absolute", left: 0, top: 0, height: "100%", width: 3, background: "var(--brand-primary)" }} />}
              <div style={{ position: "relative" }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, oklch(0.86 0.08 55), oklch(0.78 0.10 25))", border: "1px solid var(--border-subtle)" }} />
                <span style={{ position: "absolute", bottom: -1, right: -1, width: 13, height: 13, borderRadius: "50%", background: "var(--bg-base)", border: "1px solid var(--border-subtle)", display: "grid", placeItems: "center" }}>
                  {c.channel === "ig" ? <IgSmall /> : <WaSmall />}
                </span>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.handle}</span>
                  <StateBadge state={c.state} compact={true} />
                </div>
                <p style={{ margin: "1px 0 0", fontSize: 11, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.preview}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                <ScoreChip score={c.score} value={c.scoreValue} />
                <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{c.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const UI_THREAD = [
  { from: "buyer", text: "Hey! Saw the chiffon co-ord on your reel 😍", time: "10:14" },
  { from: "store", text: "Hi Reema! Yes it's our newest drop — which size?", time: "10:18" },
  { from: "buyer", text: "Size M please. Is it in stock?", time: "10:22" },
  { from: "buyer", text: "Available in size M, I'll pay now if it's in stock 🙌", time: "10:23", hot: true },
];

function typeStr(s, p) { return s.slice(0, Math.floor(s.length * Math.max(0, Math.min(1, p)))); }

function UiThreadPane({ scene, t }) {
  const open = scene === 1 || scene === 2;
  const revealN = scene === 1 ? Math.min(UI_THREAD.length, Math.floor(t * (UI_THREAD.length + 1.2))) : open ? UI_THREAD.length : 0;
  const showSuggest = scene === 2 && t > 0.22 && t < 0.78;
  const sent = scene === 2 && t > 0.78;
  const typed = scene === 2 ? typeStr("Yes, M is in stock — sending payment link now ✨", (t - 0.25) / 0.45) : "";

  if (!open) {
    return (
      <aside style={{ borderLeft: "1px solid var(--border-subtle)", background: "var(--bg-surface)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" }}>
        <div style={{ width: 44, height: 44, borderRadius: "var(--r-lg)", background: "var(--bg-surface-2)", display: "grid", placeItems: "center", fontSize: 18, marginBottom: 10 }}>✉</div>
        <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>Pick a conversation</p>
      </aside>
    );
  }
  return (
    <aside style={{ borderLeft: "1px solid var(--border-subtle)", background: "var(--bg-surface)", display: "flex", flexDirection: "column", opacity: open ? 1 : 0, transform: open ? "none" : "translateX(12px)", transition: "opacity 300ms, transform 300ms" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border-subtle)", padding: "9px 14px" }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, oklch(0.86 0.08 55), oklch(0.78 0.10 25))", border: "1px solid var(--border-strong)", flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontWeight: 600, fontSize: 12.5 }}>@reema.boutique</span>
            <IgSmall />
          </div>
          <div style={{ fontSize: 10.5, color: "var(--text-muted)" }}>Active now · Hot lead</div>
        </div>
        <StateBadge state={sent ? "ready" : "action"} />
      </div>
      <div style={{ flex: 1, overflow: "hidden", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8, background: "color-mix(in oklab, var(--bg-surface-2) 25%, transparent)" }}>
        {UI_THREAD.slice(0, revealN).map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "store" ? "flex-end" : "flex-start" }}>
            <div style={{
              position: "relative", maxWidth: "82%", borderRadius: 14, padding: "7px 11px", fontSize: 12, lineHeight: 1.45,
              background: m.from === "store" ? "var(--brand-primary)" : "var(--bg-surface)",
              color: m.from === "store" ? "var(--text-on-brand)" : "var(--text-primary)",
              border: m.from === "store" ? "none" : "1px solid var(--border-subtle)",
              borderBottomRightRadius: m.from === "store" ? 4 : 14,
              borderBottomLeftRadius: m.from === "store" ? 14 : 4,
            }}>
              {m.text}
              <div style={{ marginTop: 2, fontSize: 10, opacity: 0.65 }}>{m.time}</div>
              {m.hot && <span style={{ position: "absolute", top: -8, right: -8, borderRadius: 999, border: "1px solid oklch(0.84 0.10 22)", background: "oklch(0.96 0.06 22)", padding: "1px 6px", fontSize: 9, fontWeight: 700, color: "oklch(0.46 0.18 22)", whiteSpace: "nowrap" }}>Hot · 94</span>}
            </div>
          </div>
        ))}
        {sent && (
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ maxWidth: "82%", borderRadius: 14, borderBottomRightRadius: 4, background: "var(--brand-primary)", color: "var(--text-on-brand)", padding: "7px 11px", fontSize: 12, lineHeight: 1.45 }}>
              Yes, M is in stock — sending payment link now ✨
              <div style={{ marginTop: 2, fontSize: 10, opacity: 0.65 }}>just now</div>
            </div>
          </div>
        )}
      </div>
      <div style={{ position: "relative", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-surface)", padding: "9px 11px" }}>
        {showSuggest && (
          <div style={{
            position: "absolute", bottom: "100%", left: 11, right: 11, marginBottom: 4,
            borderRadius: "var(--r-lg)", border: "1px solid oklch(0.78 0.10 275)", background: "oklch(0.97 0.03 275 / 0.97)",
            padding: "8px 11px", boxShadow: "var(--shadow-lg)",
            opacity: showSuggest ? 1 : 0, transform: showSuggest ? "none" : "translateY(6px)", transition: "all 200ms",
          }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--brand-primary)", fontWeight: 600, marginBottom: 4 }}>✦ Suggested reply</div>
            <p style={{ fontSize: 12, color: "var(--text-primary)", margin: 0 }}>{typed}<span style={{ animation: "uid-blink 0.7s infinite" }}>▍</span></p>
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 7, borderRadius: "var(--r-lg)", border: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--bg-surface-2) 55%, transparent)", padding: "5px 10px" }}>
          <span style={{ flex: 1, fontSize: 11.5, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {scene === 2 && t > 0.7 ? "Yes, M is in stock — sending payment link now ✨" : "Type a message…"}
          </span>
          <button style={{
            width: 26, height: 26, borderRadius: "var(--r-sm)", border: "none", cursor: "pointer", fontSize: 12, display: "grid", placeItems: "center",
            background: scene === 2 && t > 0.7 ? "var(--brand-primary)" : "var(--bg-muted)",
            color: scene === 2 && t > 0.7 ? "var(--text-on-brand)" : "var(--text-muted)",
            transition: "all 280ms",
          }}>→</button>
        </div>
      </div>
    </aside>
  );
}

function UiCursor({ scene, t }) {
  const pos = useUiM(() => {
    if (scene === 0) return { x: 180 + 80 * t, y: 330 - 25 * t, click: false };
    if (scene === 1) return { x: 270, y: 220 + (1 - t) * 60, click: t > 0.45 };
    if (scene === 2) return { x: 550, y: 310 + Math.min(1, t / 0.3) * 110, click: t > 0.68 && t < 0.80 };
    if (scene === 3) return { x: 62 + (1 - t) * 18, y: 195, click: t > 0.18 && t < 0.28 };
    return { x: 220, y: 290, click: false };
  }, [scene, t]);
  return (
    <div style={{ position: "absolute", left: pos.x, top: pos.y, zIndex: 25, pointerEvents: "none", transform: `scale(${pos.click ? 0.82 : 1})`, transition: "left 420ms cubic-bezier(0.34,1.2,0.64,1), top 420ms cubic-bezier(0.34,1.2,0.64,1), transform 100ms" }}>
      <svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 2 L20 12 L12 13 L9 21 Z" fill="white" stroke="oklch(0.20 0.03 270)" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      {pos.click && <span style={{ position: "absolute", left: -8, top: -8, width: 36, height: 36, borderRadius: "50%", border: "2px solid var(--brand-primary)", animation: "uid-ring 0.5s ease-out forwards" }} />}
    </div>
  );
}

function UiFrame({ scene, t }) {
  const url = scene === 1 ? "app.sellthinker.com/inbox/reema-boutique" : scene === 3 ? "app.sellthinker.com/inbox?filter=hot" : "app.sellthinker.com/inbox";
  return (
    <DeviceFrame label="Inbox — All channels" url={url}>
      <div style={{ display: "grid", gridTemplateColumns: "155px 1fr 300px", height: 490, position: "relative", overflow: "hidden" }}>
        <UiSidebar scene={scene} t={t} />
        <UiChatList scene={scene} t={t} />
        <UiThreadPane scene={scene} t={t} />
        <UiCursor scene={scene} t={t} />
      </div>
    </DeviceFrame>
  );
}

function UnifiedInboxDemo() {
  const scenes = [
    { id: "cold-open",    label: "Conversations arrive", duration: 3200, render: t => <UiFrame scene={0} t={t} />, callout: { title: "Two channels, one stream", body: "Instagram DMs and WhatsApp chats land in the same ranked inbox — automatically scored.", position: "tr", tone: "primary" } },
    { id: "open-thread",  label: "Open a chat",          duration: 3800, render: t => <UiFrame scene={1} t={t} />, callout: { title: "Full context, no tab-switching", body: "Click any row. Thread, intent score and stage travel with the buyer across channels.", position: "tl", tone: "violet" } },
    { id: "ai-reply",     label: "Reply with AI",        duration: 4200, render: t => <UiFrame scene={2} t={t} />, callout: { title: "Reply in seconds", body: "Stock-aware suggestions write the message. You hit send. The state updates itself.", position: "br", tone: "green" } },
    { id: "filter-hot",   label: "Filter hot leads",     duration: 3200, render: t => <UiFrame scene={3} t={t} />, callout: { title: "Cut to what closes today", body: "One click on Hot — Instagram and WhatsApp leads mix into a single revenue-ranked list.", position: "bl", tone: "hot" } },
  ];
  return (
    <>
      <SceneRunner scenes={scenes} />
      <style>{`@keyframes uid-blink{0%,100%{opacity:1}50%{opacity:0}}@keyframes uid-ring{from{transform:scale(0.3);opacity:0.7}to{transform:scale(2.5);opacity:0}}`}</style>
    </>
  );
}

Object.assign(window, { UnifiedInboxDemo });
