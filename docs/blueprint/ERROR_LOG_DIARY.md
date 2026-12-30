# ERROR_LOG_DIARY.md - Known Pitfalls & Resolved Defects

Log every non-trivial build, math, print, or browser bug here (`Date | Error | Root Cause | Permanent Fix`) so future coding agents never repeat solved mistakes.

| Date | Error / Symptom | Root Cause | Permanent Fix |
| :--- | :--- | :--- | :--- |
| 2026-12-29 | Exported Canvas PNG opens 6.25× oversized in Windows / Epson Photo+ | Browser `canvas.toBlob()` omits the PNG `pHYs` DPI chunk (defaults to 96 DPI). | Inject 21-byte W3C `pHYs` chunk after `IHDR` (`47244 px/m` for 1200 DPI, `28346` for 720 DPI, `23622` for 600 DPI). |
| 2026-12-29 | Metal breakdown sum shows `99.99999999999999%` | IEEE-754 JavaScript floating-point arithmetic. | Use integer basis points (`10000 = 100.00%`) in `karatSplit.ts`. |
| 2026-12-29 | Upscaled card artwork looked blurry with patch marks | Erasing text from low-res `968 × 626` source image. | Always use the spotless 2K (`2496 × 1664`) blank master plate (`snj_blank_plate_2k.jpg`) + native vector Canvas2D text/QR overlays. |
| 2026-12-30 | Rotated photo leaves ugly transparent/white corner gaps | Rotating an image inside a rectangular crop box exposes empty exterior angles. | Default to industry-standard Auto-Zoom Cover in 4-Dot mode, AND pre-fill crop canvas with solid matte black (`#000000`) for any exposed exterior angle in 6-Dot / zoomed-out mode. |
