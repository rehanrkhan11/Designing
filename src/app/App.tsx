import { useState } from "react";

// ── Brand data ──────────────────────────────────────────────────────────────

const BRAND_COLORS = [
  {
    name: "Espresso",
    role: "Primary",
    hex: "#2C1A0E",
    cmyk: "C0 M38 Y56 K83",
    bg: "#2C1A0E",
    text: "#F5F0E8",
  },
  {
    name: "Terracotta",
    role: "Secondary",
    hex: "#C4703A",
    cmyk: "C0 M43 Y70 K23",
    bg: "#C4703A",
    text: "#FDFAF4",
  },
  {
    name: "Wheat",
    role: "Accent",
    hex: "#E8B97A",
    cmyk: "C0 M20 Y47 K9",
    bg: "#E8B97A",
    text: "#2C1A0E",
  },
  {
    name: "Cream",
    role: "Background",
    hex: "#F5F0E8",
    cmyk: "C0 M3 Y7 K4",
    bg: "#F5F0E8",
    text: "#2C1A0E",
    border: "1px solid rgba(44,26,14,0.15)",
  },
  {
    name: "Bark",
    role: "Dark Neutral",
    hex: "#3D2B1F",
    cmyk: "C0 M29 Y49 K76",
    bg: "#3D2B1F",
    text: "#F5F0E8",
  },
  {
    name: "Linen",
    role: "Light Neutral",
    hex: "#E8DFD0",
    cmyk: "C0 M5 Y11 K9",
    bg: "#E8DFD0",
    text: "#2C1A0E",
  },
];

const FONT_HIERARCHY = [
  {
    label: "Display",
    family: "Playfair Display",
    weight: "700",
    size: "48px / 56px",
    usage: "Hero headings, brand name, editorial pull quotes",
    sample: "Brewed with intention.",
    class: "font-playfair text-5xl font-bold",
  },
  {
    label: "Header",
    family: "Playfair Display",
    weight: "500",
    size: "28px / 36px",
    usage: "Section titles, card headings, menu category names",
    sample: "Origin & Craft",
    class: "font-playfair text-3xl font-medium",
  },
  {
    label: "Body",
    family: "DM Sans",
    weight: "400",
    size: "16px / 26px",
    usage: "Running copy, descriptions, menu item text",
    sample: "Sourced from single-origin farms, roasted in small batches.",
    class: "font-dmsans text-base font-normal",
  },
  {
    label: "Caption",
    family: "DM Sans",
    weight: "500",
    size: "12px / 18px",
    usage: "Labels, tags, timestamps, UI chrome",
    sample: "EST. 2026 — PORTLAND, OR",
    class: "font-dmsans text-xs font-medium tracking-widest uppercase",
  },
  {
    label: "Mono / Data",
    family: "DM Mono",
    weight: "400",
    size: "13px / 20px",
    usage: "Hex codes, SKUs, technical specs, price labels",
    sample: "#2C1A0E — C0 M38 Y56 K83",
    class: "font-mono text-sm",
  },
];

const MOCKUPS = [
  {
    title: "Kraft Packaging",
    subtitle: "Retail Coffee Bags · 250g & 500g",
    tag: "Packaging",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=420&fit=crop&auto=format",
    alt: "Kraft paper coffee bags with espresso brand label",
  },
  {
    title: "Business Card",
    subtitle: "140# Uncoated Stock · Letterpress",
    tag: "Print",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=420&fit=crop&auto=format",
    alt: "Minimal business cards on a wooden surface",
  },
  {
    title: "Exterior Signage",
    subtitle: "Brushed Brass Channel Letters · 48in",
    tag: "Environmental",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=420&fit=crop&auto=format",
    alt: "Modern café exterior with branded signage",
  },
  {
    title: "Paper Cup",
    subtitle: "12oz Double-Wall · Compostable",
    tag: "Packaging",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=420&fit=crop&auto=format",
    alt: "Branded paper coffee cup with latte art",
  },
  {
    title: "Menu Board",
    subtitle: "Chalkboard + Brass Rail System",
    tag: "Environmental",
    img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&h=420&fit=crop&auto=format",
    alt: "Café interior menu board with handwritten items",
  },
  {
    title: "Loyalty Card",
    subtitle: "Spot UV + Blind Emboss · 16pt",
    tag: "Print",
    img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=420&fit=crop&auto=format",
    alt: "Coffee loyalty punch cards fanned on marble",
  },
];

const STYLE_RULES = [
  {
    heading: "Clear Space",
    icon: "◻",
    rule: "Minimum clear space around the primary logo equals the cap-height of the wordmark (X). Never crowd the mark.",
    detail: "Apply on all sides before any adjacent element.",
  },
  {
    heading: "Minimum Size",
    icon: "◼",
    rule: "Digital: 120px wide minimum. Print: 32mm minimum. Below these, use the icon mark only.",
    detail: "Never scale below threshold — legibility degrades.",
  },
  {
    heading: "Color Usage",
    icon: "◑",
    rule: "Use Espresso on Cream (primary), Terracotta on Cream (accent). Never place Wheat on Cream — insufficient contrast.",
    detail: "All combos must meet WCAG AA (4.5:1 body, 3:1 large).",
  },
  {
    heading: "Type Lockup",
    icon: "Aa",
    rule: "Playfair Display leads all brand communications. DM Sans handles all body and UI copy. Never mix in a third typeface.",
    detail: "Italic Playfair reserved for editorial pull quotes only.",
  },
  {
    heading: "Logo Don'ts",
    icon: "✗",
    rule: "Do not rotate, stretch, recolor outside the approved palette, add drop shadows, place on a busy photo without an overlay, or use outline-only versions.",
    detail: "Use approved white-on-dark and dark-on-light reversed variants.",
  },
  {
    heading: "Photography",
    icon: "⬛",
    rule: "Use warm-toned, naturally lit imagery. Avoid sterile white or high-key photos. Grain filter at 4–8% adds tactility.",
    detail: "Approved tonal range: 3200K–4800K color temperature.",
  },
];

const SOFTWARE_BADGES = [
  { name: "Adobe Illustrator", abbr: "Ai", color: "#FF9A00" },
  { name: "Adobe Photoshop", abbr: "Ps", color: "#31A8FF" },
  { name: "Figma", abbr: "Fig", color: "#A259FF" },
];

// ── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {children}
    </span>
  );
}

function SectionDivider({ index }: { index: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <span
        className="text-[10px] font-mono tracking-widest text-muted-foreground"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        {index}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

// ── Logo Mark SVG ────────────────────────────────────────────────────────────

function LogoMark({ size = 80, dark = false }: { size?: number; dark?: boolean }) {
  const fg = dark ? "#F5F0E8" : "#2C1A0E";
  const accent = "#C4703A";
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="36" stroke={fg} strokeWidth="2" />
      <path
        d="M24 52 C24 52 28 28 40 28 C52 28 56 52 56 52"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="40" cy="52" rx="14" ry="4" stroke={fg} strokeWidth="1.5" fill="none" />
      <path d="M40 28 L40 22" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M36 24 C36 24 38 20 42 20 C46 20 46 24 46 24" stroke={accent} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M32 52 L32 58 M48 52 L48 58" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconMark({ size = 40, dark = false }: { size?: number; dark?: boolean }) {
  const fg = dark ? "#F5F0E8" : "#2C1A0E";
  const accent = "#C4703A";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 28 C10 28 14 12 20 12 C26 12 30 28 30 28"
        stroke={fg}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="20" cy="28" rx="9" ry="3" fill={accent} />
      <path d="M20 12 L20 8" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 10 C17 10 18.5 7 21 7 C23.5 7 24 10 24 10" stroke={accent} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function App() {
  const [activeStyleTab, setActiveStyleTab] = useState<"logo" | "color" | "type">("logo");

  const styleTabContent = {
    logo: STYLE_RULES.filter((_, i) => i < 2),
    color: STYLE_RULES.filter((_, i) => i >= 2 && i < 4),
    type: STYLE_RULES.filter((_, i) => i >= 4),
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-8 py-10">
          <div className="flex flex-col gap-6">
            {/* Top row */}
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <LogoMark size={56} />
                <div>
                  <p
                    className="text-[10px] font-mono tracking-[0.25em] uppercase text-muted-foreground mb-1"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Brand Identity System · v1.0
                  </p>
                  <h1
                    className="text-3xl font-bold text-foreground leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Café Startup
                    <br />
                    <span className="italic text-accent">Brand Identity</span>
                  </h1>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="flex gap-2">
                  {SOFTWARE_BADGES.map((badge) => (
                    <div
                      key={badge.name}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card"
                      title={badge.name}
                    >
                      <span
                        className="w-4 h-4 rounded text-white text-[9px] font-bold flex items-center justify-center"
                        style={{ backgroundColor: badge.color, fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {badge.abbr[0]}
                      </span>
                      <span className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
                        {badge.name}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  className="text-[11px] font-mono text-muted-foreground tracking-wider"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  May 2026 – June 2026
                </span>
              </div>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-8 pt-2 border-t border-border flex-wrap">
              {[
                ["Client", "Ember & Oak Coffee Co."],
                ["Studio", "Ateliers North"],
                ["Deliverables", "Logo · Typography · Color · Mockups"],
                ["Status", "Final Delivery"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5">
                  <span
                    className="text-[9px] font-mono tracking-[0.2em] uppercase text-muted-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {k}
                  </span>
                  <span className="text-sm text-foreground font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-8 py-16 flex flex-col gap-20">

        {/* ── 01 Logo & Typography ──────────────────────────────────────── */}
        <section>
          <SectionDivider index="01" />
          <div className="flex items-baseline justify-between mb-10 flex-wrap gap-3">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Logo & Typography
            </h2>
            <SectionLabel>Identity Marks · Type System</SectionLabel>
          </div>

          {/* Logo showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {/* Primary logo — light */}
            <div className="col-span-1 md:col-span-1 bg-card border border-border rounded-xl p-8 flex flex-col items-center gap-5">
              <SectionLabel>Primary Mark · Light</SectionLabel>
              <div className="flex flex-col items-center gap-3">
                <LogoMark size={80} />
                <div className="text-center">
                  <p
                    className="text-xl font-bold tracking-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Ember & Oak
                  </p>
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mt-0.5"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Coffee Co.
                  </p>
                </div>
              </div>
              <span
                className="text-[9px] font-mono text-muted-foreground mt-auto"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                On Cream · Primary Usage
              </span>
            </div>

            {/* Primary logo — dark */}
            <div className="col-span-1 md:col-span-1 bg-primary border border-border rounded-xl p-8 flex flex-col items-center gap-5">
              <SectionLabel>Primary Mark · Dark</SectionLabel>
              <div className="flex flex-col items-center gap-3">
                <LogoMark size={80} dark />
                <div className="text-center">
                  <p
                    className="text-xl font-bold tracking-tight text-primary-foreground"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Ember & Oak
                  </p>
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase text-[#C4B09A] mt-0.5"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Coffee Co.
                  </p>
                </div>
              </div>
              <span
                className="text-[9px] font-mono text-[#7A6A58] mt-auto"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                On Espresso · Reversed
              </span>
            </div>

            {/* Secondary / Icon mark */}
            <div className="col-span-1 flex flex-col gap-4">
              <div className="bg-card border border-border rounded-xl p-6 flex flex-col items-center gap-4 flex-1">
                <SectionLabel>Icon Mark</SectionLabel>
                <IconMark size={56} />
                <span
                  className="text-[9px] font-mono text-muted-foreground"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Favicon · App Icon · Emboss
                </span>
              </div>
              <div
                className="rounded-xl p-6 flex flex-col items-center gap-4 flex-1 border border-transparent"
                style={{ backgroundColor: "#C4703A" }}
              >
                <SectionLabel>Icon Mark · Accent</SectionLabel>
                <IconMark size={56} dark />
                <span
                  className="text-[9px] font-mono text-[#FDFAF4] opacity-70"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  On Terracotta · Alt Usage
                </span>
              </div>
            </div>
          </div>

          {/* Typography hierarchy */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-8 py-5 border-b border-border flex items-center justify-between">
              <h3
                className="text-base font-medium"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Type Hierarchy
              </h3>
              <SectionLabel>Font System</SectionLabel>
            </div>
            <div className="divide-y divide-border">
              {FONT_HIERARCHY.map((item) => (
                <div
                  key={item.label}
                  className="px-8 py-6 grid grid-cols-[100px_1fr_200px] gap-6 items-center hover:bg-muted/50 transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className="text-[9px] font-mono tracking-widest uppercase text-accent"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="text-[10px] font-mono text-muted-foreground"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {item.size}
                    </span>
                  </div>
                  <div
                    className={item.class}
                    style={{
                      fontFamily:
                        item.family === "Playfair Display"
                          ? "'Playfair Display', serif"
                          : item.family === "DM Mono"
                          ? "'DM Mono', monospace"
                          : "'DM Sans', sans-serif",
                    }}
                  >
                    {item.sample}
                  </div>
                  <div className="hidden md:flex flex-col gap-1">
                    <span
                      className="text-[9px] font-mono text-muted-foreground"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {item.family} · {item.weight}w
                    </span>
                    <span className="text-xs text-muted-foreground leading-snug">{item.usage}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 02 Color Palette ──────────────────────────────────────────── */}
        <section>
          <SectionDivider index="02" />
          <div className="flex items-baseline justify-between mb-10 flex-wrap gap-3">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Color Palette System
            </h2>
            <SectionLabel>Hex · CMYK · Usage</SectionLabel>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {BRAND_COLORS.map((color) => (
              <div key={color.name} className="flex flex-col rounded-xl overflow-hidden border border-border shadow-sm">
                {/* Swatch */}
                <div
                  className="h-32 flex items-end p-3"
                  style={{
                    backgroundColor: color.bg,
                    border: color.border ?? undefined,
                  }}
                >
                  <span
                    className="text-[9px] font-mono tracking-widest uppercase px-1.5 py-0.5 rounded"
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      color: color.text,
                      backgroundColor: color.text === "#2C1A0E" ? "rgba(44,26,14,0.08)" : "rgba(245,240,232,0.15)",
                    }}
                  >
                    {color.role}
                  </span>
                </div>
                {/* Info */}
                <div className="bg-card p-3 flex flex-col gap-1.5 flex-1">
                  <p className="text-sm font-medium text-foreground">{color.name}</p>
                  <p
                    className="text-[10px] font-mono text-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {color.hex}
                  </p>
                  <p
                    className="text-[9px] font-mono text-muted-foreground leading-snug"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {color.cmyk}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Color usage grid */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Primary on BG", fg: "#2C1A0E", bg: "#F5F0E8", note: "4.5:1+ AA ✓" },
              { label: "Accent on BG", fg: "#C4703A", bg: "#F5F0E8", note: "3.2:1 Large AA ✓" },
              { label: "Light on Dark", fg: "#F5F0E8", bg: "#2C1A0E", note: "14.8:1 AAA ✓" },
              { label: "Accent on Dark", fg: "#E8B97A", bg: "#2C1A0E", note: "6.1:1 AA ✓" },
            ].map((combo) => (
              <div
                key={combo.label}
                className="rounded-xl p-5 flex flex-col justify-between h-24 border border-border"
                style={{ backgroundColor: combo.bg }}
              >
                <span
                  className="text-base font-semibold"
                  style={{
                    color: combo.fg,
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {combo.label}
                </span>
                <span
                  className="text-[9px] font-mono"
                  style={{ color: combo.fg, fontFamily: "'DM Mono', monospace", opacity: 0.7 }}
                >
                  {combo.note}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 03 Brand Style Guide ─────────────────────────────────────── */}
        <section>
          <SectionDivider index="03" />
          <div className="flex items-baseline justify-between mb-10 flex-wrap gap-3">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Brand Style Guide
            </h2>
            <SectionLabel>Rules · Guidelines · Usage</SectionLabel>
          </div>

          {/* Tab controls */}
          <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit mb-8">
            {(["logo", "color", "type"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveStyleTab(tab)}
                className={`px-5 py-2 rounded-md text-sm font-medium transition-all ${
                  activeStyleTab === tab
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "logo" ? "Logo Rules" : tab === "color" ? "Color Usage" : "Typography"}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {styleTabContent[activeStyleTab].map((rule) => (
              <div
                key={rule.heading}
                className="bg-card border border-border rounded-xl p-7 flex flex-col gap-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-xl text-foreground flex-shrink-0 font-mono"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {rule.icon}
                  </span>
                  <div>
                    <h3
                      className="text-base font-semibold mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {rule.heading}
                    </h3>
                    <p className="text-sm text-foreground leading-relaxed">{rule.rule}</p>
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <p
                    className="text-[10px] font-mono text-muted-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {rule.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Clear space diagram */}
          {activeStyleTab === "logo" && (
            <div className="mt-6 bg-card border border-border rounded-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <SectionLabel>Clear Space Diagram</SectionLabel>
                <span
                  className="text-[10px] font-mono text-muted-foreground"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  X = cap-height of wordmark
                </span>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  {/* Outer exclusion zone */}
                  <div
                    className="border-2 border-dashed rounded-sm flex items-center justify-center"
                    style={{
                      borderColor: "#C4703A",
                      padding: "32px",
                      width: "260px",
                      height: "200px",
                    }}
                  >
                    {/* Inner logo area */}
                    <div className="flex flex-col items-center gap-2 bg-muted/40 rounded-lg px-6 py-4">
                      <LogoMark size={52} />
                      <p
                        className="text-sm font-bold"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        Ember & Oak
                      </p>
                    </div>
                  </div>
                  {/* Labels */}
                  {[
                    { text: "X", pos: "top-2 left-1/2 -translate-x-1/2" },
                    { text: "X", pos: "bottom-2 left-1/2 -translate-x-1/2" },
                    { text: "X", pos: "left-1 top-1/2 -translate-y-1/2" },
                    { text: "X", pos: "right-1 top-1/2 -translate-y-1/2" },
                  ].map(({ text, pos }, i) => (
                    <span
                      key={i}
                      className={`absolute text-[10px] font-mono text-accent ${pos}`}
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ── 04 Mockup Showcase ───────────────────────────────────────── */}
        <section>
          <SectionDivider index="04" />
          <div className="flex items-baseline justify-between mb-10 flex-wrap gap-3">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Mockup Showcase
            </h2>
            <SectionLabel>Packaging · Print · Environmental</SectionLabel>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MOCKUPS.map((item) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-xl overflow-hidden group hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                <div
                  className="relative overflow-hidden bg-muted"
                  style={{ aspectRatio: "4/3" }}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span
                    className="absolute top-3 right-3 text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-full bg-card/90 text-foreground backdrop-blur-sm"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-1">
                  <h3
                    className="text-base font-semibold text-foreground"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[11px] font-mono text-muted-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────────── */}
        <footer className="border-t border-border pt-10 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <IconMark size={28} />
            <span
              className="text-sm font-medium text-muted-foreground"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ember & Oak Coffee Co. — Brand Identity Kit v1.0
            </span>
          </div>
          <span
            className="text-[10px] font-mono text-muted-foreground"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            © 2026 Ateliers North · All Rights Reserved
          </span>
        </footer>
      </main>
    </div>
  );
}
