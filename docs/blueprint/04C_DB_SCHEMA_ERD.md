# 04C - Database Schema & Local Offline Storage ERD (IndexedDB / Dexie.js)

Because SNJ Card Studio is a **100% offline-first Level 2 PWA** (zero server cost, zero customer data leaving the showroom device), all persistent data lives in **IndexedDB** managed cleanly via **Dexie.js** with atomic transactions and JSON Backup/Restore support.

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    BUSINESS_PROFILES ||--o{ TEMPLATES : "optional defaultTemplateId"
    TEMPLATES ||--o{ CERTIFICATE_SEQUENCES : "tracks unique 6-digit IDs"
    BUSINESS_PROFILES {
        string id PK "UUID v4"
        string name "e.g. Shree Narayan Jewellers"
        string address "10A, Prince Dilwar Jha Lane..."
        string phone "8335098314"
        string email "optional"
        string gst "optional (ignored by XRF card)"
        string logoDataUrl "nullable Base64 PNG/WebP"
        boolean showLogoByDefault "default true"
        string defaultTemplateId FK "nullable"
        boolean isDefaultProfile "indexed"
        number updatedAt "epoch ms"
    }
    TEMPLATES {
        string id PK "UUID v4 or builtin-snj-xrf"
        string name "e.g. SNJ XRF Gold Certificate"
        string kind "BUILTIN_XRF | IMPORTED_HTML | IMPORTED_SVG"
        string htmlSource "nullable raw HTML for iframe"
        string thumbnailDataUrl "WebP preview thumbnail"
        boolean isDefaultLaunch "indexed (only 1 true)"
        number createdAt "epoch ms"
    }
    CERTIFICATE_SEQUENCES {
        string key PK "global_xrf_seq"
        number counter "monotonic integer 0..999999"
        number lastIssuedId "last 6-digit permuted ID"
        number updatedAt "epoch ms"
    }
    APP_SETTINGS {
        string key PK "theme_mode | default_dpi | active_profile_id"
        string value "light|dark | 1200|720|600 | profileId"
    }
```

## 2. Critical Indexes & Consistency Rules
1. **Unique Default Launch Constraint:** Toggling `isDefaultLaunch = true` on any template runs inside a single Dexie `rw` transaction that clears `isDefaultLaunch = false` on all other templates first — guaranteeing at most **1** default auto-launch template.
2. **Zero-Cache Atomic 6-Digit Certificate ID Counter:** Issuing a new Certificate ID ALWAYS runs an atomic `db.transaction('rw', db.certificateSequences, ...)` incrementing `counter` by `1` and computing `feistelPermute6Digit(counter)` — zero in-memory caching that could duplicate across tabs or reloads.
3. **Storage Quota & Image Hygiene:** Business logos and template thumbnails are auto-compressed to WebP/PNG (`<= 500 KB`) on save so `IndexedDB` stays lightning fast on budget Android phones.
4. **Safe Migration & Backup / Rollback Rule:** Dexie version numbers (`db.version(1)`) increment strictly append-only; never drop existing stores. Provide a 1-click **Export Local Backup (.json)** & **Restore Backup** utility (Phase 2 hook ready in `db/backup.ts`) so clearing browser cache never loses Business Profiles, Templates, or the 6-digit ID sequence.
