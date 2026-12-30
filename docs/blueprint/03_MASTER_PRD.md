# 03 - Master Product Requirements Document (PRD) — v2.0 (Unified PWA Studio)

## 1-Page Plain-English Executive Approval Sheet

- **What We Are Building:** An ultra-minimal, offline-first, **50% Windows / 50% Android responsive PWA** (**Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile Studio**) that works like a native luxury atelier app. It opens directly into the user's **Default Template** (or visual **Home Template Library**), supports **Multi-Business Profiles** (Netflix / Google Pay-style visual card switcher on Home + slide-down top bar inside any open template), and includes a **Floating `+` Action Button (FAB)** to either **Import AI-Generated HTML/SVG Templates** or **Copy the Master AI Prompt for Designing**.
- **Confirmed Depth Level & Platforms:** **Level 2 (Medium — Standard)** | Installable Offline-First PWA (50% Windows Desktop Chrome/Edge + 50% Android Phone Chrome, zero internet required after first load).
- **Phase 1 MVP (Build Now):**
  1. **Home Screen — Visual Template Library:** Displays card thumbnails + template names + **"Set as Default" star/pin** (auto-opens default template on launch). Ships pre-loaded with the pixel-exact **Shree Narayan Jewellers Imperial Maroon & 24K Gold XRF Card** (`1798551867579.png`).
  2. **Multi-Business Profile Switcher (Netflix / Google Pay Visual Card Style):** Pre-loaded with **Shree Narayan Jewellers** (`1000202754.jpg` exact SNJ gear logo). Users can create unlimited business profiles (Logo, Name, Address, Phone, Email, GST, Default Template). Accessible on the **Home Screen** AND via a **top-bar slide-down visual card menu inside any open Template** (never a plain text dropdown). Switching profiles live-swaps all matching fields & logo on the active card, safely ignores unused fields (e.g., GST on XRF card), and cleanly hides the logo into the card background when a business has no logo.
  3. **Floating `+` Action Button (FAB — Excel/Sheets Style):** Opens 2 clean actions:
     - **Create / Import New Template:** Upload any AI-generated `.html` / `.svg` template + set name & preview thumbnail.
     - **Copy AI Prompt for Designing:** Copies a master technical prompt specifying *HOW* to build compatible templates (600 / 720 / 1200 DPI, **Step 1:** generate a visual preview image via Nano Banana 3 first for approval, **Step 2:** output true-copy HTML wired to the app's 15-line `window.postMessage` auto-binding bridge).
  4. **Hybrid Option A + Option B Template Runtime (Sandboxed `<iframe>` + `postMessage` Bridge):** Every built-in or uploaded HTML template runs inside an isolated sandboxed `<iframe>` so it renders 100% identically to Chrome with zero CSS conflicts, while receiving live `APPLY_BUSINESS_PROFILE` updates from the host PWA.
  5. **Locked XRF Card Engine:** Exact 6-row order (`Cert. ID` 6-digit unique non-repeating, `Date`, `Name`, `Phone`, `Weight` single field only, `Item`), extra-large `PRODUCT KARAT : 18.13K` (capital `K`, manually editable), Karat → `Gold %` + `Remaining` (`25% Silver`, `65% Copper`, `10% Other` via exact `10000` integer basis-points math) + full manual override of Karat, `%`, and metal names, 1-click SNJ Logo ON/OFF toggle, **Enter-to-next-field** keyboard flow, **Dual 4-Dot Fixed / 6-Dot Master Photo Cropper + 0°–360° Rotation**, and **Lifetime Offline Plain-Text QR Code**.
  6. **Ultra-Sharp Print Export (600 / 720 / 1200 DPI 4K):** Exports sRGB PNGs with exact W3C `pHYs` chunks for **Epson Photo+ → Epson EcoTank L8050**:
     - `1200 DPI (4K Ultra)`: `4044 × 2550 px` (`pHYs = 47244 px/m`)
     - `1200 DPI + 2mm Bleed`: `4233 × 2739 px`
     - `720 DPI (Epson L8050 Native Best)`: `2426 × 1530 px` (`pHYs = 28346 px/m`)
     - `600 DPI (Standard)`: `2022 × 1275 px` (`pHYs = 23622 px/m`)
  7. **Dark & Light Mode Toggle:** Luxury Atelier theme (Royal Deep Brown / Imperial Maroon / Emerald / Warm Gold / Ivory) with zero neon purple AI gradients.
- **Phase 2 (Later):** 2-Card Epson L8050 PVC Tray Sheet Exporter with `0.1 mm` X/Y calibration, Local Certificate History & JSON/CSV Backup, Back-side Card Designer, and USB XRF/Weighing Scale bridge.
- **Strictly Out of Scope (Never Build in MVP):** Paid cloud accounts/logins, online dynamic QR short-links (violates lifetime offline rule), direct USB printer driver replacement (Epson Photo+ handles tray printing).

## 1. Meta & Version Control
- **Project Name:** Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile PWA Studio
- **Version:** v2.0 (Synced with Hybrid Template Engine, Multi-Business Profiles, 1200 DPI 4K, & UI Grill-Me)
- **Status:** Active (Stage 3 UI/UX Direction Selection)
- **Owner:** Piyush Agarwal (Shree Narayan Jewellers, Kolkata)
- **Date:** 2026-12-29

## 2. Complete Screen & Modal Map (5 Core Surfaces)
1. **S-01: Home Screen — Visual Template Library:** Clean gallery grid of saved templates (thumbnail + name + "Set as Default" star), top-right Business Profile Card Switcher pill, Dark/Light mode toggle, and bottom-right Floating `+` FAB.
2. **S-02: Business Profile Card Switcher & Manager (Netflix / GPay Style):** Visual card grid/slide-down tray accessible from Home AND the top bar of any open Template. Tap any business card to live-swap Name, Address, Phone, Email, GST, and Logo on the active template; tap "+ Add Business" to create/edit a profile.
3. **S-03: Floating `+` Action Button (FAB) & AI Prompt / Import Sheet:** 2-option speed-dial menu:
   - *Import New Template:* File picker (`.html` / `.svg`) + Template Name + optional Default toggle.
   - *Copy AI Prompt for Designing:* 1-click copy + preview modal of the 2-step Nano Banana 3 → HTML Bridge Master Prompt.
4. **S-04: Active Template Studio Workspace:** Top slim navigation bar (Home button, Active Business Profile slide-down switcher, Dark/Light toggle, DPI Export selector), split desktop / stacked mobile layout with clean **Enter-to-next-field** editor + live high-res card canvas preview + QR Inspector + Epson Photo+ Print Checklist.
5. **S-05: Dual-Mode Photo Crop & 0°–360° Rotate Modal:** Triggered by clicking the jewellery photo frame or Upload button. Houses **4-Dot Fixed** (aspect-locked) & **6-Dot Master** (independent handles) toggle + smooth 0°–360° rotation slider and ±90° buttons.

## 3. Custom Business Rules & Math Registry `[USER CUSTOM RULE - DO NOT OVERWRITE]`
1. **Karat-to-Metal Auto-Split Rule (10000 Basis Points):**
   - $\text{Gold \%} = (K / 24) \times 100$
   - $\text{Remaining \%} = 100.00\% - \text{Gold \%}$
   - $\text{Silver \%} = 25\%$ of $\text{Remaining \%}$
   - $\text{Copper \%} = 65\%$ of $\text{Remaining \%}$
   - $\text{Other \%} = \text{Remaining \%} - (\text{Silver \%} + \text{Copper \%})$ (~10% exact residual = `100.00%`).
2. **Manual Override Rule:** Operator can manually edit Karat (always supports capital `K`, e.g. `18.13K`), all 4 metal names, and all 4 percentages.
3. **Exact SNJ Logo Integrity:** Never alter the SNJ sunburst/gear logo (`1000202754.jpg`); provide a 1-click ON/OFF toggle and auto-hide cleanly when a Business Profile has no logo.
4. **Single Weight Field:** Only one `Weight` field (no Gross/Net split).
5. **Lifetime Static Text QR:** Plain text only, zero URLs, 100% offline forever.
6. **Master AI Template Bridge Contract (`window.postMessage`):** Imported HTML templates listen for `type: 'SNJ_APPLY_BUSINESS_PROFILE'` (`{ name, address, phone, email, gst, logoDataUrl, showLogo }`) and update matching fields while safely ignoring unused fields.

## 4. Hardware, DPI & Cybersecurity Standards (Level 2)
- **Hardware Flow:** `1200 / 720 / 600 DPI` sRGB PNG with W3C `pHYs` chunk → **Epson Photo+ (v4.0.4.0)** → **Epson EcoTank L8050** 2-card PVC tray (`Scale: 100%`, `Quiet Mode: ON`, `Print Density: -15% to -20%`).
- **Offline Storage:** `IndexedDB` (stores uploaded HTML templates, business profile logos, and certificate sequence counter safely offline) + `localStorage` for theme/default preferences.
- **Template Isolation:** Imported HTML runs inside a sandboxed `<iframe>` (`sandbox="allow-scripts allow-downloads"`) so custom templates can run their own Canvas2D/QR logic identically to Chrome without ever accessing host `IndexedDB` or breaking host CSS.
