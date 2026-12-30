# 03B - Feature Logic Catalog (Dual-Layer Origin-to-End) — v2.1 (Synced with Rotation Black-Fill Rule)

Every core module of the **Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile PWA Studio** is documented in two layers: **Plain English + Worked Example** (for the founder) and **Technical Spec + EARS Acceptance Tests** (for Stage 4/5 AI builders).

## MOD-01 / F-01: Karat-to-Metal Auto-Split Engine (`10000` Basis Points)
### Part A — Plain-English Logic & Worked Example
- **Origin:** Operator types a Karat value (e.g., `18.13` or `18.13K`) into `Product Karat`.
- **Rule:** App converts `100.00%` into `10000` integer basis points (avoiding floating-point bugs):
  - `Gold %` = `round((Karat / 24) × 10000)` → for `18.13K`, `75.54%` (`7554` bp)
  - `Remaining` = `10000 - 7554 = 2446` bp (`24.46%`)
  - `Silver %` = `round(2446 × 0.25) = 612` bp (`6.12%`)
  - `Copper %` = `round(2446 × 0.65) = 1590` bp (`15.90%`)
  - `Other %` = `2446 - (612 + 1590) = 244` bp (`2.44%`)
  - **Check Sum:** `75.54 + 6.12 + 15.90 + 2.44 = 100.00%` exact.
- **Manual Override:** Operator can manually overwrite Karat (with capital `K`), any `%`, or any of the 4 metal names (`Gold`, `Copper`, `Silver`, `Other`).
- **Ripple Attachment Map:** Updates `S-04 Live Card Preview` → `S-04 Metal Breakdown Bars` → `MOD-05 Offline QR Text` → `MOD-07 1200 DPI PNG Export`.
### Part B — Technical EARS Tests
- **WHEN** the user enters `22` in Product Karat, **THE SYSTEM SHALL** display `22K` on the card ribbon and auto-fill `Gold 91.67%`, `Silver 2.08%`, `Copper 5.41%`, `Other 0.84%` totaling exactly `100.00%`.

## MOD-02 / F-02: Home Visual Template Library & Default Launch
### Part A — Plain-English Logic
- **Origin:** User opens the PWA on Windows or Android.
- **Rule:** If a template is pinned as **Default** (`★ Default`), the app opens straight into `S-04 Active Template Studio Workspace`. Clicking Home opens `S-01 Home Template Library` (thumbnail cards + names + 1-tap **"Set as Default" star**).
### Part B — Technical EARS Tests
- **WHEN** a user stars Template B as Default and reloads offline, **THE SYSTEM SHALL** launch directly into Template B within 500 ms from `IndexedDB`.

## MOD-03 / F-03: Multi-Business Profile Card Switcher & `postMessage` Bridge
### Part A — Plain-English Logic
- **Origin:** User taps the **Business Profile pill** on Home Screen OR inside the top bar of any open Template.
- **Rule:** A Netflix / Google Pay-style visual card tray slides down showing all saved Business Profiles (pre-loaded with **Shree Narayan Jewellers**). Tapping a card broadcasts `SNJ_APPLY_BUSINESS_PROFILE` (`{ name, address, phone, email, gst, logoDataUrl, showLogo }`) to the active template `<iframe>`. Matching fields & logo update live; unused fields (e.g., `gst` on XRF card) are silently ignored; missing logos hide cleanly into the card background.
### Part B — Technical EARS Tests
- **WHEN** the user switches to a profile with no logo, **THE SYSTEM SHALL** update matching text fields live, ignore unused fields, and hide the logo slot with zero broken-image icon.

## MOD-04 / F-04: Floating `+` FAB (Import HTML/SVG + Copy 2-Step AI Prompt)
### Part A — Plain-English Logic
- **Origin:** User taps the bottom-right Satin Gold Floating `+` circular button.
- **Rule:** Opens 2 actions: (1) **Import New Template** (`.html`/`.svg` + name → stored in `IndexedDB`, rendered in sandboxed `<iframe>`), and (2) **Copy AI Prompt for Designing** (copies the 2-step Nano Banana 3 visual preview → true-copy HTML + `postMessage` bridge prompt).
### Part B — Technical EARS Tests
- **WHEN** the user clicks "Copy AI Prompt for Designing", **THE SYSTEM SHALL** copy the full 2-step prompt to clipboard and display a confirmation toast.

## MOD-05 / F-05: 6-Digit Unique Cert. ID, Enter-to-Next-Field & Lifetime Offline QR
### Part A — Plain-English Logic
- **Origin:** Counter staff types certificate fields rapidly on laptop keyboard or Android phone.
- **Rule:** Pressing `Enter` advances focus to the next input field. `Cert. ID` uses a persisted non-repeating 6-digit LCG/Feistel sequence (`0%` collisions). Optional fields (`Name`, `Phone`, `Item`) collapse cleanly when empty. The pure-JS offline QR updates live on every keystroke using kid-friendly plain text (zero URLs) filling ~86% of its white rounded box with a 4-module quiet zone.
### Part B — Technical EARS Tests
- **WHEN** the user presses `Enter` inside `Weight`, **THE SYSTEM SHALL** move focus immediately to `Product Karat` without submitting or reloading.

## MOD-06 / F-06: Dual-Mode Photo Cropper (4-Dot / 6-Dot) & 0°–360° Rotate with Auto-Zoom + Black Exterior Fill `[USER CUSTOM RULE]`
### Part A — Plain-English Logic
- **Origin:** Operator clicks the jewellery photo frame on the card OR the Upload button.
- **Rule:** Opens `S-05 Crop Modal` with toggle between **4-Dot Fixed (WhatsApp style)** and **6-Dot Master (Free)**, plus `-90°`, smooth **0°–360°** slider, `+90°`, and `Reset`.
- **Tilted/Rotated Exterior Angle Rule:**
  1. By default in **4-Dot Fixed** mode, rotating automatically applies industry-standard **Auto-Zoom Cover** so the crop box stays 100% filled with photo (zero empty gaps).
  2. Whenever the operator zooms out or uses **6-Dot Master** free tilt so exterior corner angles extend beyond the photo edge, those cut exterior areas are cleanly filled with **solid matte black (`#000000`)** — zero transparent checkerboards or white gaps.
### Part B — Technical EARS Tests
- **WHEN** a photo is rotated by `20°` and zoomed out so exterior corners lie outside the source image bounds, **THE SYSTEM SHALL** fill every exposed exterior pixel with solid `#000000` black before compositing onto the card.

## MOD-07 / F-07: True 1200 DPI (4K) / 720 DPI / 600 DPI CR80 PNG Exporter (`pHYs`)
### Part A — Plain-English Logic
- **Origin:** Operator selects desired DPI preset and clicks **Export PNG**.
- **Rule:** Composites the spotless 2K master plate + vector text/borders/QR/logo/photo at exact CR80 (`85.60 × 53.98 mm`) target pixels, injects the 21-byte W3C `pHYs` chunk, and downloads an sRGB PNG ready for **Epson Photo+ → Epson L8050**:
  - `1200 DPI (4K Ultra)`: `4044 × 2550 px` (`pHYs = 47244 px/m`)
  - `1200 DPI + 2mm Bleed`: `4233 × 2739 px`
  - `720 DPI (Epson L8050 Native Best)`: `2426 × 1530 px` (`pHYs = 28346 px/m`)
  - `600 DPI (Standard)`: `2022 × 1275 px` (`pHYs = 23622 px/m`)
### Part B — Technical EARS Tests
- **WHEN** exporting at `1200 DPI (4K Ultra)`, **THE SYSTEM SHALL** produce a valid `4044 × 2550 px` sRGB PNG with `pHYs = 47244 px/m`.
