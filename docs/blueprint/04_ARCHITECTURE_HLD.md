# 04 - System Architecture & Tech Stack (HLD) — Level 2 Offline-First PWA

- **Project:** Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile PWA Studio
- **Depth Level:** Level 2 (Medium — Standard)
- **Target Platforms:** 50% Windows Laptop (Chrome/Edge PWA) + 50% Android Phone (Chrome PWA)
- **Hosting & Operating Cost:** ₹0/month (100% static client-side PWA via GitHub Pages / Cloudflare Pages; runs 100% offline via Service Worker after first visit)
- **Date:** 2026-12-30

## 1. Optimal Lightweight Tech Stack (Zero Bloat, Zero Server Cost)

| Layer | Locked Choice | Why It Wins for Level 2 Offline PWA |
| :--- | :--- | :--- |
| **Build & Bundler** | **Vite 6 + TypeScript (Strict)** | Sub-second HMR, tiny tree-shaken bundle (`< 250 KB` gzipped core), strict compile-time contract safety. |
| **UI Framework** | **React 19** | Clean component isolation for 5 screens, effortless state syncing with IndexedDB and `iframe` bridge. |
| **Styling & UI Kit** | **Tailwind CSS v4 + Shadcn UI** *(Single Locked Kit)* | Directly consumes `DESIGN.md` CSS `:root` Light (3-Color Harmony) & Dark (Option 1+2 Combo) tokens; zero runtime CSS-in-JS overhead. |
| **Icons & Fonts** | **Lucide React (`1.5px`)** + Self-Hosted WOFF2 (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`) | Zero internet dependency for luxury fonts during 1200 DPI Canvas export; zero emojis as UI icons. |
| **Offline Database** | **IndexedDB via Dexie.js** | Stores large uploaded `.html`/`.svg` templates, high-res business logos, and non-repeating 6-digit ID counters safely offline (hundreds of MB capacity vs `localStorage`'s 5 MB limit). |
| **PWA & Offline Cache** | **vite-plugin-pwa (Workbox)** | Installs cleanly on Windows Desktop and Android Home Screen; caches all assets, fonts, and the 2K XRF master plate for 100% offline launch in `< 500 ms`. |
| **Validation** | **Zod** | Validates all `window.postMessage` bridge payloads, Karat inputs, and imported template metadata. |
| **QR & PNG Export** | **Pure-JS Byte-Mode QR (`qrcode`) + Custom Canvas2D + W3C `pHYs` Injector** | Razor-sharp nearest-neighbor QR and exact `1200 / 720 / 600 DPI` sRGB PNGs without stale `html2canvas` blur. |

## 2. Plug-and-Play Modular Boundaries (DRY Architecture)

```text
src/
├── shared/
│   ├── contracts.ts          # SINGLE SOURCE OF TRUTH: Types, Zod schemas, postMessage events
│   ├── math/karatSplit.ts    # Pure 10000 basis-points Karat -> Gold/25%Ag/65%Cu/10%Other engine
│   ├── math/certId.ts        # Format-preserving 6-digit LCG/Feistel non-repeating ID generator
│   └── export/pngPhys.ts     # Shared W3C 21-byte pHYs DPI chunk injector (47244 / 28346 / 23622 px/m)
├── db/
│   ├── dexieDb.ts            # Offline IndexedDB schema & atomic transactions
│   └── seedDefaults.ts       # Pre-loads 'Shree Narayan Jewellers' profile + Default XRF Card
├── modules/
│   ├── template-library/     # S-01 Home Visual Template Library + Default Star
│   ├── business-profiles/    # S-02 Netflix/GPay Visual Slide-Down Switcher & Profile Manager
│   ├── fab-importer/         # S-03 Floating '+' FAB (Upload HTML/SVG + Copy 2-Step AI Prompt)
│   ├── template-runtime/     # Sandboxed <iframe> host + 15-line postMessage Bridge controller
│   ├── xrf-studio/           # S-04 Built-in SNJ XRF Card Studio (Enter-to-next-field, Live QR)
│   └── photo-cropper/        # S-05 Dual 4-Dot Fixed / 6-Dot Master + 0-360° Rotate Engine
└── styles/
    └── tokens.css            # Exact verbatim CSS :root Light + Dark tokens from DESIGN.md
```

## 3. Core Architectural Decisions

### A. Hybrid Option A + Option B Template Runtime (`<iframe>` + `postMessage`)
- **Built-in Default XRF Template:** Runs natively in `xrf-studio/` using the spotless 2K master plate + Canvas2D vector text/QR/logo renderer for instant 60 fps live preview and 1200 DPI (4K) export.
- **Imported AI HTML/SVG Templates:** Stored in `IndexedDB` and rendered inside `<iframe sandbox="allow-scripts allow-downloads" srcDoc={templateHtml}>` (strictly omitting `allow-same-origin`). This gives 100% Chrome-identical rendering and zero CSS leakage.
- **Live Business Profile Sync:** Whenever the user picks a Business Profile in `S-02`, `template-runtime` sends `postMessage({ type: 'SNJ_APPLY_BUSINESS_PROFILE', payload })` to the active template. Matching fields & logo update instantly; unused fields (e.g., `gst` on XRF cards) are silently ignored; missing logos hide cleanly into the card background.

### B. Photo Rotation & Exterior Angle Fill Rule `[USER CUSTOM RULE - DO NOT OVERWRITE]`
When the operator tilts/rotates a jewellery photo (`0°–360°`) in `S-05`:
1. **Default Industry-Standard Auto-Zoom (Inscribe-Cover):** In **4-Dot Fixed** mode, rotating automatically computes the minimum bounding scale factor $s(\theta) = |\cos\theta| + |\sin\theta| \cdot \max\left(\frac{w}{h}, \frac{h}{w}\right)$ (or exact aspect-locked cover math) so the crop box stays 100% filled with jewellery photo and zero empty corners show.
2. **Solid Matte Black (`#000000`) Exterior Fill Fallback:** Whenever the operator zooms out, tilts freely in **6-Dot Master** mode, or any exterior angle falls outside the source photo boundary, the Canvas2D pre-fills the crop destination with **solid matte black (`#000000`)** before drawing the rotated image — cleanly blacking out cut exterior corners with zero transparent checkerboards or white gaps.

### C. Hardware Integration & Future AI-Native Slots
- **Active Hardware Flow (MVP):** `1200 DPI (4044×2550)` / `720 DPI (2426×1530)` / `600 DPI (2022×1275)` sRGB PNG (`pHYs`-tagged) → **Epson Photo+ (v4.0.4.0)** → **Epson EcoTank L8050** 2-card PVC tray (`Scale: 100%`, `Quiet Mode: ON`, `Density: -15% to -20%`).
- **Reserved Hardware Slots (Phase 2):**
  1. `src/modules/tray-sheet/` — 2-Card Epson L8050 PVC Tray Sheet composer with `0.1 mm` X/Y calibration.
  2. `src/modules/hardware-bridge/` — Web Serial API adapters for USB XRF Spectrometer CSV/serial input & Digital Weighing Scale auto-weight fill.
- **WebMCP / Agent-Ready Hook:** Expose clean read-only `window.__SNJ_STUDIO_API__` metadata helpers for future local automation without weakening sandbox isolation.
