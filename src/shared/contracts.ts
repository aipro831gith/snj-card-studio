import { z } from 'zod';

/**
 * SINGLE SOURCE OF TRUTH: src/shared/contracts.ts
 * Canonical types, Zod schemas, postMessage bridge protocol, and DPI presets.
 */

export type ThemeMode = 'light' | 'dark';
export type DpiPreset = 600 | 720 | 1200;
export type BleedMm = 0 | 2;
export type TemplateKind = 'BUILTIN_XRF' | 'IMPORTED_HTML' | 'IMPORTED_SVG';
export type CropMode = '4-dot' | '6-dot';
export type AppScreen = 'home' | 'studio';

export const BUILTIN_XRF_TEMPLATE_ID = 'builtin-snj-xrf';
export const DEFAULT_SNJ_PROFILE_ID = 'profile-snj-default';

export interface DpiSpec {
  id: string;
  label: string;
  shortLabel: string;
  dpi: DpiPreset;
  bleedMm: BleedMm;
  widthPx: number;
  heightPx: number;
  pixelsPerMeter: number;
}

export const DPI_SPECS: readonly DpiSpec[] = [
  {
    id: '1200-4k',
    label: '1200 DPI (4K Ultra)',
    shortLabel: '1200 DPI',
    dpi: 1200,
    bleedMm: 0,
    widthPx: 4044,
    heightPx: 2550,
    pixelsPerMeter: 47244,
  },
  {
    id: '1200-bleed',
    label: '1200 DPI + 2mm Bleed',
    shortLabel: '1200+Bleed',
    dpi: 1200,
    bleedMm: 2,
    widthPx: 4233,
    heightPx: 2739,
    pixelsPerMeter: 47244,
  },
  {
    id: '720-native',
    label: '720 DPI (Epson L8050 Native)',
    shortLabel: '720 DPI',
    dpi: 720,
    bleedMm: 0,
    widthPx: 2426,
    heightPx: 1530,
    pixelsPerMeter: 28346,
  },
  {
    id: '600-std',
    label: '600 DPI (Standard)',
    shortLabel: '600 DPI',
    dpi: 600,
    bleedMm: 0,
    widthPx: 2022,
    heightPx: 1275,
    pixelsPerMeter: 23622,
  },
] as const;

export const BusinessProfileSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(120),
  address: z.string().max(300).default(''),
  phone: z.string().max(60).default(''),
  email: z.string().max(120).optional(),
  gst: z.string().max(40).optional(),
  logoDataUrl: z.string().nullable().default(null),
  showLogoByDefault: z.boolean().default(true),
  defaultTemplateId: z.string().nullable().optional(),
  isDefaultProfile: z.boolean().default(false),
  updatedAt: z.number(),
});

export type BusinessProfile = z.infer<typeof BusinessProfileSchema>;

export const TemplateRecordSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(120),
  kind: z.enum(['BUILTIN_XRF', 'IMPORTED_HTML', 'IMPORTED_SVG']),
  htmlSource: z.string().nullable().default(null),
  thumbnailDataUrl: z.string().default(''),
  isDefaultLaunch: z.boolean().default(false),
  createdAt: z.number(),
});

export type TemplateRecord = z.infer<typeof TemplateRecordSchema>;

export interface CertificateSequence {
  key: string;
  counter: number;
  lastIssuedId: number;
  updatedAt: number;
}

export interface AppSetting {
  key: 'theme_mode' | 'default_dpi' | 'active_profile_id';
  value: string;
}

export interface KaratSplitResult {
  karatDisplay: string;
  goldPct: string;
  silverPct: string;
  copperPct: string;
  otherPct: string;
  totalBasisPoints: 10000;
}

export interface XrfCardData {
  certId: string;
  date: string;
  customerName: string;
  customerPhone: string;
  itemName: string;
  weightGrams: string;
  karatInput: string;
  metalNames: [string, string, string, string];
  metalPcts: [string, string, string, string];
  showLogo: boolean;
  photoDataUrl: string | null;
}

export interface CropHandles {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Sandboxed <iframe> window.postMessage Bridge Protocol
 */
export const TemplateReadyPayloadSchema = z.object({
  type: z.literal('SNJ_TEMPLATE_READY'),
  payload: z.object({
    templateVersion: z.string(),
    supportedFields: z.array(z.string()),
  }),
});

export const ApplyBusinessProfileMessageSchema = z.object({
  type: z.literal('SNJ_APPLY_BUSINESS_PROFILE'),
  payload: z.object({
    profileId: z.string(),
    name: z.string(),
    address: z.string(),
    phone: z.string(),
    email: z.string().optional(),
    gst: z.string().optional(),
    logoDataUrl: z.string().nullable(),
    showLogo: z.boolean(),
  }),
});

export const SetThemeMessageSchema = z.object({
  type: z.literal('SNJ_SET_THEME'),
  payload: z.object({
    theme: z.enum(['light', 'dark']),
  }),
});

export const ExportRequestMessageSchema = z.object({
  type: z.literal('SNJ_EXPORT_REQUEST'),
  payload: z.object({
    dpi: z.union([z.literal(600), z.literal(720), z.literal(1200)]),
    bleedMm: z.union([z.literal(0), z.literal(2)]),
  }),
});

export type BridgeMessageFromHost =
  | z.infer<typeof ApplyBusinessProfileMessageSchema>
  | z.infer<typeof SetThemeMessageSchema>
  | z.infer<typeof ExportRequestMessageSchema>;

export type BridgeMessageFromIframe = z.infer<typeof TemplateReadyPayloadSchema>;
