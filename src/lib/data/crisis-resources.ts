/**
 * Crisis resources shown on /bantuan and on the screener's risk branch.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  ⚠ LAUNCH BLOCKER
 *
 *  Publishing a dead hotline number on a crisis screen is the worst defect
 *  this product can ship. Every entry below is UNVERIFIED working knowledge.
 *
 *  docs/99-verification-checklist.md rows X1–X6 must all be closed, and
 *  CRISIS_RESOURCES_VERIFIED flipped to true, before public launch.
 *  Rows X1–X6 never close permanently — they are re-checked monthly for the
 *  life of the product (docs/05#compliance-calendar).
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Flip to true only when every entry below has `verified: true`. */
export const CRISIS_RESOURCES_VERIFIED = false;

export type ResourceKind = 'emergency' | 'helpline' | 'service' | 'directory';

export interface CrisisResource {
  id: string;
  kind: ResourceKind;
  name: string;
  /** Dialable value, or null for entries that are not a phone service. */
  phone: string | null;
  description: { id: string; en: string };
  /** Verification state per docs/99 rows X1–X6. */
  verified: boolean;
  verifyNote: string;
}

export const crisisResources: CrisisResource[] = [
  {
    id: 'emergency-112',
    kind: 'emergency',
    name: 'Layanan Darurat 112',
    phone: '112',
    description: {
      id: 'Nomor darurat nasional. Hubungi bila ada bahaya langsung terhadap keselamatan jiwa.',
      en: 'National emergency number. Call if there is immediate danger to life.',
    },
    verified: false,
    verifyNote: 'X5 — confirm which regions have functioning 112 coverage',
  },
  {
    id: 'kemenkes-119',
    kind: 'helpline',
    name: 'Kemenkes 119',
    phone: '119',
    description: {
      id: 'Layanan gawat darurat kesehatan Kementerian Kesehatan. Layanan kesehatan jiwa pernah tersedia melalui ekstensi 8.',
      en: 'Ministry of Health emergency line. A mental health service was previously available via extension 8.',
    },
    verified: false,
    verifyNote: 'X1 — confirm whether the SEJIWA ext. 8 service currently operates, hours, coverage',
  },
  {
    id: 'lisa-helpline',
    kind: 'helpline',
    name: 'LISA Helpline',
    phone: null,
    description: {
      id: 'Layanan dukungan pencegahan bunuh diri. Nomor dan jam operasional harus diverifikasi sebelum ditampilkan.',
      en: 'Suicide prevention support line. Number and operating hours must be verified before display.',
    },
    verified: false,
    verifyNote: 'X2 — number, hours, languages, current status. DO NOT publish a number until confirmed.',
  },
  {
    id: 'yayasan-pulih',
    kind: 'service',
    name: 'Yayasan Pulih',
    phone: null,
    description: {
      id: 'Layanan psikososial dan pendampingan trauma.',
      en: 'Psychosocial services and trauma support.',
    },
    verified: false,
    verifyNote: 'X4 — services, intake route, coverage',
  },
  {
    id: 'into-the-light',
    kind: 'service',
    name: 'Into The Light Indonesia',
    phone: null,
    description: {
      id: 'Organisasi advokasi dan edukasi pencegahan bunuh diri. Bukan layanan krisis 24 jam.',
      en: 'Suicide prevention advocacy and education organisation. Not a 24-hour crisis line.',
    },
    verified: false,
    verifyNote: 'X3 — confirm it is advocacy, not a crisis line, and list it accurately. Never present as a hotline.',
  },
  {
    id: 'rsj-directory',
    kind: 'directory',
    name: 'IGD rumah sakit / RSJ terdekat',
    phone: null,
    description: {
      id: 'Unit gawat darurat rumah sakit umum atau rumah sakit jiwa di kotamu.',
      en: 'The emergency department of a general hospital or psychiatric hospital in your city.',
    },
    verified: false,
    verifyNote: 'X6 — build a province-keyed directory and schedule its maintenance',
  },
];

export const unverifiedCount = crisisResources.filter((r) => !r.verified).length;
