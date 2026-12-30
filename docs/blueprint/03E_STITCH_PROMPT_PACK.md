# 03E - Google Stitch Manual Prompt Pack (Optional Priority 2 Bridge)

Use this pack only if you want to generate interactive HTML exports inside `https://stitch.withgoogle.com` using our locked `DESIGN.md`. Otherwise, `DESIGN.md` + our 6 Nano Banana 3 screen mockups serve directly as the visual source of truth for Stage 4 (`/sf-4-architect`) and Stage 5 (`/sf-5-builder`).

## How to Use (4 Steps)
1. Open `https://stitch.withgoogle.com` and create a new **Web App** project.
2. Go to **Design Systems → Import DESIGN.md** and upload `DESIGN.md`.
3. Paste any screen prompt below to generate interactive variants.
4. Click **Export → Download ZIP** and save to `./docs/blueprint/stitch_export/`.

## Screen S-01 Prompt: Home — Visual Template Library
Design Screen S-01 `Home — Visual Template Library` for `SNJ Card Studio` strictly following `DESIGN.md`.
- **Light Mode Lock:** Topbar `#12352C`, Canvas `#FAF8F4`, Cards `#FFFFFF`, Text `#3D1E1B`, Accent `#5C1A22`, Gold `#D4AF37`. Fonts: `Cormorant Garamond` headings + `Plus Jakarta Sans` UI.
- **Key Elements:** Slim `60px` topbar (SNJ Logo + `SNJ Card Studio`, Business Profile card pill `Shree Narayan Jewellers`, Light/Dark toggle), 3-column responsive grid of template cards (`SNJ XRF Gold Certificate` with gold `★ Default` badge, `Luxury Visiting Card`, `Gold Guarantee Card`), bottom-right `56px` circular Satin Gold `+` FAB.
- **Exclusions:** No Analytics tab, no Notifications bell, no sidebar clutter, no purple gradients.

## Screen S-02 Prompt: Business Profile Slide-Down Switcher
Design Screen S-02 `Multi-Business Profile Card Switcher` sliding down from the `#12352C` topbar over the active studio.
- **Key Elements:** Pure white elevated tray with 4 visual horizontal account cards (`Shree Narayan Jewellers • Active ✓` with gold border, `Royal Heritage Bullion`, `Shree Ganesh Jewels` clean text-only monogram, and dashed gold `+ Add New Business` card).

## Screen S-03 Prompt: Floating `+` FAB & Master AI Prompt Modal
Design Screen S-03 showing the bottom-right Satin Gold `+` FAB expanded into 2 options (`Import New Template (.html / .svg)` and `Copy AI Prompt for Designing`) plus a centered white modal (`AI Template Builder Prompt`) with a 2-step pill (`Step 1: Nano Banana 3 Preview Image -> Step 2: True-Copy HTML + Profile Bridge`), read-only prompt box, and `#5C1A22` `Copy Master Prompt` button.

## Screen S-04 Prompt: Active Template Studio Workspace (Light & Dark)
Design Screen S-04 `Active Template Studio Workspace` (desktop 2-column split + mobile stacked).
- **Light Mode:** `#12352C` topbar, `#FAF8F4` canvas, `#FFFFFF` left editor card (`Cert. ID`, `Date`, `Name`, `Phone`, `Weight`, `Item`, `Product Karat: 18.13K`, Metal Breakdown `Gold 75.55%`, `Copper 17.79%`, `Silver 4.60%`, `Other 2.06%`), right live CR80 XRF Card preview stage, `#5C1A22` `Export 1200 DPI` button.
- **Dark Mode (Option 1 + Option 2 Combo):** `#2D1318` Velvet Maroon topbar, `#1C1714` Deep Espresso dotted canvas, `#27201C` Stone-Brown editor panel with gold hairlines, `#FAF5EC` text, `#D8B26E` Champagne Gold CTA & metal bars.

## Screen S-05 Prompt: Dual Photo Crop & 0°–360° Rotate Modal
Design Screen S-05 `Crop & Rotate Jewellery Photo` modal: segmented pill (`4-Dot Fixed (WhatsApp)` active in `#12352C` vs `6-Dot Master (Free)`), central photo crop frame with 24K gold corner handles, `-90°` / `0°–360°` slider / `+90°` / `Reset` bar, and `#5C1A22` `Apply to Card` button.
