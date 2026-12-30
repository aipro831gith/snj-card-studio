# 04F - Deep Test Plan & Quality Gates (3-Tier Verification)

## Tier 1: Cheap Automated Unit & Build Checks (Run After Every Phase)
Run `npm run typecheck && npm run test && npm run build`:
1. **Karat-to-Metal `10000` Basis-Points Math (`karatSplit.test.ts`):**
   - `18.13K` → `Gold 75.54%`, `Silver 6.12%`, `Copper 15.90%`, `Other 2.44%` (Sum = `100.00%` exact).
   - `22K` → `Gold 91.67%`, `Silver 2.08%`, `Copper 5.41%`, `Other 0.84%` (Sum = `100.00%` exact).
   - `24K` → `Gold 100.00%`, `0.00%`, `0.00%`, `0.00%`.
   - Edge cases: `0`, `-5`, `28`, `NaN` → safely clamped without crashing or producing `NaN`.
2. **6-Digit Non-Repeating ID Engine (`certId.test.ts`):**
   - Generate `10,000` sequential IDs → assert `Set.size === 10000` (`0%` collisions) and every ID matches `/^\d{6}$/`.
3. **W3C `pHYs` PNG DPI Chunk Verification (`pngPhys.test.ts`):**
   - Verify `1200 DPI` PNG has exact dimensions `4044 × 2550 px` and binary `pHYs` chunk = `47244 px/m` (`0x0000B88C`) with valid CRC-32.
   - Verify `720 DPI` (`2426 × 1530 px`, `28346 px/m`) and `600 DPI` (`2022 × 1275 px`, `23622 px/m`).
4. **Photo Rotation Auto-Zoom & Solid Black Exterior Fill (`cropEngine.test.ts`):**
   - Rotate a test image by `17°` in **4-Dot Fixed (Auto-Zoom Cover)** → verify zero transparent or empty corner pixels.
   - Rotate a test image by `25°` in **6-Dot Master / Zoomed-Out** mode → verify exposed exterior corner pixels equal exact solid matte black (`rgba(0, 0, 0, 255)`), zero transparent alpha `0` pixels.

## Tier 2: Per-Phase Smoke Checks
- Confirm zero console errors, zero TypeScript warnings, Light ↔ Dark mode CSS token switch instant (`#12352C`/`#FAF8F4` ↔ `#2D1318`/`#1C1714`), and `Enter`-to-next-field keyboard navigation across all certificate inputs.

## Tier 3: Ultra-Deep Stage 6 Browser & Security Matrix (`/sf-6-qa-security`)
- **5 Viewport Widths Verified:** `375px` (Android compact), `412px` (Android standard), `768px` (tablet), `1024px` (laptop), `1440px` (desktop) — zero horizontal overflow, `>= 44×44px` tap targets.
- **Offline Airplane-Mode Test:** Load PWA once, enable Offline/Airplane Mode in browser DevTools, reload page → verify Default Template launches, Business Profile switches, Photo crops/rotates, QR updates, and 1200 DPI PNG downloads cleanly.
- **Negative Security Tests (Mandatory):**
  1. **Sandbox Escape Test:** Upload a malicious test `.html` template attempting `window.parent.indexedDB.databases()` and `window.parent.localStorage` → MUST fail with `SecurityError` inside the opaque-origin sandbox `<iframe>`.
  2. **Null-Logo Switch Test:** Switch to a Business Profile with `logoDataUrl = null` → MUST hide logo cleanly into background with zero broken-image icon.
  3. **Double-Click Idempotency Test:** Rapidly double-click "New Cert ID" and "Export 1200 DPI" → verify no duplicate IDs or frozen UI.
