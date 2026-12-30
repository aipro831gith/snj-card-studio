# 04D - API & Shared Contract Registry (`shared/contracts.ts` Source of Truth)

In our offline-first PWA, all communication between UI Screens, Local Repositories (`IndexedDB`), the Karat Math Engine, and Sandboxed `<iframe>` Templates MUST use these **exact canonical names and payload keys**. Stage 5 (`sf-db-contract-builder`) generates `src/shared/contracts.ts` directly from this registry.

## 1. Sandboxed `<iframe>` Studio Bridge Protocol (`window.postMessage`)

| Message Type | Direction | Exact JSON Payload Keys | Behavior / Contract Rule | Status |
| :--- | :--- | :--- | :--- | :--- |
| `SNJ_TEMPLATE_READY` | `iframe -> Host` | `{ templateVersion: string, supportedFields: string[] }` | Fired on `DOMContentLoaded` inside imported HTML; triggers Host to push active Business Profile immediately. | `NOT_STARTED` |
| `SNJ_APPLY_BUSINESS_PROFILE` | `Host -> iframe` | `{ profileId: string, name: string, address: string, phone: string, email?: string, gst?: string, logoDataUrl: string \| null, showLogo: boolean }` | Template updates all matching fields; silently ignores unused fields (e.g. `gst`); cleanly hides logo slot when `showLogo === false` or `logoDataUrl === null`. | `NOT_STARTED` |
| `SNJ_SET_THEME` | `Host -> iframe` | `{ theme: 'light' \| 'dark' }` | Optional sync so imported templates can adapt outer stage chrome if desired. | `NOT_STARTED` |
| `SNJ_EXPORT_REQUEST` | `Host -> iframe` | `{ dpi: 600 \| 720 \| 1200, bleedMm: 0 \| 2 }` | Triggers template export at requested DPI with W3C `pHYs` chunk. | `NOT_STARTED` |

## 2. Internal Service & Repository Contracts (Zero Naming Drift)

| Service Method | Input Keys | Return Type / Guarantee | Status |
| :--- | :--- | :--- | :--- |
| `calculateKaratSplit(karat: number)` | `{ karat: number }` (`0 < karat <= 24`) | `{ karatDisplay: string, goldPct: string, silverPct: string, copperPct: string, otherPct: string, totalBasisPoints: 10000 }` | `NOT_STARTED` |
| `issueNextCertId()` | *(none — atomic IndexedDB txn)* | `Promise<{ certId: string, sequence: number }>` (6-digit zero-padded, 0% collision) | `NOT_STARTED` |
| `profilesRepo.list()` / `upsert()` / `setActive()` | `BusinessProfile` | `Promise<BusinessProfile[]>` | `NOT_STARTED` |
| `templatesRepo.list()` / `importHtml()` / `setDefault()` | `{ name: string, htmlSource: string, kind: 'IMPORTED_HTML' \| 'IMPORTED_SVG' }` | `Promise<TemplateRecord>` (atomic single-default guarantee) | `NOT_STARTED` |
| `cropEngine.renderCroppedPhoto()` | `{ sourceImage, cropMode: '4-dot' \| '6-dot', rotationDeg: number, autoZoomCover: boolean, exteriorFillHex: '#000000', handles }` | `Promise<HTMLCanvasElement>` (auto-zoom cover default + `#000000` solid black fill on any exposed exterior angle) | `NOT_STARTED` |
| `pngExporter.exportCardPng()` | `{ canvas, dpi: 600 \| 720 \| 1200, bleedMm: 0 \| 2, filename: string }` | `Promise<Blob>` (8-bit sRGB PNG with verified W3C `pHYs` chunk) | `NOT_STARTED` |

## 3. Master AI Prompt Template Specification (Copied by Floating `+` FAB)
The string stored in `src/modules/fab-importer/masterAiPrompt.ts` MUST enforce:
1. **Step 1 (Visual First):** Instruct the AI to generate a **Nano Banana 3** visual preview image first and wait for user approval.
2. **Step 2 (True-Copy HTML):** Only after approval, output a standalone HTML/Canvas card supporting `600 / 720 / 1200 DPI` PNG export (`pHYs`-tagged) and embedding the exact 15-line `window.addEventListener('message', ...)` handler listening for `SNJ_APPLY_BUSINESS_PROFILE`.
