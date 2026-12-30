# SNJ Card Studio — Agent Operating Manual (`GEMINI.md` / `AGENTS.md` / `CLAUDE.md`)

## 1. Project Identity & Depth
- **App:** Shree Narayan Jewellers — Multi-Template PVC Card & Business Profile Offline PWA Studio
- **Depth Level:** Level 2 (Medium — Standard) | **Platforms:** 50% Windows Laptop + 50% Android Mobile
- **Stack:** Vite 6 + React 19 + TypeScript (Strict) + Tailwind CSS v4 + Shadcn UI (ONLY) + Lucide Icons + Dexie.js (`IndexedDB`) + `vite-plugin-pwa` (Workbox) + Zod.

## 2. Dictionary Loading Rule (Token Guard — MANDATORY)
- **ALWAYS read `PROJECT_INDEX.md` and `PROGRESS.md` first.**
- Load ONLY the 1–2 blueprint files inside `./docs/blueprint/` needed for the active Phase. Never bulk-load all docs.
- Update `PROGRESS.md` and `ERROR_LOG_DIARY.md` at the end of every Phase.

## 3. Non-Negotiable Custom Business Rules (`[USER CUSTOM RULE - DO NOT OVERWRITE]`)
1. **Exact SNJ Logo:** Never alter `assets/snj_logo_24k.png` geometry. Provide 1-click Logo ON/OFF toggle; auto-hide logo cleanly into background when a Business Profile has no logo.
2. **XRF Card Exact 6 Rows:** `Cert. ID` (6-digit unique non-repeating via atomic Feistel counter), `Date`, `Name` (opt), `Phone` (opt), `Weight` (single field ONLY — no Gross/Net split), `Item` (opt).
3. **Karat-to-Metal Auto-Split (`10000` Integer Basis Points):** `Gold% = (K/24)×100`; `Remaining = 100 - Gold%`; `Silver = 25% of Remaining`; `Copper = 65% of Remaining`; `Other = Remaining residual (~10%)`. Always show capital `K` (e.g., `18.13K`). Allow manual override of Karat, `%`, and all 4 metal names.
4. **Photo Crop & Rotation Exterior Fill:** Support `4-Dot Fixed (WhatsApp)` + `6-Dot Master (Free)` + `0°–360°` rotate. Default to industry-standard Auto-Zoom Cover; whenever rotated exterior corners fall outside photo bounds, fill cleanly with solid matte black (`#000000`).
5. **Lifetime Offline Plain-Text QR:** Pure kid-friendly plain text only (zero URLs), pure-JS nearest-neighbor render, 4-module white quiet zone.
6. **Print Export (`pHYs`-Tagged sRGB PNG):** `1200 DPI` (`4044×2550`, `47244 px/m`), `1200+2mm Bleed` (`4233×2739`), `720 DPI` (`2426×1530`, `28346 px/m`), `600 DPI` (`2022×1275`, `23622 px/m`).
7. **Hybrid Template Sandbox:** Imported `.html`/`.svg` runs in `<iframe sandbox="allow-scripts allow-downloads">` (NEVER `allow-same-origin`) + `window.postMessage` (`SNJ_APPLY_BUSINESS_PROFILE`).

## 4. Visual & UI Contract (`DESIGN.md` Is Law)
- **Light Mode:** `#12352C` Emerald topbar, `#FAF8F4` Ivory canvas, `#FFFFFF` cards, `#3D1E1B` text, `#5C1A22` CTA, `#D4AF37` gold FAB/badges.
- **Dark Mode (Option 1 + Option 2 Combo):** `#2D1318` Velvet Maroon topbar, `#1C1714` Deep Espresso dotted canvas, `#27201C` Stone-Brown cards, `#FAF5EC` text, `#D8B26E` Champagne Gold CTA & bars.
- **Hard Bans:** Zero neon purple, zero extra unrequested tabs (`Analytics`, `Notifications`, rulers), zero emojis as icons. Build ONLY the 5 screens (`S-01`..`S-05`).

## 5. Who Owns What & Verification Commands
- `src/shared/contracts.ts`: Single source of truth for all types, Zod schemas, and `postMessage` events.
- `src/styles/tokens.css`: Verbatim `:root` Light & Dark tokens from `DESIGN.md`.
- **Mandatory Gate After Every Phase:** `npm run typecheck && npm run test && npm run build`
