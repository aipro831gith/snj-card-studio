# 04E - Dynamic Cybersecurity Blueprint (Level 2 Standard — Offline PWA)

- **Threat Profile:** Local-first showroom tool handling customer names, phone numbers, business logos, and user-uploaded AI HTML/SVG templates.
- **Security Tier:** Level 2 Standard (Zero Cloud Exposure + Strict Untrusted-Template Sandboxing).

## 1. Core Security Controls
1. **100% Local-First Data Privacy (Zero Exfiltration):**
   - Zero analytics trackers, zero third-party telemetry, zero cloud image uploads. All customer PII (`Name`, `Phone`) and jewellery photos remain strictly in local browser memory / `IndexedDB`.
2. **Strict Sandboxed `<iframe>` Isolation for Imported HTML/SVG Templates (OWASP XSS Defense):**
   - Every user-uploaded `.html` or `.svg` template MUST render inside `<iframe sandbox="allow-scripts allow-downloads" referrerPolicy="no-referrer">`.
   - **CRITICAL:** NEVER include `allow-same-origin` on the template `<iframe>`! Omitting `allow-same-origin` forces an opaque `null` origin so even a malicious or buggy AI-generated script inside an uploaded template CANNOT read the host app's `IndexedDB`, `localStorage`, Business Profiles, or DOM.
3. **Strict `postMessage` Validation (Zod):**
   - Host `window.addEventListener('message', ...)` validates `event.source === activeIframe.contentWindow` and parses every incoming payload through a strict Zod schema (`SNJ_TEMPLATE_READY`, etc.) — silently rejecting unknown origins or malformed objects.
4. **File Upload Guardrails (Templates & Jewellery Photos):**
   - **Photos/Logos:** Allow only `image/jpeg`, `image/png`, `image/webp`; max `15 MB`; decode via `createImageBitmap` / `HTMLImageElement` to strip EXIF GPS metadata automatically before rendering onto Canvas.
   - **Templates:** Allow only `.html`, `.htm`, `.svg`; max `5 MB` per template; reject binary executables.
5. **Content Security Policy (CSP) & HTTPS PWA Delivery:**
   - Serve the PWA over HTTPS (GitHub Pages / Cloudflare Pages) with strict CSP headers (`default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'`).
6. **Zero Hardcoded Secrets:** No API keys or credentials exist in the client bundle.
