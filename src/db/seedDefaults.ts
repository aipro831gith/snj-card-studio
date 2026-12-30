import {
  BUILTIN_XRF_TEMPLATE_ID,
  DEFAULT_SNJ_PROFILE_ID,
  type BusinessProfile,
  type TemplateRecord,
} from '@/shared/contracts';
import { db } from './dexieDb';

export const DEFAULT_SNJ_PROFILE: BusinessProfile = {
  id: DEFAULT_SNJ_PROFILE_ID,
  name: 'Shree Narayan Jewellers',
  address: '10A, Prince Dilwar Jha Lane, Kolkata',
  phone: '8335098314',
  email: '',
  gst: '',
  logoDataUrl: './assets/snj_logo_24k.png',
  showLogoByDefault: true,
  defaultTemplateId: BUILTIN_XRF_TEMPLATE_ID,
  isDefaultProfile: true,
  updatedAt: 1,
};

export const BUILTIN_XRF_TEMPLATE: TemplateRecord = {
  id: BUILTIN_XRF_TEMPLATE_ID,
  name: 'SNJ XRF Gold Certificate',
  kind: 'BUILTIN_XRF',
  htmlSource: null,
  thumbnailDataUrl: './assets/snj_blank_plate_2k.jpg',
  isDefaultLaunch: true,
  createdAt: 1,
};

/**
 * Ensures the default Shree Narayan Jewellers profile and built-in XRF template exist.
 * Idempotent: safe to run on every app boot.
 */
export async function seedDefaultsIfNeeded(): Promise<void> {
  await db.transaction('rw', [db.businessProfiles, db.templates, db.appSettings], async () => {
    const profileCount = await db.businessProfiles.count();
    if (profileCount === 0) {
      await db.businessProfiles.put(DEFAULT_SNJ_PROFILE);
      await db.appSettings.put({ key: 'active_profile_id', value: DEFAULT_SNJ_PROFILE_ID });
    }

    const existingBuiltin = await db.templates.get(BUILTIN_XRF_TEMPLATE_ID);
    if (!existingBuiltin) {
      await db.templates.put(BUILTIN_XRF_TEMPLATE);
    }
  });
}
