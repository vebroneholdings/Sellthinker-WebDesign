# SellThonker Signals — Landing Site Design Handoff

**For:** Claude Design (or any design/dev agent receiving this brief cold).
**Output:** Production-fidelity Next.js + Framer Motion site, 17 routes, custom design system.
**Reading time:** ~30 min. Self-contained — no prior context needed.

---

## 0. TL;DR

Build a 17-page marketing site for **SellThonker Signals**, a $49/mo decision-guidance product for chat-led social commerce sellers (people closing sales over Instagram DMs and/or WhatsApp).

Three pages are **ad-targeted with maximum fidelity** — they exist to A/B test which feature pain converts best. The other fourteen are **production-fidelity templated pages** that make the brand feel real to a visitor who clicks around.

The site is the smoke-test funnel destination. It is not the product. Every design and copy decision optimises for one signal: *would this visitor pay $49/month to have this?*

**Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS with custom tokens, Framer Motion 11+, shadcn/ui primitives, PostHog for events. Deploy on Vercel.

---

## 1. Product Context (everything you need to know about Signals)

### What Signals is

Signals is a **decision guidance layer** for sellers who close sales in chat. It reads every Instagram DM and WhatsApp conversation, scores buyer intent, surfaces priority, and tells the seller exactly when and where to act next. **It does not reply, send, or automate anything.** The seller still closes the deal — Signals tells them *which conversation to open first and what state it's in*.

The category reference set: Superhuman ($30/mo, makes you faster at email), Front (collaborative inbox triage), Gong (coaches sales reps in-call). The non-reference set: ManyChat, Wati, AiSensy (these *automate* — Signals *guides a human who is already in the loop*).

### Who it's for (ICP)

Chat-led social commerce sellers in three patterns:
1. **Instagram → WhatsApp close** — typical in India, GCC, SG/MY
2. **Instagram DM-only close** — typical in US, UK, AU
3. **Multi-channel** — Both, plus sometimes Messenger / website chat

Within those: D2C brands (50–500 chats/day, ₹1K–₹5K AOV), boutique sellers, influencer-brand operations. Verticals: apparel, jewellery, fashion accessories, beauty.

**Not for:** service sellers, custom/negotiated B2B, anything where the average cart is decided in a single message.

### The pain Signals removes

Today the operator does this mental work:
- "Which of my 80 unread chats is actually about to buy?"
- "I told that guy three days ago I'd follow up — was that the apparel one or the jewellery one?"
- "This person asked about returns — are they price-checking or about to convert?"
- "Did I send a payment link to that hot lead, or did I forget?"

Signals does that work invisibly. The seller opens the dashboard and sees:
- **A priority list**: "These 12 conversations need you today, in this order."
- **State badges**: every conversation tagged as Ready to Close / Action Needed / Payment Sent / Recovery / Closed.
- **Score chips**: Hot, Warm, Cold — assigned from intent inference, not keyword matching.
- **Alerts**: "Lead X went cold 3 days ago. Pattern says window is now."

### Price

**$49/month**, flat, single tier. Cap: 200 chats/day. Above that, the user upgrades to **Closer** ($179/mo, premium product launching later). Closer is *not* the subject of this site — but the homepage and `/pricing` page acknowledge it as the upgrade path.

### Voice & tone

- Operator-to-operator, not corporate-to-buyer
- Specific over general — numbers, named buyer behaviours, real chat snippets
- Short sentences. Verbs. No throat-clearing
- Forbidden: "AI-powered," "revolutionize," "next-generation," "leverage," "synergy," "unleash"
- Forbidden visual cliché: chatbot mascots, gradient blobs, generic "team" stock photos
- Acceptable swagger: "Stop guessing." "We catch it before you do." "The 3-day cliff — handled."

---

## 2. Visual Language

### Brand positioning anchor

Signals is *premium operator software*. The visual reference set is **Linear** (density, restraint, monospace accents), **Superhuman** (premium feel, considered motion), **Stripe** (technical confidence). The non-reference set is **ManyChat / Wati / typical SaaS template** — gradient-heavy, automation-flavoured, generic.

### Palette

Dual-mode (dark default, light available via toggle).

| Token | Hex | Usage |
|---|---|---|
| `bg.base` (dark) | `#0A0A0F` | Page background |
| `bg.base` (light) | `#FAFAF7` | Page background (warm white, not pure) |
| `bg.surface` (dark) | `#13131A` | Cards, raised surfaces |
| `bg.surface` (light) | `#FFFFFF` | Cards, raised surfaces |
| `bg.muted` (dark) | `#1C1C24` | Inset surfaces, code blocks |
| `bg.muted` (light) | `#F0EFEA` | Inset surfaces |
| `border.subtle` | `#23232B` / `#E5E4DF` | Card edges, dividers |
| `text.primary` | `#F5F5F5` / `#0A0A0F` | Headlines, body |
| `text.secondary` | `#A8A8B0` / `#5C5C66` | Sub-copy, captions |
| `text.muted` | `#6B6B75` / `#9A9AA0` | Metadata, timestamps |
| `brand.primary` | `#5B5BFF` | CTAs, links, primary brand mark |
| `brand.primary.hover` | `#7575FF` | Hover state |
| `state.hot` | `#FF6B5B` | Hot leads, urgent badges |
| `state.warm` | `#F5B544` | Warm leads |
| `state.cold` | `#6B7280` | Cold leads |
| `state.closed` | `#10B981` | Closed/Won, success |
| `state.alert` | `#FF6B5B` | Recovery alerts (intentionally same as hot — same urgency family) |

**Use of state colours is reserved for state semantics.** Never decorative. A coral splash that doesn't represent a hot lead is wrong.

### Typography

| Role | Font | Notes |
|---|---|---|
| Display | **General Sans** (or Aeonik as alternate) | Tracking `-0.02em` at large sizes |
| Body | **Inter** | `font-feature-settings: 'cv11', 'ss01'` |
| Mono | **JetBrains Mono** | For in-product mockups, code-feel callouts, numeric data |

**Type scale:**

| Token | Size / Line height | Usage |
|---|---|---|
| `display.xl` | 72 / 76 | Hero on Tier 1 pages |
| `display.lg` | 56 / 60 | Hero on Tier 2 pages |
| `display.md` | 40 / 44 | Section headers |
| `display.sm` | 28 / 32 | Sub-section headers, large stat displays |
| `body.lg` | 18 / 28 | Lede paragraphs, hero sub-copy |
| `body.md` | 15 / 24 | Standard body |
| `body.sm` | 13 / 20 | Captions, meta |
| `mono.md` | 14 / 20 | In-product numeric, code |

Tabular numerals everywhere a number is used in data context.

### Spacing & grid

- 8pt baseline scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`
- Max content width: **1200px** (`max-w-screen-xl` ish)
- Inner content width for prose blocks: **720px**
- Generous section padding: `py-32` desktop, `py-20` mobile
- Card padding: `p-8` standard, `p-12` for hero cards

### Component primitives

Build these once, use everywhere. shadcn/ui as the substrate, overridden with our tokens.

| Component | Variants | Notes |
|---|---|---|
| `Button` | `primary`, `secondary`, `ghost`, `link` | Primary uses `brand.primary`. `whileHover` lift, `whileTap` scale 0.97 (spring). |
| `Card` | `default`, `elevated`, `interactive` | Interactive cards have `whileHover={{ y: -4 }}` spring + shadow lift |
| `Badge` | one variant per state (`hot`, `warm`, `cold`, `closed`, `alert`) | Pill shape, mono numerals if numeric, semantic colour |
| `StateBadge` | morph-capable; uses `layout` + `layoutId` for state transitions | Used in feature mockups |
| `ChatBubble` | `inbound`, `outbound`, `meta` | NOT WhatsApp green — neutral with a left/right alignment. Generic chat surface per ICP correction. |
| `MockChatList` | full chat-list mockup with state badges and score chips | The core "product preview" widget reused across pages |
| `DeviceFrame` | `phone`, `desktop` | Subtle frame, not a literal iPhone bezel — minimal chrome |
| `SectionEyebrow` | small mono uppercase label above section title | e.g. `01 — Lead Scoring` |
| `StatCallout` | large number + label | For "3-day cliff", "200 chats/day", etc. |
| `PriceTag` | `$49` display, "/mo" subscript | Used in hero strips and pricing page |
| `LeadForm` | inline + drawer variants | Same fields everywhere |
| `Quote` | testimonial format | Caption shows: name, business handle, geo |
| `FeatureTile` | image + title + sub | Homepage feature grid |

### Motion principles (the canonical list)

Every animation in the site must satisfy: *would this motion exist if it carried no information?* If yes, cut it.

1. **Spring over duration** for any user-initiated interaction. Defaults: `{ type: "spring", stiffness: 300, damping: 22 }`. For larger movements (modals, drawers): `{ stiffness: 200, damping: 26 }`.
2. **Staggered children** on every list/grid reveal: `staggerChildren: 0.06–0.1`, parent uses `whileInView` with `viewport={{ once: true, amount: 0.3 }}`.
3. **Layout animations** on state cards, chat bubbles, score chips. Use `layoutId` for cross-section morphs (e.g. a Cold chip morphing into Hot when a hero animation plays).
4. **Hover lift** on interactive cards: `whileHover={{ y: -4 }}`, shadow elevates from `shadow-sm` to `shadow-xl`.
5. **AnimatePresence** for: form drawers, modals, expand/collapse FAQs, toast notifications, hero state cycles.
6. **Scroll reveals** with `whileInView` — *never* use a duration-only fade. Use a spring with `y` from 24 to 0, `opacity` 0 to 1.
7. **Reduced motion** — wire `useReducedMotion()` at the layout level. All animations either disable or drop to opacity-only when reduced motion is set.
8. **Cursor** — interactive cards and primary CTA areas use `cursor: pointer` and a subtle background lighten on hover (spring 200ms).

### Forbidden motion patterns

- Parallax for parallax's sake
- Auto-rotating carousels
- Decorative gradient blobs that animate
- Splash/intro animations on page load
- Typewriter effects (one exception: see Tier 1 page Lead Scoring §hero)
- Any animation longer than 800ms unless it's a sustained loop (chat list demo)

---

## 3. Sitemap

```
/                                Signals home — full brand surface, feature grid, pricing strip
/pricing                         $49 reveal, plan comparison, Closer preview

── Tier 1 — ad-targeted, max fidelity ──
/lead-scoring                    Ad #1 destination
/recovery-alerts                 Ad #2 destination
/chatbot-audit                   Ad #3 destination (also has a functioning audit intake)

── Tier 2 — locked-core features, templated ──
/unified-inbox
/five-state-detection
/daily-priority-list
/product-catalog
/crm-sync

── Tier 2 — smoke-test candidate features, templated ──
/smart-segments
/lead-source-attribution
/inbox-sla-timers
/handoff-prep
/repeat-buyer-intel
/catalog-hygiene
/weekly-conversion-report
```

**Total: 17 routes.** No blog, no resources, no docs in v1. The site is a smoke-test funnel.

**Navigation:**
- Top nav (desktop): brand mark + dropdown "Features" + "Pricing" + "Get early access" (primary CTA)
- Top nav (mobile): brand mark + hamburger; menu drawer with same items
- "Features" dropdown lists all 14 feature pages grouped (Core / Beyond core)
- Footer: full sitemap, contact, ToS, Privacy, "Built by Vebrone"

---

## 4. Global Page Shell

### Header

```
[ ◐ Signals ]                [ Features ▾ ] [ Pricing ]            [ Get early access ]
```

- Brand mark: a circular icon (half-filled — Signals = the *signal* half) + wordmark
- Sticky on scroll, transitions from transparent to `bg.base/80` with `backdrop-blur` after 80px scroll
- Mobile: collapses to brand + hamburger

### Footer

```
[ ◐ Signals ]   The decision guidance layer for chat-led sellers.

  Product                Features              Company
  Home                   Lead Scoring          Built by Vebrone
  Pricing                Recovery Alerts       Privacy
  Get early access       Chatbot Audit         Terms
                         All features →

  © 2026 Vebrone Holding. Made for operators who close in chat.
```

### Pricing strip (appears on every page above the footer except `/pricing`)

A compact, full-width section:

```
              Signals                  Closer
              $49 / month              $179 / month
              You decide, faster       We close, for you
              [ Get early access ]     [ Notify me at launch ]
```

Closer column is visually muted (60% opacity, lower-contrast border). Reinforces that Closer is the upgrade path without competing for the Signals conversion.

### Lead form

Same fields everywhere. Renders inline within sections, and as a drawer triggered by primary CTAs.

```
Name
Business handle (Instagram or WhatsApp)
Average daily conversations            [ < 50 | 50–150 | 150–500 | 500+ ]
Where do you close most sales?         [ Instagram DM | WhatsApp | Both | Other ]
Email
[ Get early access ]
```

On submit: success state replaces the form with "We're in touch within 24 hours." + a small mono-font confirmation number. POST to `/api/lead` with payload including `source_page: <slug>`.

---

## 5. Tier 1 Pages — Full Spec

These are the three ad-targeted landing pages. They get maximum fidelity. Each has a fully-spec'd structure below.

---

### 5.1 `/lead-scoring` — Ad #1 Destination

**Pain hook:** "I can't tell who's actually about to buy from who's just browsing."

**Page goal:** Visitor understands within 8 seconds that Signals will tag every conversation Hot / Warm / Cold and surface the Hot ones. Visitor opens the lead form within 90 seconds OR bounces.

#### Hero (above fold)

**Eyebrow:** `LEAD SCORING`

**Headline (display.xl):**
> Stop guessing who's hot.

**Sub-headline (body.lg, max-w-2xl):**
> Signals reads every Instagram DM and WhatsApp chat, scores buyer intent in real time, and tells you which 12 conversations to open today — in order.

**Primary CTA:** `Get early access — $49/mo` (button, brand primary)
**Secondary:** `See how it works ↓` (ghost button, scrolls to next section)

**Hero visual (right side on desktop, below text on mobile):**

A live-feeling mockup of a chat list, ~6 conversation rows visible. On mount:
- Rows fade in with `staggerChildren: 0.08`
- Each row has a `StateBadge` chip on the left and a score chip on the right
- Over the next 5 seconds, three of the badges *morph* using `layoutId` — from Cold → Warm → Hot — accompanied by tiny chime-free shimmer animation (`opacity: [0.6, 1, 1]`, scale `1 → 1.05 → 1`)
- The top row, once it morphs to Hot, gains a subtle pulsing border (`boxShadow` keyframe loop, 2s, infinite, paused on hover)
- A small annotation appears (`AnimatePresence` after 5s): "Scores update with every new message →"

Motion-reduced: skip the morph; render the final state directly.

#### Section 02 — How it scores

**Eyebrow:** `02 — HOW SIGNALS SCORES`
**Section title (display.md):** "Intent inference, not keyword matching."

Three-column grid (single-column on mobile):

| Column | Title | Body |
|---|---|---|
| 1 | **Reads the conversation, not just the last message** | Signals looks at the entire chat history, the cadence, the questions asked, the products mentioned. "Available?" after three days of silence is cold. "Available in size M, I'll pay now" is hot. |
| 2 | **Learns your buyers, not generic patterns** | Score thresholds tune to your business after the first 100 chats. A jewellery buyer who asks "is this gold-plated?" is mid-funnel. An apparel buyer who asks the same is bottom. |
| 3 | **Updates in real time** | Every new message re-scores the conversation. A Cold chat that suddenly sends a screenshot of an outfit is now Hot. You see the change the moment it happens. |

Each column animates in on scroll, `staggerChildren: 0.1`. Icons (optional, restraint encouraged): small monoline glyphs in `text.secondary`.

#### Section 03 — The priority list

**Eyebrow:** `03 — WHAT YOU SEE`
**Section title:** "Open this conversation first. Then this one."

Full-width interactive mockup: a `DeviceFrame` (desktop) showing the Signals priority list view. ~12 rows, each with:
- Avatar (generic, no real handles)
- Business handle (faked, e.g. `@reema.boutique`)
- Last message preview
- `StateBadge` (state)
- Score chip (Hot/Warm/Cold)
- Timestamp (`mono.md`)

Hover on a row: row lifts (`y: -2`), shows three quick-action buttons that *do not function* but visually communicate "open in IG", "open in WhatsApp", "snooze".

A toggle above the mockup: `[ Today | This week | All Hot ]`. Toggling filters the list with `AnimatePresence` exit/enter on rows. Each filter shows different row sets.

#### Section 04 — Proof block (qualitative, not quantitative)

A single dark-on-light pull-quote (or light-on-dark depending on mode):

> "I used to scroll my DMs hoping to remember who I was talking to yesterday. Signals just shows me the four people who are ready to pay. I close 30% more in the same hours."

**Attribution:** `Riya M., apparel D2C, Mumbai · 180 chats/day`

*Note for design: this is a placeholder voice-of-customer. Treat as illustrative until we have real Round 1 testimonials.*

#### Section 05 — Pricing strip + lead form

Two-column. Left: large `PriceTag` showing `$49 / month`, sub-copy: "200 chats/day included. No setup fee. Cancel anytime."

Right: the `LeadForm` inline.

#### Section 06 — FAQ

5–6 items, `AnimatePresence` expand/collapse with layout animation:

1. Does Signals work if I only use Instagram DMs?
   → Yes. Signals reads Instagram DMs, WhatsApp, or both — whatever combination you close in.
2. Will Signals reply for me?
   → No. Signals tells you what to do; you stay in control of every send. (If you want auto-replies, you want Closer.)
3. How long until it learns my buyers?
   → First scores are usable from day one. Tuning gets noticeably sharper after ~100 chats.
4. What does the integration require?
   → Instagram Business account + WhatsApp Business API. We onboard you through both during early access.
5. Do you store my chat history?
   → We process it to score it; we don't retain message content after 30 days. Catalog and scoring metadata is retained.
6. What if I close more than 200 chats/day?
   → That's Closer territory ($179/mo). We'll route you there during onboarding.

#### Section 07 — Pricing strip (global) + Footer

Standard global pricing strip + footer.

#### Motion summary for this page

| Element | Pattern |
|---|---|
| Hero chat list reveal | `whileInView` not used (above fold); `useEffect` on mount, `staggerChildren: 0.08` |
| Badge morphs | `layoutId` shared with a "before/after" rail at top of next section |
| Section reveals | `whileInView`, `once: true`, `amount: 0.3`, spring y 24 → 0 |
| Priority list mockup | Filter toggle uses `AnimatePresence` for row exits |
| FAQ accordion | `AnimatePresence` + `layout` on parent |
| Sticky CTA on scroll | At 50% scroll, a small pill CTA appears bottom-right: `$49/mo · Get early access` — `AnimatePresence` slide-in |

---

### 5.2 `/recovery-alerts` — Ad #2 Destination

**Pain hook:** "I forget which leads went cold three days ago."

**Page goal:** Visitor understands that Signals notifies them at the precise moment a stalled lead is most recoverable, and that this catches money currently leaking. Lead form within 90 seconds OR bounce.

#### Hero

**Eyebrow:** `RECOVERY ALERTS`

**Headline:**
> The 3-day cliff — caught.

**Sub-headline:**
> 60% of warm leads stall between day 2 and day 5. Signals tells you the exact moment each one is most likely to re-engage — before the window closes.

**CTAs:** Same pattern as 5.1.

**Hero visual:** A horizontal timeline. A single conversation thread shown along the top with chat bubbles at days 0, 1, 2 (then silence). Below, a "score decay" curve from Hot → Warm → fading. At day 3, the curve has a vertical mark: "Recovery window." An alert card slides in (`AnimatePresence`) at that moment with the copy: *"@reema.boutique — last reply 3d ago. Reach out now."*

The animation loops every 8 seconds, with a subtle reset.

#### Section 02 — How the cliff works

**Title:** "We learned this pattern from 50,000 stalled chats."

Two-column layout. Left: a stat-heavy block:

| Stat | Caption |
|---|---|
| **72%** | of leads that re-engage do so within 24 hours of a well-timed recovery message |
| **3.4 days** | average decay window from "Warm" to unrecoverable |
| **0** | the number of leads you should be remembering manually |

Each stat animates count-up on scroll (use `useMotionValue` + `useSpring` or framer's `animate` on a number).

Right: prose — the mechanism. ~120 words explaining the recovery scoring model in plain operator language. No jargon. End with: "We don't send the message. We tell you when, and we suggest what."

#### Section 03 — Inside the alert

A device-frame mockup showing a single alert card:

```
[ ⚠ Recovery window — @kavya.curated ]
Last reply: 3d 4h ago
Score then: Warm (74)
Pattern says reach out within: 6 hours

Suggested opening:
"Hi Kavya, the chiffon set you were asking about
just went into a 20% Friday window — wanted to
catch you before it ends."

[ Open in WhatsApp ]   [ Snooze 1h ]   [ Mark resolved ]
```

The "Suggested opening" text uses a one-line typewriter effect on first appearance (≤1.2s), then static. This is the *one* typewriter exception in the whole site — it earns it because the product genuinely generates that text.

#### Section 04 — What it catches that you don't

A two-column list of buyer behaviour patterns Signals watches for. Each item: short title + one-line example.

- **Silent reads** — They opened your last message but didn't reply. Most sellers miss this; it's a recoverable Warm state for ~36 hours.
- **Half-asked questions** — "Is the price..." then nothing. The pattern is hesitation, not disinterest.
- **Catalogue revisits** — They came back to your profile but didn't DM. Signal-rich, often ignored.
- **Late-night browsers** — Specific hours skew commercial intent. We adjust the recovery window accordingly.

Each item reveals on scroll with stagger.

#### Section 05–07

Same shape as 5.1: proof quote, pricing + lead form, FAQ, global pricing strip, footer.

---

### 5.3 `/chatbot-audit` — Ad #3 Destination

**Pain hook:** "My ManyChat / Wati / AiSensy flows are leaking money and I don't know where."

**Page goal:** Visitor either books an audit (lead form variant) OR completes a self-serve 10-minute audit questionnaire on the page. This is the *one* page that functions as an interactive product, not a static brochure — per the smoke-test plan, the audit is a real zero-build offering.

#### Hero

**Eyebrow:** `FREE CHATBOT AUDIT`

**Headline:**
> Find out what's leaking in your chat sales.

**Sub-headline:**
> ManyChat, Wati, AiSensy, or no tool at all — we'll review your sales chat flow and show you the three biggest revenue leaks. Free. Ten minutes of your time.

**Primary CTA:** `Start the audit →` (anchor to questionnaire)
**Secondary:** `Have us audit it for you` (opens lead form drawer)

**Hero visual:** A static-but-rich audit report mockup, partially obscured (faded gradient at bottom), implying depth without revealing answers. On hover, the obscured section faintly intensifies — communicating "this is what your output will look like."

#### Section 02 — What the audit covers

A 5-row checklist:

1. **Welcome flow** — does it qualify, or does it just greet?
2. **Question routing** — are you handing high-intent buyers to a generic flow?
3. **Payment-link timing** — are you sending too early, too late, or not at all?
4. **Fallback handling** — what happens when a buyer's question doesn't match a keyword?
5. **Recovery sequences** — is anyone catching the 3-day cliff?

Each row has a small status indicator (filled vs empty circle) hinting at the diagnostic output.

#### Section 03 — The audit (interactive)

This is the page's core. A multi-step form, ~7 steps:

1. **What platform are you on?** ManyChat / Wati / AiSensy / Other / None
2. **Primary close channel?** Instagram DM / WhatsApp / Both
3. **Average daily inbound chats?** Range picker
4. **Upload your chat flow** — optional file/screenshot upload (we'll process manually for now)
5. **Or describe it** — textarea: "Walk me through what happens when someone DMs you 'available?'"
6. **What's your biggest frustration today?** Multi-select
7. **Where do we send your report?** name + email

On submit: "Your audit will be in your inbox within 48 hours. Audit #00471."

Use `framer-motion` `AnimatePresence` for step transitions — slide left/right with spring, height auto-animate via `layout`. Show a progress indicator at the top ("Step 3 of 7").

#### Section 04 — What you get back

A horizontally-scrolling carousel (drag-to-scroll, not autoplay) showing four example output cards:

1. Leak Diagnosis
2. Three Highest-Impact Fixes
3. Expected Lift estimate
4. Tool-specific patches (with platform-specific code/config snippets for ManyChat etc.)

Each card has a deliberately rich, design-y aesthetic — these are screenshots of what the deliverable will feel like.

#### Section 05 — Sample report (gated preview)

A blurred page-long sample audit report with a "See the full sample" CTA. CTA opens a modal containing the full sample. Inside the modal: a clean, beautifully typeset audit for a fictional brand (`@example.boutique`). This becomes a soft credibility builder.

#### Section 06 — Why Signals is doing this for free

Short prose block, ~80 words. Honest: "We're building Signals — a decision guidance product for chat-led sellers. Auditing your current setup tells us what's broken, tells you where you're leaking, and shows you what Signals would replace. No strings."

Subtle handoff CTA: "When the audit's done, we'll show you what Signals would catch automatically."

#### Section 07 — Pricing strip + footer

Standard.

---

## 6. Tier 2 Pages — Templated

Single shared layout, per-page content. Below is the template, then a content table for all 14 pages.

### 6.1 Tier 2 page template

```
HEADER (global)

HERO
  Eyebrow: feature name
  Headline (display.lg): single-sentence promise
  Sub-headline (body.lg): one paragraph clarifying
  Primary CTA: $49/mo · Get early access
  Hero visual: feature-specific mockup (see content table)

SECTION 02 — How it works
  3 columns OR 1 large illustrated step (per-page choice)
  
SECTION 03 — In the product
  A single device-frame mockup of the feature in use
  
SECTION 04 — Why it matters (1-paragraph "operator-to-operator" prose block)

SECTION 05 — Pricing strip (global)

SECTION 06 — Related features (3 tiles linking to related Tier 2 pages)

FOOTER (global)
```

### 6.2 Per-page content for Tier 2

#### `/` — Signals home (Tier 2+)

The home page expands the template:

**Hero:**
- Eyebrow: `SIGNALS · BY VEBRONE`
- Headline: *"Stop guessing which conversation to open first."*
- Sub-headline: "Signals reads every Instagram DM and WhatsApp chat, scores buyer intent, surfaces priority, and tells you exactly when and where to act — so you close more in the same hours."
- Hero visual: a layered composition combining the chat-list mockup from /lead-scoring with the alert card from /recovery-alerts. Slow morph cycle between the two states (8s loop, very subtle).

**Add to template:**
- Feature grid section listing all 14 features as `FeatureTile`s (3 columns desktop, 1 mobile), grouped under "Core" and "Beyond core"
- Two-step "How it fits your day" timeline: morning (priority list), throughout the day (state updates), end of day (weekly conversion report preview)
- A "Why we built this" block — 200-word founder note, plain prose, signed by Lovish + Raghav (per Open Decision: founders named or anonymous)

#### `/pricing`

Custom layout, not the standard template.

- Hero: "Two products, one belief: software should make operators faster."
- Side-by-side plan cards: Signals $49 (active, primary CTA) vs Closer $179 (muted, "Launching Q4" badge, "Notify me" CTA)
- Below cards: 12-row feature comparison matrix
- FAQ: 8 items focused on billing, cancellation, limits, upgrade path
- No need for the global pricing strip on this page (the page IS the pricing strip writ large)

#### Tier 2 features content table

| Route | Headline | Sub-headline focus | Hero visual concept |
|---|---|---|---|
| `/unified-inbox` | *"Instagram and WhatsApp. One inbox."* | Stop tab-switching between two apps to manage one buyer | Split-screen mockup merging into a single inbox view (`layoutId` morph) |
| `/five-state-detection` | *"Every chat has a state. We name it."* | Ready to Close. Action Needed. Payment Sent. Recovery. Closed. | Five `StateBadge`s revealed sequentially, each with a 1-line definition card |
| `/daily-priority-list` | *"Open this conversation first."* | Twelve chats ranked by close-likelihood every morning | Mock priority list with order reshuffling animation |
| `/product-catalog` | *"Your catalogue, with aliases."* | "Pink set" and "blush coord" are the same SKU. Signals knows. | Catalogue table with alias chips expanding on each row |
| `/crm-sync` | *"Signals syncs to your sheet."* | Google Sheets, Airtable. No new system to learn. | Animation showing a chat row flowing into a sheet row |
| `/smart-segments` | *"All buyers who asked about X but didn't close."* | Build a segment in 5 seconds; act on it in one. | Query-builder mockup with filter chips animating in |
| `/lead-source-attribution` | *"Which Reel brought this conversation in?"* | Every chat tagged with its source — Reel, Story, Ad, Profile click. | Attribution sankey diagram (small, restrained) |
| `/inbox-sla-timers` | *"Hot lead in Action Needed for 3h."* | Timers on every state. You'll never miss one again. | Inbox row with a soft pulsing timer chip |
| `/handoff-prep` | *"Teammate just joined the chat. They're caught up."* | One-line state summaries when anyone opens an existing chat. | A "context card" sliding in next to a chat thread |
| `/repeat-buyer-intel` | *"This customer closes in 4 messages. Prefers Fridays."* | Per-buyer pattern intel after the second order. | Buyer profile card with mini stats |
| `/catalog-hygiene` | *"10 SKUs have no aliases. Buyers call them what?"* | Audit your own catalogue against actual chat language. | A "leaks list" of SKUs with suggested alias chips |
| `/weekly-conversion-report` | *"What worked. What leaked. This week."* | Monday morning email + dashboard summary. | Email mockup + dashboard preview side-by-side |

For each: write 1 paragraph for sub-hero, one 3-column "How it works" block, one device-frame mockup, one 1-paragraph "why it matters." Voice and motion follow the design system.

### 6.3 Tier 2 motion notes

- Hero visuals on Tier 2 pages animate **once on enter** (not loops). Reduces ambient distraction across 14 pages.
- All section reveals follow the same `whileInView` spring pattern.
- No page-specific custom motion unless it's directly illustrating the feature (e.g. unified-inbox merge animation, segment query-builder).

---

## 7. Motion Patterns Library

Reusable patterns referenced throughout. Implement once in `/lib/motion-patterns.ts` (or wherever the design system lives).

```tsx
// Standard variants
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 22 } }
}

export const staggerParent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}

export const hoverLift = {
  rest: { y: 0, boxShadow: "var(--shadow-sm)" },
  hover: { y: -4, boxShadow: "var(--shadow-xl)", transition: { type: "spring", stiffness: 300, damping: 22 } }
}

export const badgeMorph = {
  // For StateBadge transitions; use with layoutId
  layout: true,
  transition: { type: "spring", stiffness: 280, damping: 24 }
}

export const drawerSlide = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { type: "spring", stiffness: 220, damping: 28 } },
  exit: { x: "100%", transition: { duration: 0.25 } }
}
```

Every component using one of these patterns references the export directly — do not redefine motion config inline. This keeps the visual rhythm consistent across 17 pages.

---

## 8. Lead Capture & Instrumentation

### Lead form endpoint

POST to `/api/lead`. Payload:

```ts
{
  name: string,
  business_handle: string,
  daily_chats_range: "<50" | "50-150" | "150-500" | "500+",
  close_channel: "instagram_dm" | "whatsapp" | "both" | "other",
  email: string,
  source_page: string,        // e.g. "lead-scoring"
  utm_source?: string,
  utm_campaign?: string,
  utm_content?: string,
  variation_id?: string,      // for A/B variation tracking
  submitted_at: string,       // ISO timestamp
}
```

On success: respond with `{ ok: true, audit_number: "00471" }`. The audit number is a sequential counter (used as a small "lead receipt" UX touch).

### Event tracking (PostHog recommended)

Capture, per page:
- `page_view` (with `source_page`, `utm_*`, `variation_id`)
- `scroll_depth_25` / `50` / `75` / `100`
- `cta_click` (with `cta_id`, `cta_position`)
- `form_open`
- `form_field_focus` (per field)
- `form_submit_attempt`
- `form_submit_success`
- `price_reveal_view` (when `$49` enters viewport — second-order signal)
- `time_on_page_seconds` (on unload)

PostHog session recordings: enable for Round 1 (rich qualitative signal); switch off if cost becomes an issue or if privacy posture changes.

### Variation routing

URL pattern: `/{slug}?v=<variation_id>`. The `variation_id` query param is stamped onto every event. Each Round 1 ad set carries a distinct `v` param. The page reads it and stores it in PostHog identify call.

If we run **content variations** within a page (e.g. two hero headlines for `/lead-scoring`), implement via Next.js middleware that reads `?v=` and serves the appropriate copy from a content map. Do NOT use client-side flicker.

---

## 9. Accessibility & Performance

### Accessibility (non-negotiable)

- All interactive elements keyboard-navigable, visible focus ring
- All animations gated on `useReducedMotion` — fall back to opacity-only or instant
- Colour contrast ≥ 4.5:1 for body text in both modes
- Form inputs have associated labels (not placeholder-only)
- Lead form errors announced via `aria-live`
- Skip-to-content link
- Lighthouse a11y score ≥ 95 on every page

### Performance budgets

- LCP ≤ 2.0s on 4G throttled
- CLS ≤ 0.05
- Total page weight ≤ 500KB (excluding fonts) for Tier 2; ≤ 800KB for Tier 1 (richer visuals)
- Defer Framer Motion below-fold animations (use Intersection Observer + dynamic import where heavy)
- Images: `next/image` with proper sizes, AVIF first
- Fonts: subset General Sans, Inter, JetBrains Mono; self-host or use `next/font`

---

## 10. Open Decisions Before Build Starts

Forward these to the user; design can proceed on Tier 2 while these resolve.

1. **Funnel choice** — Meta Instant Form (form lives in Meta), landing-page form, or hybrid. Affects ad spec and CTA emphasis but not site structure.
2. **Brand naming** — "Signals" vs "SellThonker Signals." Affects header lockup, footer, hero copy across all pages.
3. **Manifesto page** — keep or cut for v1.
4. **Pricing display** — visible on every page (current spec) vs gated reveal.
5. **Founder face** — Lovish + Raghav named/photo'd on home, or anonymous.
6. **Tech stack** — Next.js + Tailwind + Framer Motion assumed. Confirm or override.

---

## 11. Build Order Recommendation

If Claude Design ships in passes:

1. **Pass 1:** design system + Tier 1 page `/lead-scoring` (most representative; locks visual language)
2. **Pass 2:** Tier 1 `/recovery-alerts` + `/chatbot-audit` (the other two ad pages)
3. **Pass 3:** Homepage + `/pricing`
4. **Pass 4:** All 12 templated Tier 2 feature pages in one sweep (template-driven)
5. **Pass 5:** Polish, performance, a11y audit, instrumentation hookup

Round 1 ads can start as soon as Pass 2 lands if the homepage isn't ready (ads point straight to feature pages).

---

## 12. Out of Scope (Round 1)

Explicitly NOT in this brief:
- Blog, resources, docs
- In-app product UI (this is marketing site only)
- Closer landing pages (Round 2 / Closer launch)
- Localisation (Round 1 runs English-only across GCC + SG/MY + India + US/UK/AU)
- Email/transactional templates (lead receipt is plain-text email)
- Authentication, dashboards, account pages
- Affiliate / referral surface

If any of these come up during build, defer to a v2 brief.

---

**End of handoff.**
