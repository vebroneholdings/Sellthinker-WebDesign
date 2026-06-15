/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakSelect */
/* ===================================================================
   SellThinker — Style Studio  (the full tweak system)
   One consolidated panel. Drives data-* attributes on <html>; all the
   variant CSS lives in themes.css. Folds in the font/tracking controls
   that used to live in tweaks-type.jsx so there is a single panel.
   Self-mounts into its own React root.
   =================================================================== */

const { useEffect: useSTE } = React;

const STUDIO_DEFAULTS = /*EDITMODE-BEGIN*/{
  "look": "sellthinker",
  "theme": "cream",
  "accent": "indigo",
  "bg": "glow",
  "surface": "elevated",
  "radius": "soft",
  "shadow": "soft",
  "btn": "solid",
  "rhythm": "plain",
  "block": "ink",
  "hero": "standard",
  "cards": "cozy",
  "fontFamily": "Sora",
  "tracking": "tight"
}/*EDITMODE-END*/;

/* ---- Look presets: each snaps a full reference-inspired combo ---- */
const LOOKS = {
  sellthinker: { theme: "cream",     accent: "indigo",  bg: "glow", surface: "elevated", radius: "soft",  shadow: "soft", btn: "solid",   rhythm: "plain",   hero: "standard", cards: "cozy" },
  yellow:      { theme: "cream",     accent: "indigo",  bg: "flat", surface: "elevated", radius: "round", shadow: "soft", btn: "pill",    rhythm: "bordered",hero: "standard", cards: "cozy" },
  heexo:       { theme: "apricot",   accent: "amber",   bg: "mesh", surface: "elevated", radius: "round", shadow: "deep", btn: "solid",   rhythm: "plain",   hero: "standard", cards: "roomy" },
  gifo:        { theme: "lavender",  accent: "violet",  bg: "mesh", surface: "glass",    radius: "round", shadow: "soft", btn: "pill",    rhythm: "plain",   hero: "centered", cards: "cozy" },
  feytra:      { theme: "sky",       accent: "blue",    bg: "mesh", surface: "elevated", radius: "round", shadow: "soft", btn: "pill",    rhythm: "plain",   hero: "centered", cards: "cozy" },
  doctolib:    { theme: "sky",       accent: "blue",    bg: "flat", surface: "elevated", radius: "round", shadow: "soft", btn: "solid",   rhythm: "plain",   hero: "standard", cards: "cozy" },
  upstream:    { theme: "mint",      accent: "teal",    bg: "mesh", surface: "elevated", radius: "soft",  shadow: "soft", btn: "solid",   rhythm: "plain",   hero: "standard", cards: "cozy" },
  silverpoint: { theme: "sand",      accent: "coral",   bg: "flat", surface: "flat",     radius: "sharp", shadow: "none", btn: "square",  rhythm: "blocks",  block: "espresso", hero: "standard", cards: "roomy" },
  binca:       { theme: "stone",     accent: "ink",     bg: "photo",surface: "glass",    radius: "round", shadow: "soft", btn: "solid",   rhythm: "plain",   hero: "standard", cards: "cozy" },
  aequix:      { theme: "slate",     accent: "forest",  bg: "photo",surface: "glass",    radius: "round", shadow: "deep", btn: "solid",   rhythm: "blocks",  block: "ink",      hero: "standard", cards: "cozy" },
  zencrypto:   { theme: "sage",      accent: "lime",    bg: "flat", surface: "flat",     radius: "sharp", shadow: "none", btn: "square",  rhythm: "bordered",hero: "standard", cards: "compact" },
  livo:        { theme: "blush",     accent: "coral",   bg: "mesh", surface: "elevated", radius: "pill",  shadow: "soft", btn: "pill",    rhythm: "plain",   hero: "centered", cards: "cozy" },
};

const LOOK_OPTIONS = [
  { value: "custom",      label: "Custom (current)" },
  { value: "sellthinker", label: "SellThinker (default)" },
  { value: "yellow",      label: "Yellow.ai — friendly" },
  { value: "heexo",       label: "Heexo — warm mesh" },
  { value: "gifo",        label: "Gifo — pastel glass" },
  { value: "feytra",      label: "Feytra — sky" },
  { value: "doctolib",    label: "Doctolib — clinical" },
  { value: "upstream",    label: "Upstream — mint" },
  { value: "silverpoint", label: "Silverpoint — editorial" },
  { value: "binca",       label: "Binca — nature photo" },
  { value: "aequix",      label: "Aequix — moody glass" },
  { value: "zencrypto",   label: "ZenCrypto — lime brutal" },
  { value: "livo",        label: "Livo — coral soft" },
];

const THEME_OPTIONS = [
  "cream", "lavender", "sky", "mint", "porcelain", "sand",
  "blush", "sage", "slate", "apricot", "stone", "contrast",
].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }));

const ACCENT_OPTIONS = [
  "indigo", "violet", "blue", "teal", "forest", "lime",
  "coral", "amber", "magenta", "ink",
].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }));

function StyleStudio() {
  const [t, setTweak] = useTweaks(STUDIO_DEFAULTS);

  /* Apply every structural/visual knob as a data-* attribute on <html>.
     Defaults are inert in themes.css, so setting them always is safe. */
  useSTE(() => {
    const r = document.documentElement;
    r.dataset.theme   = t.theme;
    r.dataset.accent  = t.accent;
    r.dataset.bg      = t.bg;
    r.dataset.surface = t.surface;
    r.dataset.radius  = t.radius;
    r.dataset.shadow  = t.shadow;
    r.dataset.btn     = t.btn;
    r.dataset.rhythm  = t.rhythm;
    r.dataset.block   = t.block;
    r.dataset.hero    = t.hero;
    r.dataset.cards   = t.cards;
  }, [t.theme, t.accent, t.bg, t.surface, t.radius, t.shadow, t.btn, t.rhythm, t.block, t.hero, t.cards]);

  /* Typography — Sora + tight are the CSS defaults, so they need NO attribute. */
  useSTE(() => {
    const r = document.documentElement;
    if (t.fontFamily === "Sora") delete r.dataset.font;
    else r.dataset.font = t.fontFamily.toLowerCase();
  }, [t.fontFamily]);
  useSTE(() => {
    const r = document.documentElement;
    if (t.tracking === "tight") delete r.dataset.tracking;
    else r.dataset.tracking = t.tracking;
  }, [t.tracking]);

  /* Picking a Look snaps the whole combo. Touching any knob marks it Custom. */
  const applyLook = (name) => {
    if (name === "custom") { setTweak("look", "custom"); return; }
    setTweak({ look: name, ...LOOKS[name] });
  };
  const knob = (key) => (v) => setTweak({ [key]: v, look: "custom" });

  return (
    <TweaksPanel title="Style Studio">
      <TweakSection label="Preset Look" />
      <TweakSelect label="Look" value={t.look} options={LOOK_OPTIONS} onChange={applyLook} />

      <TweakSection label="Color" />
      <TweakSelect label="Theme"  value={t.theme}  options={THEME_OPTIONS}  onChange={knob("theme")} />
      <TweakSelect label="Accent" value={t.accent} options={ACCENT_OPTIONS} onChange={knob("accent")} />

      <TweakSection label="Canvas & Surface" />
      <TweakSelect label="Background" value={t.bg}
        options={[
          { value: "glow", label: "Glow (default)" },
          { value: "mesh", label: "Pastel mesh" },
          { value: "flat", label: "Flat solid" },
          { value: "grid", label: "Grid texture" },
          { value: "photo", label: "Photo hero" },
        ]}
        onChange={knob("bg")} />
      <TweakRadio label="Surface" value={t.surface}
        options={[
          { value: "elevated", label: "Card" },
          { value: "flat", label: "Flat" },
          { value: "glass", label: "Glass" },
        ]}
        onChange={knob("surface")} />

      <TweakSection label="Shape & Depth" />
      <TweakSelect label="Radius" value={t.radius}
        options={[
          { value: "sharp", label: "Sharp" },
          { value: "soft", label: "Soft (default)" },
          { value: "round", label: "Round" },
          { value: "pill", label: "Pill" },
        ]}
        onChange={knob("radius")} />
      <TweakRadio label="Shadow" value={t.shadow}
        options={[
          { value: "none", label: "None" },
          { value: "soft", label: "Soft" },
          { value: "deep", label: "Deep" },
        ]}
        onChange={knob("shadow")} />
      <TweakSelect label="Buttons" value={t.btn}
        options={[
          { value: "solid", label: "Solid (default)" },
          { value: "outline", label: "Outline" },
          { value: "pill", label: "Pill" },
          { value: "square", label: "Square" },
        ]}
        onChange={knob("btn")} />

      <TweakSection label="Structure" />
      <TweakSelect label="Section rhythm" value={t.rhythm}
        options={[
          { value: "plain", label: "Plain (default)" },
          { value: "alt", label: "Alternating tints" },
          { value: "bordered", label: "Bordered" },
          { value: "blocks", label: "Bold blocks" },
        ]}
        onChange={knob("rhythm")} />
      {t.rhythm === "blocks" && (
        <TweakSelect label="Block tone" value={t.block}
          options={[
            { value: "ink", label: "Ink (default)" },
            { value: "charcoal", label: "Charcoal" },
            { value: "espresso", label: "Espresso" },
            { value: "accent", label: "Accent (deep)" },
          ]}
          onChange={knob("block")} />
      )}
      <TweakRadio label="Hero layout" value={t.hero}
        options={[
          { value: "standard", label: "Split" },
          { value: "centered", label: "Center" },
          { value: "reversed", label: "Flip" },
        ]}
        onChange={knob("hero")} />
      <TweakRadio label="Card density" value={t.cards}
        options={[
          { value: "compact", label: "Compact" },
          { value: "cozy", label: "Cozy" },
          { value: "roomy", label: "Roomy" },
        ]}
        onChange={knob("cards")} />

      <TweakSection label="Typography" />
      <TweakRadio label="Font" value={t.fontFamily}
        options={["Sora", "Outfit", "Figtree"]}
        onChange={(v) => setTweak("fontFamily", v)} />
      <TweakRadio label="Tracking" value={t.tracking}
        options={["tight", "normal", "loose"]}
        onChange={(v) => setTweak("tracking", v)} />
    </TweaksPanel>
  );
}

/* Self-mount into its own root */
(function mountStyleStudio() {
  const el = document.createElement("div");
  el.id = "tweaks-studio-root";
  document.body.appendChild(el);
  ReactDOM.createRoot(el).render(<StyleStudio />);
}());
