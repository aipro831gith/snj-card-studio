# 03C - System Flow Map (City Map) — v2.0 Unified PWA Studio

## Diagram 1: Screen & User Journey Map (Windows + Android PWA)

```
flowchart TD
    A["App Launch (Windows / Android PWA)"] --> B{"Default Template Set?"}
    B -- "Yes (e.g. SNJ XRF Card)" --> S4["S-04: Active Template Studio Workspace"]
    B -- "No / Tap Home" --> S1["S-01: Home Screen — Visual Template Library"]

    S1 -->|"Tap Template Card"| S4
    S1 -->|"Tap Star Icon"| DEF["Set as Default Launch Template"]
    S1 -->|"Tap Business Card Pill"| S2["S-02: Business Profile Card Switcher & Manager"]
    S1 -->|"Tap Floating '+' FAB"| S3["S-03: FAB Speed-Dial Menu"]

    S3 -->|"1. Import New Template"| IMP["Upload .html / .svg + Name -> Save to IndexedDB"]
    IMP --> S1
    S3 -->|"2. Copy AI Prompt for Designing"| PRM["Copy 2-Step Nano Banana 3 -> HTML Bridge Master Prompt"]

    S4 -->|"Tap Top-Bar Business Card"| S2
    S2 -->|"Select Business Profile"| BRG["postMessage Bridge -> Live-Swap Matching Fields & Logo"]
    BRG --> S4

    S4 -->|"Enter Karat + Press Enter"| MATH["10000 Basis-Points Auto-Split (Gold / 25% Ag / 65% Cu / 10% Other)"]
    MATH --> QR["Live Offline Plain-Text QR Update"]
    S4 -->|"Click Photo Frame / Upload"| S5["S-05: Dual 4-Dot / 6-Dot Crop & 0-360° Rotate Modal"]
    S5 -->|"Apply Crop"| S4

    S4 -->|"Click Export PNG"| EXP["Select DPI: 1200 DPI (4K) / 1200+Bleed / 720 Native / 600"]
    EXP --> PHYS["Inject W3C pHYs Chunk -> Download sRGB PNG"]
    PHYS --> PRN["Open in Epson Photo+ -> Print on Epson L8050 PVC Tray"]

```

## Diagram 2: Data & Ripple Connection Map (Module Dependencies)

```
flowchart LR
    IDB["IndexedDB Local Vault (Offline)"] -->|"Loads Templates"| LIB["Home Template Library (MOD-02)"]
    IDB -->|"Loads Business Profiles"| PROF["Business Profile Switcher (MOD-03)"]
    IDB -->|"Persists 6-Digit Sequence"| SEQ["Unique Cert. ID Engine (MOD-05)"]

    FAB["Floating '+' FAB (MOD-04)"] -->|"Stores New .html/.svg"| IDB
    PROF -->|"postMessage: SNJ_APPLY_BUSINESS_PROFILE"| IFRAME["Sandboxed Template iframe Runtime"]

    KARAT["Product Karat Input (MOD-01)"] -->|"10000 Basis-Points Math"| METALS["Gold / Silver / Copper / Other %"]
    METALS -->|"Live State Sync"| CANVAS["Live Card Preview & Export Engine"]
    METALS -->|"Live Text Sync"| QRMOD["Offline Plain-Text QR Generator (MOD-05)"]
    SEQ -->|"Non-Repeating 6-Digit ID"| CANVAS
    SEQ -->|"Cert. ID Line"| QRMOD
    CROP["Dual 4-Dot / 6-Dot Cropper (MOD-06)"] -->|"Lossless Cropped Photo"| CANVAS
    QRMOD -->|"Crisp Nearest-Neighbor QR"| CANVAS

    CANVAS -->|"4044x2550 (1200 DPI) / 2426x1530 (720) / 2022x1275 (600)"| PNG["W3C pHYs PNG Exporter (MOD-07)"]

```

## Key Zero-Friction UX Flows

1. **30-Second Counter Flow:** App opens straight into Default XRF Template → type `Weight` → hit `Enter` → type `Karat` (auto-splits Gold/Silver/Copper/Other) → hit `Enter` → tap Photo to crop → click **Export 1200 DPI (4K) PNG**.

2. **1-Tap Business Switch Flow:** Tap the top-bar Business Profile card inside any open template → slide-down Netflix/GPay visual cards appear → tap another shop → Name, Address, Phone, and Logo update instantly (unused fields like GST are silently ignored; missing logo hides cleanly).

3. **2-Step AI Template Expansion Flow:** Tap Floating `+` FAB → **Copy AI Prompt for Designing** → paste in Gemini/AI → approve Nano Banana 3 visual image first → get true-copy HTML → tap Floating `+` FAB → **Import New Template** → ready forever offline.