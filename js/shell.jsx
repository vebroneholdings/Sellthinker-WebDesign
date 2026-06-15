/* global React, BrandGlyph, Icon, IgIcon, WaIcon, FEATURES, FEATURE_GROUPS, ALL_FEATURES, featureHref */
/* ============================================================
   SellThinker — site shell (drawer, nav, footer, pricing strip)
   ============================================================ */

const { useState: useSS, useEffect: useSE, useRef: useSR, createContext, useContext, useCallback } = React;

/* ---------- Lead form drawer + context ---------- */
const LeadCtx = createContext(null);
function useLead() {
  const ctx = useContext(LeadCtx);
  return ctx || { open: () => {} };
}

/* maps a CTA source → the most relevant demo to offer on the thank-you screen */
const LEAD_DEMOS = {
  recovery: { href: "recovery-alerts.html", label: "lead recovery" },
  scoring:  { href: "lead-scoring.html",    label: "lead scoring" },
  priority: { href: "daily-priority-list.html", label: "daily priority" },
  inbox:    { href: "unified-inbox.html",   label: "unified inbox" },
};
function demoForSource(source = "") {
  const key = Object.keys(LEAD_DEMOS).find(k => String(source).toLowerCase().includes(k));
  return LEAD_DEMOS[key] || { href: "product.html", label: "the product" };
}
function detectTZ() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone"; }
  catch (e) { return "your time zone"; }
}

function LeadProvider({ children }) {
  const [isOpen, setIsOpen] = useSS(false);
  const [source, setSource] = useSS(undefined);
  const [mode, setMode] = useSS("earlyaccess");   // "earlyaccess" | "audit"
  const [step, setStep] = useSS("form");          // "form" | "thanks" | "booked"
  const [submitted, setSubmitted] = useSS(null);
  const [slot, setSlot] = useSS(null);
  // early-access qualifiers
  const [vol, setVol] = useSS("50–150");
  const [chan, setChan] = useSS("Both");
  const [cat, setCat] = useSS("Apparel");
  const [aov, setAov] = useSS("$25–75");
  // audit qualifiers
  const [platform, setPlatform] = useSS("ManyChat");
  const [leak, setLeak] = useSS("Leads go cold");
  const [files, setFiles] = useSS([]);

  const open = useCallback((s, opts = {}) => {
    setSubmitted(null); setStep("form"); setSlot(null); setFiles([]);
    setSource(s); setMode(opts.mode || "earlyaccess"); setIsOpen(true);
  }, []);

  useSE(() => {
    const onKey = (e) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useSE(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(String(Math.floor(400 + Math.random() * 600)).padStart(5, "0"));
    setStep("thanks");
  };

  const tz = detectTZ();
  const slots = ["Tomorrow · 10:00", "Tomorrow · 14:30", "Thu · 09:00", "Thu · 16:00"];
  const demo = demoForSource(source);
  const isAudit = mode === "audit";

  const seg = (val, setVal, opts, cls = "") => (
    <div className={`ld-seg ${cls}`}>
      {opts.map(v => (
        <button type="button" key={v} className={val === v ? "on" : ""} onClick={() => setVal(v)}>{v}</button>
      ))}
    </div>
  );

  return (
    <LeadCtx.Provider value={{ open }}>
      {children}
      {isOpen && (
        <div className="lead-portal">
          <div className="lead-scrim" onClick={() => setIsOpen(false)} />
          <aside className="lead-drawer" role="dialog" aria-modal="true" aria-label={isAudit ? "Get your free audit" : "Get early access"}>
            <div className="ld-head">
              <div>
                <div className="ld-eyebrow">{isAudit ? "Free chatbot audit" : (source || "early access")}</div>
                <div className="ld-title">
                  {isAudit ? "Get my free audit"
                    : step === "form" ? "Get early access"
                    : step === "booked" ? "You're booked"
                    : "You're on the list"}
                </div>
              </div>
              <button className="ld-close" onClick={() => setIsOpen(false)} aria-label="Close"><Icon name="x" size={16} /></button>
            </div>

            {/* ---------- EARLY ACCESS · capture ---------- */}
            {!isAudit && step === "form" && (
              <form className="ld-form" onSubmit={submit}>
                {/* price reveal — shown BEFORE the email field */}
                <div className="ld-price">
                  <div className="ld-price-row">
                    <div>
                      <div className="ld-price-eyebrow">SellThinker Signals</div>
                      <div className="ld-price-num">$49<span>/mo</span></div>
                    </div>
                    <span className="ld-price-badge">Early access — launching soon</span>
                  </div>
                  <p className="ld-price-sub">Reads, scores, and alerts you on every chat. You stay in control of every message — SellThinker never sends anything for you.</p>
                </div>
                <label className="ld-field"><span>Work email</span><input required type="email" placeholder="you@brand.com" /></label>
                <div className="ld-field"><span>Average daily conversations</span>{seg(vol, setVol, ["<50","50–150","150–500","500+"])}</div>
                <div className="ld-field"><span>Where do you close most sales?</span>{seg(chan, setChan, ["IG DM","WhatsApp","Both"], "cols-3")}</div>
                <div className="ld-field"><span>What do you sell?</span>{seg(cat, setCat, ["Apparel","Jewelry","Beauty","Home","Other"], "wrap")}</div>
                <div className="ld-field"><span>Average order value</span>{seg(aov, setAov, ["<$25","$25–75","$75–200","$200+"])}</div>
                <button type="submit" className="btn btn-primary btn-block">Get early access</button>
                <p className="ld-fine">No card · launching soon · unsubscribe anytime</p>
              </form>
            )}

            {/* ---------- EARLY ACCESS · thank-you + booking ---------- */}
            {!isAudit && step === "thanks" && (
              <div className="ld-success">
                <div className="ld-check"><Icon name="check" size={24} /></div>
                <h3>You're on the early-access list.</h3>
                <p>We'll email you the moment access opens. Want to skip the line? Grab 15 minutes with a founder.</p>
                <div className="ld-book">
                  <div className="ld-book-head">
                    <div className="ld-book-title">Book a 15-min fit call</div>
                    <div className="ld-book-tz"><Icon name="clock" size={12} /> Times shown in {tz}</div>
                  </div>
                  <div className="ld-slots">
                    {slots.map(s => (
                      <button key={s} onClick={() => { setSlot(s); setStep("booked"); }}>{s}</button>
                    ))}
                  </div>
                </div>
                <a className="ld-while" href={demo.href}>While you wait — watch the {demo.label} demo <Icon name="arrowRight" size={14} /></a>
                <div className="ld-receipt">Lead receipt · #{submitted}</div>
              </div>
            )}

            {/* ---------- EARLY ACCESS · booked ---------- */}
            {!isAudit && step === "booked" && (
              <div className="ld-success">
                <div className="ld-check"><Icon name="check" size={24} /></div>
                <h3>You're booked — {slot}.</h3>
                <p>A calendar invite is on its way to your inbox. We'll keep it to 15 minutes, no slides.</p>
                <a className="ld-while" href={demo.href}>While you wait — watch the {demo.label} demo <Icon name="arrowRight" size={14} /></a>
                <div className="ld-receipt">Call confirmed · {slot} · {tz}</div>
              </div>
            )}

            {/* ---------- AUDIT · intake ---------- */}
            {isAudit && step === "form" && (
              <form className="ld-form" onSubmit={submit}>
                <div className="ld-price ld-price-free">
                  <div className="ld-price-row">
                    <div>
                      <div className="ld-price-eyebrow">Audited by hand</div>
                      <div className="ld-price-num ld-free">Free</div>
                    </div>
                    <span className="ld-price-badge">In your inbox within 24h</span>
                  </div>
                  <p className="ld-price-sub">We review your live chat flow ourselves and send back exactly what's leaking — to your inbox and WhatsApp. No integration, no API access — just your screenshots or export.</p>
                </div>
                <label className="ld-field"><span>Work email</span><input required type="email" placeholder="you@brand.com" /></label>
                <label className="ld-field"><span>WhatsApp number</span><input required type="tel" placeholder="+1 555 0100" /></label>
                <div className="ld-field"><span>What runs your chat today?</span>{seg(platform, setPlatform, ["ManyChat","Wati","AiSensy","Manual replies"], "cols-2")}</div>
                <div className="ld-field"><span>Where do you think you're leaking?</span>{seg(leak, setLeak, ["Replies are too slow","Leads go cold","Pricing questions stall","Honestly, not sure"], "stack")}</div>
                <label className="ld-upload">
                  <Icon name="file" size={18} />
                  <div style={{ flex: 1 }}>
                    <div className="ld-upload-t">Add chat screenshots or an export</div>
                    <div className="ld-upload-s">Optional · PNG, JPG or PDF · helps us go deeper</div>
                  </div>
                  <input type="file" multiple accept="image/*,.pdf" hidden onChange={(e) => setFiles([...e.target.files].map(f => f.name))} />
                </label>
                {files.length > 0 && (
                  <div className="ld-upload-files">{files.map(n => <span key={n}>{n}</span>)}</div>
                )}
                <button type="submit" className="btn btn-primary btn-block">Get my free audit</button>
                <p className="ld-fine">No card · platform-agnostic · 24-hour turnaround</p>
              </form>
            )}

            {/* ---------- AUDIT · thank-you ---------- */}
            {isAudit && step === "thanks" && (
              <div className="ld-success">
                <div className="ld-check"><Icon name="check" size={24} /></div>
                <h3>Your audit is in the queue.</h3>
                <p>We review every flow by hand. Expect a written breakdown — what's leaking and the three fixes that matter most — in your inbox and on WhatsApp within 24 hours.</p>
                <a className="ld-while" href="product.html">While you wait — see how SellThinker works <Icon name="arrowRight" size={14} /></a>
                <div className="ld-receipt">Audit request · #{submitted} · 24-hour turnaround</div>
              </div>
            )}
          </aside>
        </div>
      )}
    </LeadCtx.Provider>
  );
}

/* ---------- Nav ---------- */
function Nav({ active }) {
  const { open } = useLead();
  const [drop, setDrop] = useSS(false);
  const [mobile, setMobile] = useSS(false);
  const [scrolled, setScrolled] = useSS(false);
  useSE(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="index.html" className="brand">
          <BrandGlyph size={28} />
          <span className="brand-name">SellThinker</span>
          <span className="brand-tag">operator software</span>
        </a>

        <nav className="nav-links">
          <div className="nav-feat" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button className="nav-link">Features <Icon name="chevron" size={13} /></button>
            <div className={`nav-drop ${drop ? "is-open" : ""}`}>
              <div className="nav-drop-card">
                {FEATURE_GROUPS.map(g => (
                  <div className="nav-drop-col" key={g.label}>
                    <div className="nav-drop-h">{g.label}</div>
                    {g.items.map(f => <a key={f.slug} href={featureHref(f.slug)}>{f.title}</a>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <a href="product.html" className={`nav-link ${active==="product"?"active":""}`}>Product</a>
          <a href="pricing.html" className={`nav-link ${active==="pricing"?"active":""}`}>Pricing</a>
          <a href="chatbot-audit.html" className={`nav-link ${active==="audit"?"active":""}`}>Audit</a>
        </nav>

        <div className="nav-cta">
          <button onClick={() => open("nav")} className="btn btn-primary btn-sm hide-mobile">Get early access</button>
          <button className="nav-burger" onClick={() => setMobile(true)} aria-label="Menu"><Icon name="menu" size={20} /></button>
        </div>
      </div>

      {mobile && (
        <div className="nav-mobile">
          <div className="nav-mobile-head">
            <span className="brand-name">SellThinker</span>
            <button className="ld-close" onClick={() => setMobile(false)} aria-label="Close"><Icon name="x" size={18} /></button>
          </div>
          <div className="nav-mobile-links">
            <a href="product.html" onClick={() => setMobile(false)}>Product</a>
            <a href="pricing.html" onClick={() => setMobile(false)}>Pricing</a>
            <a href="chatbot-audit.html" onClick={() => setMobile(false)}>Free audit</a>
            <button className="btn btn-primary" onClick={() => { setMobile(false); open("mobile"); }}>Get early access</button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- PricingStrip ---------- */
function PricingStrip() {
  const { open } = useLead();
  return (
    <section className="pstrip">
      <div className="pstrip-inner">
        <div className="pstrip-card">
          <div className="pstrip-top">
            <div>
              <div className="pstrip-eyebrow">SellThinker</div>
              <div className="pstrip-h">You decide, faster</div>
            </div>
            <div className="pstrip-price">$49<span>/ mo</span></div>
          </div>
          <p className="pstrip-sub">200 chats/day · No setup fee · Cancel anytime</p>
          <button onClick={() => open("pricing-strip")} className="btn btn-primary pstrip-btn">Get early access</button>
        </div>
        <div className="pstrip-card muted">
          <div className="pstrip-top">
            <div>
              <div className="pstrip-eyebrow muted">Closer</div>
              <div className="pstrip-h muted">We close, for you</div>
            </div>
            <div className="pstrip-price muted">$179<span>/ mo</span></div>
          </div>
          <p className="pstrip-sub">Launching Q4 · For 500+ chats/day · Done-with-you</p>
          <button className="btn btn-secondary pstrip-btn">Notify me at launch</button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="brand"><BrandGlyph size={28} /><span className="brand-name">SellThinker</span></div>
            <p className="footer-tag">Decision guidance for sellers who close in chat. Stop guessing which conversation to open first.</p>
            <div className="footer-built">Built by SellThinker</div>
          </div>
          <div>
            <h6>Product</h6>
            <ul>
              <li><a href="product.html">Product tour</a></li>
              <li><a href="pricing.html">Pricing</a></li>
              <li><a href="chatbot-audit.html">Free chatbot audit</a></li>
            </ul>
          </div>
          <div>
            <h6>{FEATURE_GROUPS[0].label}</h6>
            <ul>{FEATURE_GROUPS[0].items.map(f => <li key={f.slug}><a href={featureHref(f.slug)}>{f.title}</a></li>)}</ul>
          </div>
          <div>
            <h6>{FEATURE_GROUPS[1].label}</h6>
            <ul>{FEATURE_GROUPS[1].items.map(f => <li key={f.slug}><a href={featureHref(f.slug)}>{f.title}</a></li>)}</ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2026 SellThinker Labs · SellThinker</span>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="mailto:hello@sellthinker.app">hello@sellthinker.app</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- SiteShell ---------- */
function SiteShell({ children, active, hidePricingStrip = false }) {
  return (
    <LeadProvider>
      <div className="site">
        <Nav active={active} />
        <main className="site-main">{children}</main>
        {!hidePricingStrip && <PricingStrip />}
        <Footer />
      </div>
    </LeadProvider>
  );
}

Object.assign(window, { LeadProvider, useLead, Nav, PricingStrip, Footer, SiteShell });
