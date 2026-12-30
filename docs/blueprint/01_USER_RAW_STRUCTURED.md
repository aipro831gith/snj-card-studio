# 01 - User Raw Requirements (Structured in Plain English) — v2.0 (Unified PWA Sync)

- **Project Working Name:** Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile PWA Studio
- **Confirmed Depth Level:** Level 2: Medium (Standard)
- **Target Platforms:** 50% Android Phone + 50% Windows Laptop (Installable Offline-First Responsive PWA — zero internet required after first load; compatible with Epson Photo+ & Epson EcoTank L8050 workflow)
- **Updated Date:** 2026-12-30

## 1. Core Idea (In Simple Words)
Build an ultra-minimal, luxury-looking, offline-first **Multi-Template PVC Card & Business Profile PWA Studio** for **Shree Narayan Jewellers** (and any other business profile the user creates). Any non-coder or showroom staff member can open the app (which auto-opens their **Default Template** or shows the visual **Home Template Library**), switch between multiple **Business Profiles** (Netflix / Google Pay-style visual card switcher on Home AND top bar inside any template), enter a Product Karat (which automatically calculates Gold Purity % and splits the remaining alloy into 25% Silver, 65% Copper, and 10% Other totaling 100.00%, with full manual override), crop/rotate the jewellery photo (4-Dot Fixed or 6-Dot Master + 0°–360° rotation), see a lifetime offline plain-text QR code auto-update live, and export a razor-sharp **1200 DPI (4K) / 720 DPI / 600 DPI CR80 PVC PNG** ready for **Epson Photo+ → Epson L8050**.

Users can also tap a **Floating `+` Action Button (FAB)** to either **Import New AI-Generated HTML/SVG Templates** (running Chrome-identically inside a sandboxed runtime with live Business Profile auto-sync) or **Copy the Master AI Prompt for Designing** (which enforces a 2-step workflow: Nano Banana 3 visual preview first → approved true-copy HTML wired to the app's auto-binding bridge).

## 2. Target Users and Access Control
- **Owner / Admin Controls:** Manages Business Profiles (Logo, Name, Address, Phone, Email, GST, Default Template), sets the Default Launch Template on the Home Library, imports new AI-generated templates via Floating `+` FAB, toggles SNJ logo ON/OFF, and edits any card text.
- **Staff / Non-Coder Operator:** Opens the app, fills simple clean form fields using **Enter-to-next-field** keyboard flow (or thumb-friendly Android inputs), uploads/crops the jewellery photo, and exports a 1200/720/600 DPI PNG — zero coding knowledge required ("koi bhi aasani se use kar sake").

## 3. Complete Feature List (As Stated by User — v2.0 Locked)
### Module A: Home Screen — Visual Template Library & Default Launch
- Visual gallery showing card thumbnails + Template Names + **"Set as Default" star/pin** (when set, app launches directly into that default template). `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- Ships pre-loaded with the pixel-exact **Shree Narayan Jewellers Imperial Maroon & 24K Gold XRF Card** (`1798551867579.png`).

### Module B: Multi-Business Profile Switcher (Netflix / Google Pay Card Style)
- Pre-loaded with **Shree Narayan Jewellers** (with exact SNJ sunburst/gear logo `1000202754.jpg`). `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- Unlimited Business Profiles storing: **Logo (optional), Business Name, Address, Phone, Email, GST, Default Template**.
- Accessible in TWO places via a **visual account-card switcher** (NOT a plain text dropdown): (1) Home Screen, and (2) Top-bar slide-down visual card tray inside any open Template.
- Switching profiles live-swaps all matching fields & logo on the active card, safely ignores unused fields (e.g., GST on XRF card), and cleanly hides the logo into the card background when a business has no logo.

### Module C: Floating `+` Action Button (FAB — Excel/Sheets Style) & Hybrid Template Engine
- Bottom-right `+` FAB opens 2 clean actions:
  1. **Create / Import New Template:** Upload `.html` / `.svg` template + set name → runs inside a **Sandboxed `<iframe>` Template Runtime** (100% Chrome-identical rendering, zero CSS conflicts).
  2. **Copy AI Prompt for Designing:** Copies a master technical prompt specifying *HOW* to build compatible templates (600/720/1200 DPI, **Step 1:** Nano Banana 3 visual preview image for approval first, **Step 2:** true-copy HTML wired to the 15-line `window.postMessage` Business Profile auto-binding bridge).

### Module D: Default Premium XRF Gold Testing Certificate Template (Locked Rules)
- **Default Brand Name:** `SHREE NARAYAN JEWELLERS` (100% editable). `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- **Exact SNJ Logo (`1000202754.jpg`):** Sunburst/gear emblem containing stylized `SNJ`. **Must NEVER alter geometry.** Background removed cleanly; **1-Click Logo ON/OFF Switch**. `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- **100% Editable Text:** Shop Name, Address, Subtitle, all 6 rows, Karat, all 4 metal names (`Gold`, `Copper`, `Silver`, `Other`), all 4 percentages, and Footer Note are 100% manually editable. `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- **Exact 6-Row Order:** `Cert. ID` (compulsory, 6-digit unique non-repeating), `Date` (compulsory), `Name` (optional), `Phone` (optional), `Weight` (compulsory, single field only — NO Gross/Net split), `Item` (optional). `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- **Extra-Large Karat Highlight + Capital `K`:** Bold prominent maroon-gold ribbon reading `PRODUCT KARAT : 18.13K` (capital `K`, manually editable). `[USER CUSTOM RULE - DO NOT OVERWRITE]`
- **Karat-to-Metal Auto-Split Formula (`10000` Integer Basis Points = `100.00%` Exact):** `[USER CUSTOM RULE - DO NOT OVERWRITE]`
  - `Gold % = (Karat / 24) × 100`
  - `Remaining % = 100.00% - Gold %`
  - `Silver % = 25% of Remaining %`
  - `Copper % = 65% of Remaining %`
  - `Other % = Remaining % - (Silver % + Copper %)` (~10% exact residual).

### Module E: Auto-Updating Lifetime Offline Plain-Text QR Code
- Plain formatted kid-friendly text only (zero URLs/servers, 100% offline forever, auto-updates live on every edit, fills ~86% of its white rounded box with 4-module quiet zone). `[USER CUSTOM RULE - DO NOT OVERWRITE]`

### Module F: Preset Photo Slot with Dual-Mode Cropper & 0°–360° Rotation
- Click directly on the card's photo frame OR Upload button → **4-Dot Fixed** (aspect-locked WhatsApp style) + **6-Dot Master** (6 independent handles) + quick ±90° and smooth **0°–360°** rotation. `[USER CUSTOM RULE - DO NOT OVERWRITE]`

### Module G: Ultra-Sharp Print Export (1200 DPI 4K / 720 DPI / 600 DPI)
- Exports sRGB PNGs with exact W3C `pHYs` chunks for **Epson Photo+ → Epson EcoTank L8050**:
  - `1200 DPI (4K Ultra)`: `4044 × 2550 px` (`pHYs = 47244 px/m`)
  - `1200 DPI + 2mm Bleed`: `4233 × 2739 px`
  - `720 DPI (Epson L8050 Native Best)`: `2426 × 1530 px` (`pHYs = 28346 px/m`)
  - `600 DPI (Standard)`: `2022 × 1275 px` (`pHYs = 23622 px/m`)

## 4. UI/UX & Ergonomics Preferences (Locked from UI Grill-Me)
- **Brand Vibe:** Luxury Atelier (royal deep brown, deep maroon, emerald green, warm gold accents), ultra-minimal, zero clutter.
- **Inspirations:** Apple, CaratLane, Tanishq, Alibaba, Wise.
- **Theme & Density:** **Dark + Light Mode Toggle**, balanced spacious density (neither cramped nor overly empty).
- **Typography:** **Luxury Editorial Serif** for app headings + **Clean Modern Sans** for workspace forms + tabular monospace for numbers.
- **Keyboard & Motion:** **Enter-to-next-field** fast form progression on Windows; subtle video-cut-like transitions.
- **Hard Bans:** NO neon purple AI gradients, NO tiny unreadable buttons, NO crowded toolbars.
