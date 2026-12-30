import Dexie, { type Table } from 'dexie';
import {
  type AppSetting,
  type BusinessProfile,
  type CertificateSequence,
  type TemplateRecord,
} from '@/shared/contracts';
import { feistelPermute6Digit } from '@/shared/math/certId';

export class SnjCardStudioDB extends Dexie {
  businessProfiles!: Table<BusinessProfile, string>;
  templates!: Table<TemplateRecord, string>;
  certificateSequences!: Table<CertificateSequence, string>;
  appSettings!: Table<AppSetting, string>;

  constructor() {
    super('snj_card_studio_db');
    this.version(1).stores({
      businessProfiles: 'id, isDefaultProfile, updatedAt',
      templates: 'id, kind, isDefaultLaunch, createdAt',
      certificateSequences: 'key',
      appSettings: 'key',
    });
  }
}

export const db = new SnjCardStudioDB();

const GLOBAL_SEQ_KEY = 'global_xrf_seq';

/**
 * Atomic 6-digit non-repeating certificate ID generator.
 * Always runs inside a Dexie rw transaction — zero in-memory caching.
 */
export async function issueNextCertId(): Promise<{ certId: string; sequence: number }> {
  return db.transaction('rw', db.certificateSequences, async () => {
    const existing = await db.certificateSequences.get(GLOBAL_SEQ_KEY);
    const nextCounter = existing ? existing.counter + 1 : 1;
    const permuted = feistelPermute6Digit(nextCounter);
    await db.certificateSequences.put({
      key: GLOBAL_SEQ_KEY,
      counter: nextCounter,
      lastIssuedId: permuted,
      updatedAt: Date.now(),
    });
    return {
      certId: String(permuted).padStart(6, '0'),
      sequence: nextCounter,
    };
  });
}

export const profilesRepo = {
  async list(): Promise<BusinessProfile[]> {
    return db.businessProfiles.orderBy('updatedAt').reverse().toArray();
  },
  async upsert(profile: BusinessProfile): Promise<void> {
    await db.transaction('rw', db.businessProfiles, async () => {
      if (profile.isDefaultProfile) {
        await db.businessProfiles.toCollection().modify({ isDefaultProfile: false });
      }
      await db.businessProfiles.put({ ...profile, updatedAt: Date.now() });
    });
  },
  async remove(id: string): Promise<void> {
    await db.businessProfiles.delete(id);
  },
  async setActive(id: string): Promise<void> {
    await db.appSettings.put({ key: 'active_profile_id', value: id });
  },
  async getActiveId(): Promise<string | null> {
    const rec = await db.appSettings.get('active_profile_id');
    return rec?.value ?? null;
  },
};

export const templatesRepo = {
  async list(): Promise<TemplateRecord[]> {
    return db.templates.orderBy('createdAt').toArray();
  },
  async importHtml(input: {
    name: string;
    htmlSource: string;
    kind: 'IMPORTED_HTML' | 'IMPORTED_SVG';
  }): Promise<TemplateRecord> {
    const record: TemplateRecord = {
      id: `tpl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: input.name.trim() || 'Imported Card Template',
      kind: input.kind,
      htmlSource: input.htmlSource,
      thumbnailDataUrl: '',
      isDefaultLaunch: false,
      createdAt: Date.now(),
    };
    await db.templates.put(record);
    return record;
  },
  async setDefault(id: string): Promise<void> {
    await db.transaction('rw', db.templates, async () => {
      const target = await db.templates.get(id);
      if (!target) return;
      const nextValue = !target.isDefaultLaunch;
      await db.templates.toCollection().modify({ isDefaultLaunch: false });
      await db.templates.update(id, { isDefaultLaunch: nextValue });
    });
  },
  async remove(id: string): Promise<void> {
    await db.templates.delete(id);
  },
};
