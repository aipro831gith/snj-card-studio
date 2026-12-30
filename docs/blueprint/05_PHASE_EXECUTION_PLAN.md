# 05 - Phase Execution Plan (Anti-Swarm Token-Safe Roadmap)

**Rule for Stage 5 (`/sf-5-builder`):** Run **1 fresh chat per Phase**. Read ONLY `PROJECT_INDEX.md`, `PROGRESS.md`, and the 1–2 files needed for the active Phase. Update `PROGRESS.md` and run `npm run typecheck && npm run test && npm run build` before finishing each Phase.

## Phase 0: GitHub Backup, Repo Scaffold & Contracts Lock
- **Goal:** Initialize Vite 6 + React 19 + TypeScript (Strict) + Tailwind CSS v4 + Shadcn UI + `vite-plugin-pwa`, push initial commit to GitHub, copy verified SNJ assets (`snj_logo_24k.png`, `snj_blank_plate_2k.jpg`, `default_jhumka_clean.jpg`), and generate `src/shared/contracts.ts` from `04D_API_REGISTRY.md`.
- **Verification Gate:** `npm run typecheck && npm run build` passes with 0 errors; GitHub remote synced.

## Phase 1: Design System Tokens, Light/Dark Theme & IndexedDB Vault
- **Goal:** Implement exact `:root` CSS variables from `DESIGN.md` (Light: 3-Color Emerald/Ivory/Espresso-Maroon; Dark: Option 1 Velvet Maroon + Option 2 Warm Espresso Combo), self-hosted WOFF2 fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`), `Dexie.js` schema (`04C_DB_SCHEMA_ERD.md`), atomic 6-digit Feistel ID engine (`certId.ts`), and seed default **Shree Narayan Jewellers** profile + Default XRF Template.
- **Verification Gate:** Unit tests pass for `certId.test.ts` (`10,000` IDs = `0%` collisions) + Light/Dark toggle verified instant.

## Phase 2: Home Template Library (S-01), Business Switcher (S-02) & Floating `+` FAB (S-03)
- **Goal:** Build `S-01` Visual Template Library with `★ Default` auto-launch star, `S-02` Netflix/GPay slide-down visual Business Profile Switcher & Manager (accessible on Home + inside any open template), `S-03` Satin Gold `+` FAB (`Import New Template` + `Copy AI Prompt for Designing` with 2-step Nano Banana 3 → HTML Bridge prompt), and `template-runtime/` sandboxed `<iframe>` (`sandbox="allow-scripts allow-downloads"`, zero `allow-same-origin`) + `window.postMessage` bridge.
- **Verification Gate:** Switching Business Profiles updates live template; null-logo hides cleanly; uploaded test `.html` renders Chrome-identically without accessing host `IndexedDB`.

## Phase 3: Built-in XRF Card Studio (S-04), Dual Photo Cropper (S-05) & 1200 DPI Exporter
- **Goal:** Build `S-04` Active XRF Workspace (`Enter`-to-next-field keyboard flow, Karat → `Gold / 25% Silver / 65% Copper / 10% Other` `10000` basis-points engine with manual overrides & Capital `K`, 1-click SNJ Logo ON/OFF, live offline plain-text QR), `S-05` Dual 4-Dot Fixed / 6-Dot Master Photo Cropper + `0°–360°` Rotation with **Auto-Zoom Cover + Solid Black (`#000000`) Exterior Fill**, and `pngPhys.ts` (`1200 DPI 4K`, `1200+Bleed`, `720 Native`, `600 DPI`).
- **Verification Gate:** All Tier 1 unit tests (`karatSplit.test.ts`, `pngPhys.test.ts`, `cropEngine.test.ts`) pass 100%; exported 1200 DPI PNG verified `4044 × 2550 px` with `pHYs = 47244 px/m`.

## Phase 4: Responsive Android/Windows PWA Polish & Stage 6 QA Handoff
- **Goal:** Configure Workbox offline precaching for zero-internet launch, verify `375px / 412px / 768px / 1024px / 1440px` layouts, `>= 44×44px` tap targets, and Epson Photo+ Print Checklist drawer.
- **Verification Gate:** Full offline Airplane-Mode smoke test passes → ready for fresh-context `/sf-6-qa-security`.
