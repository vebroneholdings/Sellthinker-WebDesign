# Demo Principles — SellThinker Feature Videos

Every animated feature demo follows these principles. When building a new feature demo, adhere to this system.

---

## 1. One Shared Engine, No Real Video

All demos run on `SceneRunner` (js/scene-runner.jsx) — a progress-based animation engine. Each scene is a **pure function of a 0→1 progress value** (`render(p)`), driven by `requestAnimationFrame` over a fixed duration. Nothing is stateful or simulated; any frame can be rendered deterministically from `p` alone.

**Why:** Frame-accurate, pauseable, seekable, respects reduced-motion, and zero ffmpeg/video overhead.

---

## 2. Scenes as Narrative Beats, Each with One Verb

Demos are structured as an arc of 4–6 scenes (e.g. *Arrive → Score → Conversations → Persona → Recommendations → Priority*). Each scene's code comment names a **single verb** — "land", "read", "trace", "know", "send", "place" — and typically lasts 3–11 seconds.

**One scene = one idea.** Not a mashup; the viewer absorbs one thing per beat.

---

## 3. The UI is the Star; A Callout Explains the "So What"

Each scene renders a realistic product UI inside a `DeviceFrame` (browser chrome + URL). Paired with that is **one floating callout card** (tl/tr/bl/br positioning, tone-coded: primary/warm/hot/green/violet) that explains the benefit **in seller language**, not feature language.

Example: "Every conversation, remembered" + "Three chats, two closes, one active. The timeline tells you how she buys — not just today."

**Why:** The UI shows the mechanic; the callout sells the outcome.

---

## 4. Staggered, Eased Micro-Reveals Instead of Cuts

All motion is built from two tiny helpers:
- `lsSt(t, a, b)` — stagger window (0 before `a`, 1 at `b`, clipped)
- `lsEase(t)` — smoothstep easing (accelerate → decelerate)

Applied per element:
- Rows slide in sequentially (each row starts 0.14s after the previous)
- Bars fill in parallel to their labels
- Score rings draw with a stroke-dasharray animation
- Chips pop with per-index delays
- AI text "types" with a blinking caret (`│`)

**Pattern:** `opacity: p`, `transform: translateY/X((1 - p) * 6px)`, or `width: p * 100%`.

**Why:** Human-paced, not jarring. Feels alive.

---

## 5. Simulated Human Interaction

A fake cursor (SVG arrow + click-ripple) travels with springy easing and "clicks" things. Scenes read as **someone actually using the product** — placeholder states fade out, content fades in after the click, selections highlight.

**Why:** Viewers viscerally understand the flow instead of narration or labels.

---

## 6. Continuity Through a Single Cast

Each demo follows one persistent character (e.g., Emma Bose in Lead Scoring) with **consistent data** across scenes — names, scores, ₹ values, archetype, conversation history. The loop tells one coherent story, not disconnected screenshots.

**Why:** Emotional anchor. Viewers care about Emma's outcome.

---

## 7. Viewer Respect Built Into the Runner

SceneRunner provides:
- **Auto-play only in view** (IntersectionObserver, threshold 0.25)
- **Pause on hover/click** — a centered play/pause button with spring easing
- **Honor `prefers-reduced-motion`** — jumps to the finished frame (`p=1`) instead of looping
- **Labeled chapter pills** with a live progress fill — viewers can scrub to any beat
- **Auto-loop** on the last scene

---

## 8. Brand-Token Fidelity

Everything is drawn with the site's CSS variables and oklch tones:
- `--brand-primary` (primary actions, accents)
- `--bg-surface`, `--bg-surface-2` (card backgrounds)
- `--text-primary`, `--text-secondary`, `--text-muted` (copy hierarchy)
- `--f-display`, `--f-mono` (fonts)
- `--r-sm`, `--r-md`, `--r-lg` (border radii)
- `--border-subtle` (dividers)

**Why:** Demos look native to the marketing site, not embedded screencasts.

---

## Building a New Demo

1. **Write the arc.** List 4–6 scenes with verbs. (Sketch or comment first.)
2. **Pick your cast.** One or two persistent characters with realistic data.
3. **Lay out the script.** Each scene's callout title + body, 1–2 sentences.
4. **Build scene functions.** Pure `render(p)` JSX for each beat.
5. **Assemble in SceneRunner.** One `scenes` array with label, duration, render, callout.
6. **Stagger reveals.** Use `lsSt` and `lsEase` for every entrance; eyeball timing in the browser.
7. **Test with reduced-motion on.** Should show the end-state cleanly, no animation.

---

## Reference Implementations

- **js/demo-lead-scoring.jsx** — 6 scenes, person-level profile reveal. Cursor-driven. Rich data (sidebar, tabs, cards, text typing).
- **js/demo-unified-inbox.jsx** — 4 scenes, inbox operations. Cold-open → open → reply → filter. No cursor (direct UI interaction).
- **js/demo-conversation-stage.jsx** — TBD
- **js/demo-daily-priority.jsx** — TBD

Copy structure from the most similar existing demo and adapt.

---

## Timing Guidelines

- **Cold open** (content appears alone): 2–3 sec
- **Cursor travel + click**: 1–1.5 sec
- **Content fade-in + stagger**: 1.5–2 sec per major section
- **Text typing**: ~0.4 sec per 15 chars
- **Expansion** (detail reveal): 1–1.5 sec
- **Total scene**: 3–11 sec (shorter for mechanical demos, longer for story-heavy ones)

Use `duration` in the scenes array. Test in browser and adjust by ear.

---

## Common Helpers

All demos have access to these via `window`:
- `SceneRunner` — the engine
- `DeviceFrame` — browser frame component (js/components.jsx)
- Easing functions: `lsEase`, `lsSt`, `lsType` (define in each demo, or import from a shared lib if reusing)

---

## Accessibility

- Pausing the animation respects viewer rhythm; auto-play only in-view is kind.
- Reduced-motion jumps to the final frame — all information is readable at `p=1`.
- High contrast: brand colors + white/dark text, never rely on hue alone.
- Alt text on images/icons in the UI is already handled (part of the design).

---

**Last updated:** June 2026  
**Maintained by:** Design System team
