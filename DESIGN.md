# DESIGN.md - SNJ Card Studio (Multi-Template PVC Card & Business Profile PWA)

## 1. Visual Theme and Atmosphere
- **Trade & Surface Mode:** `software` | `Operate` (Studio Workspace & Modals) + `Experience` (Home Template Library & Business Switcher)
- **Mood:** Royal Luxury Atelier, Calm Precision, Airy Minimalism, Tactile Heritage
- **Taste Dials:** Visual Density `5/10`, Design Variance `4/10`, Motion Intensity `3/10`
- **Design Philosophy:** Light Mode uses a disciplined 3-Color Luxury Harmony (Deep Royal Emerald taskbar + Apple Warm Ivory workspace + Deep Espresso-Maroon & 24K Gold accents) so zero single color dominates or looks gaudy, letting the PVC card pop like a framed jewel. Dark Mode shifts smoothly into the **Option 1 + Option 2 Combo** (Deep Velvet Maroon taskbar + Royal Deep Espresso Brown canvas & dotted stage + Warm Stone-Brown panels + Champagne Gold accents) for zero eye-strain all-day showroom use.
- **Matched Vault & Brand Inspirations:** `apple` (gallery whitespace & restraint), `ysl` (velvet luxury contrast), `oura` (warm espresso-stone dark hierarchy), `wise` (crystal-clear pill CTAs & zero-confusion actions), `linear.app` (snappy Enter-to-next-field keyboard craft), plus Tanishq & CaratLane Indian jewellery trust cues.

## 2. Color Palette and Roles (CSS `:root` Tokens)

### Light Mode (Default — 3-Color Luxury Harmony)
```css
:root, [data-theme="light"] {
  --bg-topbar: #12352C;         /* Deep Royal Emerald — Top Taskbar ONLY */
  --bg-canvas: #FAF8F4;         /* Apple Warm Ivory — Main Workspace Canvas */
  --bg-surface: #FFFFFF;        /* Pure Gallery White — Cards, Forms, Modals */
  --bg-surface-subtle: #F3EFE8; /* Soft Alabaster — Read-only / Prompt Boxes */
  --text-primary: #3D1E1B;      /* Deep Espresso Brown — Headings & Primary Copy (WCAG AAA) */
  --text-muted: #6E5954;        /* Warm Taupe — Secondary Labels & Hints (WCAG AA >= 4.5:1) */
  --text-on-topbar: #FAF5EC;    /* Warm Ivory — Topbar Text */
  --border-subtle: rgba(61, 30, 27, 0.12); /* Hairline Warm Border */
  --accent-primary: #5C1A22;    /* Imperial Maroon-Brown — Primary CTA ('Export 1200 DPI', 'Apply') */
  --accent-gold: #D4AF37;       /* Satin 24K Gold — Logo, Floating '+' FAB, Default Star, Active Borders */
  --status-success: #1F7A4C;    /* Emerald Success */
  --status-warning: #B8860B;    /* Burnished Gold Warning */
  --status-danger: #C0392B;     /* Crimson Error */
}
```

### Dark Mode (Toggle Shift — Option 1 Velvet Maroon + Option 2 Warm Espresso Combo)
```css
[data-theme="dark"] {
  --bg-topbar: #2D1318;         /* Deep Velvet Maroon (Option 1) — Top Taskbar */
  --bg-canvas: #1C1714;         /* Royal Deep Espresso Brown (Option 2) — Main Canvas & Dotted Stage */
  --bg-surface: #27201C;        /* Warm Stone-Brown (Option 2) — Elevated Editor Cards & Modals */
  --bg-surface-subtle: #1F1916; /* Recessed Espresso — Inputs & Code/Prompt Boxes */
  --text-primary: #FAF5EC;      /* Warm Ivory (Option 1) — Primary Text (WCAG AAA) */
  --text-muted: #B8A99A;        /* Warm Sand — Muted Labels (WCAG AA >= 4.5:1) */
  --text-on-topbar: #FAF5EC;    /* Warm Ivory — Topbar Text */
  --border-subtle: rgba(212, 175, 55, 0.22); /* Hairline 24K Gold Border (Option 1) */
  --accent-primary: #D8B26E;    /* Champagne Gold (Option 2) — Primary CTA & Metal Bars */
  --accent-gold: #D4AF37;       /* Satin 24K Gold — Logo, Floating '+' FAB, Active Badges */
  --status-success: #3A9D68;    /* Soft Emerald Success */
  --status-warning: #E0B45A;    /* Warm Gold Warning */
  --status-danger: #E05A5A;     /* Soft Crimson Error */
}
```

## 3. Typography Rules
- **Display / App Headings:** `'Cormorant Garamond', Georgia, serif` (App Title `SNJ Card Studio`, Page Headings `Template Library`, Modal Titles), tight tracking (`-0.015em`), fluid `clamp(1.25rem, 2vw, 1.75rem)`, `text-wrap: balance`.
- **Workspace UI & Forms:** `'Plus Jakarta Sans', system-ui, sans-serif`, minimum `14px` desktop / `16px` mobile inputs (prevents iOS/Android auto-zoom), line-height `1.5`.
- **Numeric / XRF Assay Data:** `'JetBrains Mono', monospace`, `font-variant-numeric: tabular-nums` for `Cert. ID`, `Weight`, `Product Karat (18.13K)`, and Metal `%` breakdown.

## 4. Component Stylings (Single Locked UI Kit: Shadcn UI + Custom Luxury Tokens)
- **Primary Buttons:** `10px` radius, `>= 44px` height, Light fill `#5C1A22` with `#FAF5EC` text / Dark fill `#D8B26E` with `#1C1714` text; subtle `1px` lift on hover (`transform: translateY(-1px)`), disabled `0.45` opacity.
- **Secondary / Ghost Buttons:** Transparent fill with `1px solid var(--border-subtle)`, `var(--text-primary)` text, soft tinted hover.
- **Cards & Containers:** `14px` radius (`16px` for modals), `20px–24px` internal padding, soft warm elevation shadow in Light Mode, `1px` gold hairline border + luminance boost in Dark Mode.
- **Inputs & Forms:** Crisp label above input, `>= 44px` height, `16px` font on mobile, `2px solid var(--accent-gold)` visible focus ring, supports **Enter-to-next-field** progression across all certificate fields.
- **Business Profile Card Switcher (S-02):** Visual horizontal account cards (Netflix / Google Pay style) inside a smooth slide-down tray from the top taskbar — NEVER a plain `<select>` text dropdown.
- **Floating `+` Action Button (S-03):** Fixed `56 × 56px` circular Satin Gold (`#D4AF37`) button at `bottom: 24px; right: 24px` expanding upward into a 2-option speed-dial menu (`Import New Template`, `Copy AI Prompt for Designing`).

## 5. Layout Principles
- **Desktop (`>= 1024px` — 50% Windows):** Sticky `60px` Top Taskbar (Home/Logo left, Business Profile Pill center-left, Dark/Light Toggle + Primary Export Button right) + 2-column Split Studio (`380px` scrollable left editor panel + flexible right live card preview stage with generous breathing room).
- **Mobile (`< 768px` — 50% Android):** Compact Top Taskbar + Sticky top Live Card Preview + smooth vertical thumb-friendly form cards below + floating `+` FAB safely clear of bottom gesture bar (`env(safe-area-inset-bottom)`).
- **Spacing Scale:** Strict `4px / 8px` rhythm (`8, 12, 16, 20, 24, 32px`).

## 6. Depth, Elevation and Motion
- **Elevation System:** Light Mode uses warm-tinted soft shadows (`0 8px 28px rgba(61, 30, 27, 0.08)`); Dark Mode uses surface luminance stepping (`#1C1714 → #27201C`) + subtle gold hairlines (`rgba(212, 175, 55, 0.22)`).
- **Allowed Motion Properties:** Strictly GPU-safe `transform` and `opacity` only (never `transition: all`).
- **Easing Curves:** Crisp video-cut-like `180ms cubic-bezier(0.23, 1, 0.32, 1)` on modals, slide-down Business Profile tray, and FAB speed-dial; `prefers-reduced-motion` softens to `opacity` fade.
- **Glass / WebGL Gate:** Zero WebGL (`software` trade); subtle `backdrop-filter: blur(8px)` allowed ONLY on modal overlays and sticky topbar.

## 7. Do's and Don'ts (Explicit Anti-Slop Craft Floor)
- **NEVER** use neon purple/blue AI gradients, pure `#000000` black backgrounds, or monochrome all-green/all-brown walls.
- **NEVER** add unrequested clutter tabs (`Analytics`, `Billing`, `Notifications`, `Rulers`, or crowded Photoshop toolbars) — keep strictly to the 5 approved PWA screens (`S-01` to `S-05`).
- **NEVER** use emojis in place of `Lucide 1.5px` SVG icons.
- **NEVER** alter the exact SNJ sunburst/gear logo geometry (`1000202754.jpg`).
- **NEVER** hardcode hex colors inside React/HTML components — always reference CSS `:root` variables so Light ↔ Dark switching is instant and spotless.

## 8. Responsive Behavior & Accessibility Gates
- **Verified Breakpoints:** `375px` (Android mobile), `768px` (tablet), `1024px` (laptop), `1440px` (desktop).
- **Mobile Guarantees:** Zero horizontal scroll, `>= 44 × 44px` tap targets on every button/toggle/star, `min-width: 0` on flex rows.
- **Accessibility:** Semantic `<button>`/`<label>`, visible `:focus-visible` gold ring, `aria-label` on icon-only controls (`+` FAB, Dark/Light toggle, Close modal), WCAG AA `>= 4.5:1` contrast verified in both Light & Dark themes.

## 9. Agent Prompt Guide (For Stage 4 Architect & Stage 5 `sf-frontend-builder`)
- **Quick Token Cheat-Sheet:** Light (`#12352C` topbar, `#FAF8F4` canvas, `#FFFFFF` cards, `#3D1E1B` text, `#5C1A22` CTA, `#D4AF37` gold) | Dark (`#2D1318` topbar, `#1C1714` canvas, `#27201C` cards, `#FAF5EC` text, `#D8B26E` CTA, `#D4AF37` gold) | Fonts: `Cormorant Garamond` + `Plus Jakarta Sans` + `JetBrains Mono` | Kit: `Shadcn UI` + `Lucide` icons.
- **Execution Contract:** `sf-frontend-builder` MUST import these exact `:root` tokens verbatim and strictly enforce the 5-screen ultra-minimal layout without adding extra unrequested nav tabs.
