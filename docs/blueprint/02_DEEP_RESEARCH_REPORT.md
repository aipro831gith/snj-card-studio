# 02 - Multi-Angle Deep Research Report — v2.0 (Unified PWA & 1200 DPI Sync)

- **Project Working Name:** Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile PWA Studio
- **Depth Level:** Level 2: Medium (Standard)
- **Research Rounds Completed:** Macro + 2 Parallel Deep Tracks + v2.0 Unified PWA & 1200 DPI Architecture Sync
- **Updated Date:** 2026-12-30

## 1. Executive Comparison: User Rules vs Industry Findings (v2.0 Synced)

| Topic | User's Custom Rule (`01` v2.0) | Industry Finding (`02` v2.0) | Decision |
| :--- | :--- | :--- | :--- |
| **1200 / 720 / 600 DPI PNG for Epson Photo+** | Export razor-sharp 1200 DPI (4K), 720 DPI, & 600 DPI CR80 PNGs for Epson L8050 via Epson Photo+ | Browsers omit the PNG `pHYs` DPI chunk, so Windows/Epson Photo+ treats standard Canvas PNGs as 96 DPI (6.25×–12.5× oversized!). Must inject exact `pHYs`: **`47244 px/m` (`4044 × 2550 px`)** for 1200 DPI 4K, **`28346 px/m` (`2426 × 1530 px`)** for 720 DPI Epson native sweet spot, and **`23622 px/m` (`2022 × 1275 px`)** for 600 DPI. | **Adopt Finding** (protects user rule) |
| **Karat → 25/65/10 Auto-Split (`100.00%`)** | Enter Karat → auto-calc `Gold % = (K/24)×100`, `Remaining = 100 - Gold%`, `Silver = 25%`, `Copper = 65%`, `Other = ~10%` residual; full manual override | Standard JS floating-point fails (`91.60 + 4.10 + 4.20 + 0.10 === 99.99999999999999`). Must use **integer basis-points (`×100`, sum === `10000`)** parsed from strings so sum is always `100.00%` exact. | **Adopt Finding** (eliminates math bug) |
| **6-Digit Unique Cert. ID** | 6-digit ID, never repeats | Random 6-digit numbers collide after ~1,000 cards (birthday paradox). Use a persisted local counter in `IndexedDB` + **Format-Preserving Permutation (Feistel/LCG)** over `000000–999999` for 0% collisions across 1,000,000 cards. | **Adopt Finding** (guarantees zero repeats) |
| **QR Code Format & Size** | Lifetime offline plain text, readable by a 5–10 yr old | Static plain-text QR works forever at ₹0. On glossy PVC inkjet, fill ~86% of its white rounded box (`≥ 18–20 mm`), **Error Correction Level M**, pure black on pure white, **4-module white quiet zone**, and crisp nearest-neighbor Canvas rendering. | **Adopt Finding** (prevents scan failures) |
| **Hybrid AI HTML Template Import** | Upload AI-generated HTML/SVG templates that run identically to Chrome + auto-sync Business Profiles | Raw DOM injection breaks host CSS and exposes storage. Best architecture: **Sandboxed `<iframe>` Template Runtime** (`sandbox="allow-scripts allow-downloads"`) + **15-line `window.postMessage` Studio Bridge** (`SNJ_APPLY_BUSINESS_PROFILE`) generated via the app's 2-Step AI Prompt Copier (Nano Banana 3 preview first → approved true-copy HTML). | **Adopt Finding** (zero breakage + Chrome parity) |
| **Vastu Color & Dark Print** | Premium luxury + Vastu/Astrology aligned; 3-color UI harmony (Emerald + Warm Ivory + Espresso/Maroon + Gold) | Vastu favors **Ivory/Cream** card base + **Gold/Maroon/Emerald** accents and avoids heavy all-black backgrounds. Bonus: Epson L8050 glossy PVC smears on heavy dark ink — ivory/cream card body solves **both Vastu AND ink-pooling!** | **Win-Win Alignment** |

## 2. Competitor and Market Teardown

| Tool | Category | Pricing (INR / USD) | Offline? | QR Type | Photo Crop / Rotate UX | Key Weaknesses / Opportunity for Us |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SR Softwares** | Indian BIS/XRF Lab Suite (12 modules) | Quote-based (no public list price) | Yes (Desktop) | Not specified | Separate dual-camera capture tool; no card-canvas cropper | Split into 12 modules; built for BIS assaying centres, not fast luxury PVC card design ([SR Softwares](https://srsoftwares.in/products)) |
| **Hambire Solutions** | Indian Gold Testing Lab ERP | Quote-based (annual cloud or on-prem + AMC) | Hybrid | Online verification URL (needs internet) | Not documented | Needs internet for QR verification; heavy lab-ERP overhead ([Hambire Solutions](http://www.hambiresolutions.com/products/gold-testing-lab-software)) |
| **Maxsell (Aurum 5 / FP-2.0)** | Bundled XRF Machine Software | Bundled with XRF machine (up to ₹21L) | Yes (Windows PC) | None documented (PDF/POS) | Not a card design studio | Locked to hardware; prints plain tabular lab sheets, not luxury CR80 PVC cards ([Maxsell](https://maxsell.co.in/product/upgraded-mx-gt-aurum-5/)) |
| **cardPresso** | Dedicated PVC ID Card Designer | $48 (XXS) to $2,420 (XXL); QR needs XS ($220+) | Yes | Static QR (from XS $220+) | Auto FaceCrop (for human ID faces, not jewellery) | Expensive USD pricing; zero XRF math or 100% alloy check ([cardPresso](https://www.cardpresso.com/cardpresso-software/editions/)) |
| **Zebra CardStudio 2.0** | Enterprise PVC ID Software | $475–$1,695 USD (~₹11,500+ IndiaMART) | Yes | Standard barcode/QR | Basic ID portrait crop | High cost; corporate badge focus; zero jewellery/XRF logic ([ID Enhancements](https://www.id-enhancements.com/zebra-cardstudio-2-0-professional-edition-includes-sample-card-designs-project-template-10-000-digital-id-credits-email-delivery-of-license-key-download-required/)) |
| **Canva (Free / Pro)** | General Cloud Design Tool | ₹0 Free; ₹199/mo Pro Lite; ₹500/mo Pro (India Dec 2026) | **No** (Internet required) | Static or paid dynamic URL | Great crop/rotate UX | No offline mode, no auto 6-digit IDs, no 100% XRF validation, no `pHYs` 1200/600 DPI chunk ([Canva India Pricing](https://swapbiswas.com/blog/canva-pro-price-in-india/)) |

**Our Unfair Advantage:** ₹0 monthly fees, 100% offline-first 50% Android / 50% Windows PWA, Multi-Business Profile visual card switcher, Floating `+` FAB AI Template Importer, instant Karat → 25/65/10 auto-split math, dual 4-dot/6-dot jewellery cropper, true 1200 DPI (4K) / 720 DPI / 600 DPI `pHYs`-tagged PNG export, and lifetime offline plain-text QR codes.

## 3. Hidden UX, PWA & Speed Optimizations (v2.0)

1. **Default-Template Instant Launch:** Opening the PWA skips marketing screens and launches directly into the user's starred **Default Template** (under 500 ms from `IndexedDB` + Service Worker cache) for 30-second counter speed.
2. **Enter-to-Next-Field Keyboard Flow:** On Windows laptops, pressing `Enter` jumps smoothly through `Cert. ID → Date → Name → Phone → Weight → Item → Product Karat` without lifting hands off the keyboard.
3. **Instant Live Preview + Lossless 4K (1200 DPI) Export Pipeline:** Keep screen preview crisp at 60 fps while typing/dragging crop handles, and composite the 2K master plate + native vector overlays at `4044 × 2550 px (1200 DPI)` on export click.
4. **Netflix / Google Pay-Style Visual Business Switcher:** Visual logo cards in a slide-down top tray eliminate wrong-shop print mistakes compared to plain text dropdowns.
5. **1-Click Epson Photo+ Print Checklist:** Collapsible print reminder (`Tray: Disc/ID Card Tray | Media: PVC ID Card | Scale: 100% | Quiet Mode: ON | Density: -15% to -20% | Dry 24 hrs`).
6. **3-Color Luxury UI Restraint (CaratLane / Tanishq / Apple / Wise Benchmarks):** Combining Deep Royal Emerald taskbar (`#12352C`) + Apple Warm Ivory workspace (`#FAF8F4`) + Deep Espresso-Maroon headings (`#3D1E1B` / `#5C1A22`) + Satin Gold highlights (`#D4AF37`) prevents monochrome fatigue while keeping WCAG AA `>= 4.5:1` contrast ([CaratLane UX — Define](https://www.wedefine.co/projects/caratlane/), [Tanishq App — Robosoft](https://www.robosoftin.com/work/tanishq)).

## 4. Cost and Offline Storage Architecture
- **₹0 Server & ₹0 Recurring Cost:** 100% client-side Installable PWA (hosted free on GitHub Pages / Cloudflare Pages / Vercel, runs completely offline via Service Worker after first visit).
- **IndexedDB Local Persistence:** Safely stores uploaded HTML templates (up to tens of MBs), Business Profile logos, and the non-repeating 6-digit Certificate ID counter without hitting `localStorage`'s 5 MB cap.
- **Zero Heavy WASM Bloat:** Pure Canvas2D + lightweight cropper/QR logic — no 15 MB OpenCV.js downloads.

## 5. Module-by-Module Deep Findings

### Module A: Epson L8050 + Epson Photo+ 1200 / 720 / 600 DPI Print Specs
- **Hardware:** Epson EcoTank L8050 (`C11CK37504`), 6-color dye inkjet (Bk, C, M, Y, LC, LM), dedicated 2-slot PVC ID Card Tray; Windows Driver `3.80.05`, Epson Photo+ `4.0.4.0` ([Epson India](https://www.epson.co.in/For-Work/Printers/Photo-Printers/Epson-EcoTank-L8050-Ink-Tank-Photo-Printer/p/C11CK37504), [Epson Download Center](https://download-center.epson.com/softwares/?device_id=L8050+Series&region=GB&os=WIN10&language=en)).
- **Exact CR80 (`85.60 × 53.98 mm`) Pixel Dimensions & W3C `pHYs` Chunks ([W3C PNG-3](https://www.w3.org/TR/png-3/), [ISO/IEC 7810](https://en.wikipedia.org/wiki/ISO/IEC_7810)):**
  - **1200 DPI (4K Ultra Trim):** `4044 × 2550 px` (`pHYs = 47244 px/m`)
  - **1200 DPI + 2mm Bleed:** `4233 × 2739 px` (`pHYs = 47244 px/m`)
  - **720 DPI (Epson L8050 Native Photo Sweet Spot):** `2426 × 1530 px` (`pHYs = 28346 px/m`)
  - **600 DPI (Standard Trim):** `2022 × 1275 px` (`pHYs = 23622 px/m`)
  - **Color Space:** 8-bit sRGB PNG (never CMYK).
- **Practitioner Print Traps:** Set `Scale: 100%`, `Quiet Mode = ON`, `Print Density = -15% to -20%` for dark maroon headers, dry flat **24 hours** ([RoC Research](https://research.reignofcomputer.com/2023/08/29/down-the-rabbit-hole-low-cost-pvc-id-card-printing/), [PrintSmarter](https://printsmarter.in/epson-l8050)).

### Module B: Vastu Shastra & Vedic Astrology Alignment
- **Auspicious Planetary Colors:** Jupiter (Warm Gold), Sun (Gold & Deep Maroon — matches SNJ sunburst logo), Mercury (Royal Emerald Green), Venus/Moon (Warm Ivory/Pearl White). Avoid heavy all-black backgrounds.
- **Horizontal Card Zones:** Top-Left (NW) SNJ Logo, Top-Center (N) Shop Name, Center-Left bold `PRODUCT KARAT : 18.13K` highlight balanced with framed Jewellery Photo, Bottom-Left crisp black-on-white QR Code, Bottom-Right Metal Breakdown.

### Module C: Karat-to-Metal Auto-Split Math, Unique IDs & Offline QR
- **Locked Auto-Split Math (`10000` Basis Points = `100.00%` Exact):**
  - `Gold % = (Karat / 24) × 100`
  - `Remaining % = 100.00% - Gold %`
  - `Silver % = 25% of Remaining %`
  - `Copper % = 65% of Remaining %`
  - `Other % = Remaining % - (Silver % + Copper %)` (~10% residual).
- **Offline 6-Digit Non-Repeating ID:** Persisted monotonic counter + Format-Preserving Permutation (LCG/Feistel mod 1,000,000) → `0%` collisions.
- **Offline Plain-Text QR:** Pure-JS Byte-Mode ECC Level M, 4-module white quiet zone, `imageSmoothingEnabled = false` ([DENSO WAVE](https://www.qrcode.com/en/about/version.html)).

### Module D: Dual-Mode Cropper (4-Dot + 6-Dot) & 0°–360° Rotation
- **4-Dot Fixed (WhatsApp style):** Aspect-ratio locked corner scaling.
- **6-Dot Master:** 6 independent control handles for custom framing/straightening.
- **0°–360° Rotation:** Smooth slider + ±90° quick buttons applied losslessly before final 4K composite.

### Module E: Hybrid Sandboxed `<iframe>` Template Runtime & `postMessage` Bridge
- Every built-in or uploaded `.html` / `.svg` template renders inside `<iframe sandbox="allow-scripts allow-downloads">` so custom Canvas2D/QR templates work 100% identically to Chrome without breaking host CSS or accessing host `IndexedDB`.
- Host PWA broadcasts `window.postMessage({ type: 'SNJ_APPLY_BUSINESS_PROFILE', payload: { name, address, phone, email, gst, logoDataUrl, showLogo } })` whenever the user switches Business Profiles; templates update matching fields, safely ignore unused fields, and hide the logo cleanly when empty.

## 6. Dynamic Cybersecurity Blueprint (Level 2 Standard)
- **100% Offline Local Privacy:** Customer names, phones, business profiles, and jewellery photos never leave the user's device.
- **Strict Template Isolation:** Sandboxed `<iframe>` omits `allow-same-origin`, preventing imported HTML files from reading host `IndexedDB`, cookies, or `localStorage` ([OWASP XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)).
- **Local Backup Safety:** Optional JSON export/import of Business Profiles, Templates, and Certificate ID counter in Phase 2.

## 7. Hardware Slots & Future Opportunities
- **Active Flow (MVP):** `1200 / 720 / 600 DPI` `pHYs`-tagged PNG → **Epson Photo+ (v4.0.4.0)** → **Epson L8050** 2-card PVC tray.
- **Reserved Slots (Phase 2):** 2-Card Tray Sheet Exporter (`0.1 mm` X/Y nudge), USB XRF Spectrometer CSV/Serial Bridge, USB Digital Weighing Scale (Web Serial API).

## 8. Verified Sources
- [Epson India — EcoTank L8050 Specifications](https://www.epson.co.in/For-Work/Printers/Photo-Printers/Epson-EcoTank-L8050-Ink-Tank-Photo-Printer/p/C11CK37504)
- [Epson Download Center — L8050 Driver & Epson Photo+ v4.0.4.0](https://download-center.epson.com/softwares/?device_id=L8050+Series&region=GB&os=WIN10&language=en)
- [PrintSmarter — Epson L8050 PVC Card Setup & Troubleshooting](https://printsmarter.in/epson-l8050)
- [RoC Research — Low-Cost Inkjet PVC ID Card Printing Pitfalls](https://research.reignofcomputer.com/2023/08/29/down-the-rabbit-hole-low-cost-pvc-id-card-printing/)
- [W3C PNG Specification (Third Edition) — pHYs Chunk](https://www.w3.org/TR/png-3/)
- [ISO/IEC 7810 ID-1 (CR80) Dimensions](https://en.wikipedia.org/wiki/ISO/IEC_7810)
- [Cropper.js v2 Official Repository](https://github.com/fengyuanchen/cropperjs/blob/main/CHANGELOG.md)
- [Homography.js — Projective & Piecewise-Affine Image Warping](https://github.com/Eric-Canas/Homography.js/)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [DENSO WAVE — QR Code Version Capacity & Module Size](https://www.qrcode.com/en/about/version.html)
- [SR Softwares — Hallmarking & Jewellery Certificate Suite](https://srsoftwares.in/products)
- [Hambire Solutions — Gold Testing Lab Software](http://www.hambiresolutions.com/products/gold-testing-lab-software)
- [cardPresso Editions & Features](https://www.cardpresso.com/cardpresso-software/editions/)
- [Define — Eight Years of CaratLane UX & UI](https://www.wedefine.co/projects/caratlane/)
- [Robosoft — Enhancing Tanishq's Digital Experience](https://www.robosoftin.com/work/tanishq)
- [BIS Brief on Gold Hallmarking Scheme (IS 1417:2016)](https://www.bis.gov.in/wp-content/uploads/2020/12/brief-on-Hallmarking.pdf)
