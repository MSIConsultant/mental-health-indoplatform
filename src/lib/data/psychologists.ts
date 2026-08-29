/**
 * Mock practitioner directory.
 *
 * FICTIONAL DATA. Every person here is invented, and every STR/SIPP number is
 * a structurally-plausible placeholder that refers to no real registration.
 * Replace with the verification service (docs/07#module-boundaries) before
 * anything is shown publicly.
 *
 * The shape mirrors the real model in docs/07-technical-architecture.md:
 * a practitioner has credentials with an issuing region and an expiry, and
 * competencies that gate matching (docs/04#scope-of-practice).
 */

export type ConcernArea =
  | 'kecemasan'
  | 'depresi'
  | 'stres-kerja'
  | 'hubungan'
  | 'keluarga'
  | 'remaja'
  | 'trauma'
  | 'duka'
  | 'tidur'
  | 'akademik';

export type PractitionerRole = 'psikolog-klinis' | 'psikolog';
export type SessionFormat = 'video' | 'audio' | 'chat';
export type PriceTier = 'standard' | 'senior';

export interface Credential {
  type: 'STR' | 'SIPP';
  /** Placeholder. Never a real registration number. */
  number: string;
  /** Province that issued the SIPP — matters for docs/13 Q2. */
  issuingRegion: string;
  expiresOn: string;
  verifiedOn: string;
}

export interface Psychologist {
  slug: string;
  name: string;
  role: PractitionerRole;
  city: string;
  province: string;
  /** WIB | WITA | WIT — Indonesia has three zones (docs/08). */
  timezone: 'WIB' | 'WITA' | 'WIT';
  yearsPractising: number;
  languages: string[];
  concerns: ConcernArea[];
  formats: SessionFormat[];
  priceTier: PriceTier;
  /** IDR per 50-minute session. */
  pricePerSession: number;
  credentials: Credential[];
  /** Practitioner has opted in to faith-sensitive practice (docs/08). */
  faithSensitive: boolean;
  acceptsAdolescents: boolean;
  bio: { id: string; en: string };
  approach: { id: string; en: string };
  nextAvailable: string;
}

export const psychologists: Psychologist[] = [
  {
    slug: 'rani-puspitasari',
    name: 'Rani Puspitasari, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Yogyakarta',
    province: 'DI Yogyakarta',
    timezone: 'WIB',
    yearsPractising: 3,
    languages: ['Bahasa Indonesia', 'Jawa', 'English'],
    concerns: ['kecemasan', 'depresi', 'akademik', 'tidur'],
    formats: ['video', 'audio', 'chat'],
    priceTier: 'standard',
    pricePerSession: 249000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0001', issuingRegion: 'Nasional', expiresOn: '2028-04-30', verifiedOn: '2026-07-12' },
      { type: 'SIPP', number: 'SIPP-DIY-0000-0001', issuingRegion: 'DI Yogyakarta', expiresOn: '2027-11-15', verifiedOn: '2026-07-12' },
    ],
    faithSensitive: false,
    acceptsAdolescents: true,
    bio: {
      id: 'Saya bekerja dengan mahasiswa dan pekerja muda yang sedang menghadapi kecemasan, tekanan akademik, dan masalah tidur. Sesi pertama biasanya kita pakai untuk memetakan apa yang sebenarnya sedang terjadi, tanpa buru-buru.',
      en: 'I work with students and young professionals facing anxiety, academic pressure, and sleep problems. We usually spend the first session mapping out what is actually going on, without rushing.',
    },
    approach: {
      id: 'Cognitive Behavioural Therapy (CBT), dengan penyesuaian untuk konteks keluarga Indonesia.',
      en: 'Cognitive Behavioural Therapy (CBT), adapted for the Indonesian family context.',
    },
    nextAvailable: '2026-09-01T10:00:00+07:00',
  },
  {
    slug: 'yuni-hartati',
    name: 'Yuni Hartati, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    timezone: 'WIB',
    yearsPractising: 14,
    languages: ['Bahasa Indonesia', 'English'],
    concerns: ['hubungan', 'keluarga', 'duka', 'depresi'],
    formats: ['video', 'audio'],
    priceTier: 'senior',
    pricePerSession: 399000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0002', issuingRegion: 'Nasional', expiresOn: '2029-01-20', verifiedOn: '2026-06-30' },
      { type: 'SIPP', number: 'SIPP-DKI-0000-0002', issuingRegion: 'DKI Jakarta', expiresOn: '2028-03-01', verifiedOn: '2026-06-30' },
    ],
    faithSensitive: false,
    acceptsAdolescents: false,
    bio: {
      id: 'Empat belas tahun praktik, sebagian besar bersama pasangan dan keluarga. Saya percaya sebagian besar konflik bukan soal siapa yang benar, tapi soal apa yang belum sempat dikatakan.',
      en: 'Fourteen years of practice, mostly with couples and families. I believe most conflict is not about who is right, but about what has not yet been said.',
    },
    approach: {
      id: 'Terapi sistemik dan Emotionally Focused Therapy (EFT) untuk pasangan.',
      en: 'Systemic therapy and Emotionally Focused Therapy (EFT) for couples.',
    },
    nextAvailable: '2026-09-03T14:00:00+07:00',
  },
  {
    slug: 'bagus-prasetyo',
    name: 'Bagus Prasetyo, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Bandung',
    province: 'Jawa Barat',
    timezone: 'WIB',
    yearsPractising: 6,
    languages: ['Bahasa Indonesia', 'Sunda'],
    concerns: ['stres-kerja', 'kecemasan', 'tidur'],
    formats: ['video', 'audio', 'chat'],
    priceTier: 'standard',
    pricePerSession: 249000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0003', issuingRegion: 'Nasional', expiresOn: '2027-09-10', verifiedOn: '2026-08-02' },
      { type: 'SIPP', number: 'SIPP-JABAR-0000-0003', issuingRegion: 'Jawa Barat', expiresOn: '2027-05-22', verifiedOn: '2026-08-02' },
    ],
    faithSensitive: true,
    acceptsAdolescents: false,
    bio: {
      id: 'Fokus saya pada burnout dan stres kerja. Banyak klien saya datang karena merasa "harusnya bisa mengatasi sendiri" — kita mulai dari situ.',
      en: 'My focus is burnout and work stress. Many of my clients arrive believing they "should be able to handle it alone" — we start there.',
    },
    approach: {
      id: 'Acceptance and Commitment Therapy (ACT) dan intervensi berbasis mindfulness.',
      en: 'Acceptance and Commitment Therapy (ACT) and mindfulness-based interventions.',
    },
    nextAvailable: '2026-08-31T19:00:00+07:00',
  },
  {
    slug: 'siti-nurhaliza-a',
    name: 'Siti Nurhaliza Amini, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Makassar',
    province: 'Sulawesi Selatan',
    timezone: 'WITA',
    yearsPractising: 5,
    languages: ['Bahasa Indonesia', 'Bugis'],
    concerns: ['kecemasan', 'depresi', 'keluarga', 'remaja'],
    formats: ['video', 'audio', 'chat'],
    priceTier: 'standard',
    pricePerSession: 249000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0004', issuingRegion: 'Nasional', expiresOn: '2028-02-14', verifiedOn: '2026-07-25' },
      { type: 'SIPP', number: 'SIPP-SULSEL-0000-0004', issuingRegion: 'Sulawesi Selatan', expiresOn: '2027-12-30', verifiedOn: '2026-07-25' },
    ],
    faithSensitive: true,
    acceptsAdolescents: true,
    bio: {
      id: 'Saya banyak bekerja dengan remaja dan orang tua yang sedang sulit saling memahami. Sesi bisa dalam Bahasa Indonesia atau Bugis.',
      en: 'I work a lot with adolescents and parents who are struggling to understand each other. Sessions can be in Bahasa Indonesia or Bugis.',
    },
    approach: {
      id: 'CBT untuk remaja, dengan sesi konsultasi orang tua terpisah bila diperlukan.',
      en: 'CBT for adolescents, with separate parent consultation sessions where needed.',
    },
    nextAvailable: '2026-09-02T16:00:00+08:00',
  },
  {
    slug: 'andreas-tanuwijaya',
    name: 'Andreas Tanuwijaya, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Surabaya',
    province: 'Jawa Timur',
    timezone: 'WIB',
    yearsPractising: 9,
    languages: ['Bahasa Indonesia', 'English', 'Jawa'],
    concerns: ['trauma', 'duka', 'depresi'],
    formats: ['video', 'audio'],
    priceTier: 'senior',
    pricePerSession: 399000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0005', issuingRegion: 'Nasional', expiresOn: '2028-08-08', verifiedOn: '2026-05-19' },
      { type: 'SIPP', number: 'SIPP-JATIM-0000-0005', issuingRegion: 'Jawa Timur', expiresOn: '2028-01-11', verifiedOn: '2026-05-19' },
    ],
    faithSensitive: false,
    acceptsAdolescents: false,
    bio: {
      id: 'Saya mendampingi orang yang sedang memproses kehilangan dan pengalaman traumatis. Kita bergerak dengan kecepatan yang kamu tentukan.',
      en: 'I support people processing loss and traumatic experience. We move at the pace you set.',
    },
    approach: {
      id: 'Terapi berfokus trauma dan EMDR.',
      en: 'Trauma-focused therapy and EMDR.',
    },
    nextAvailable: '2026-09-04T11:00:00+07:00',
  },
  {
    slug: 'maria-goreti-lado',
    name: 'Maria Goreti Lado, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Kupang',
    province: 'Nusa Tenggara Timur',
    timezone: 'WITA',
    yearsPractising: 4,
    languages: ['Bahasa Indonesia'],
    concerns: ['depresi', 'kecemasan', 'hubungan', 'akademik'],
    formats: ['video', 'audio', 'chat'],
    priceTier: 'standard',
    pricePerSession: 249000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0006', issuingRegion: 'Nasional', expiresOn: '2027-10-05', verifiedOn: '2026-08-14' },
      { type: 'SIPP', number: 'SIPP-NTT-0000-0006', issuingRegion: 'Nusa Tenggara Timur', expiresOn: '2027-07-19', verifiedOn: '2026-08-14' },
    ],
    faithSensitive: true,
    acceptsAdolescents: true,
    bio: {
      id: 'Praktik saya di Kupang, dan saya tahu betul rasanya tinggal jauh dari layanan kesehatan jiwa. Sesi daring membuat jarak itu tidak lagi jadi alasan.',
      en: 'I practise in Kupang, and I know what it is like to live far from mental health services. Online sessions mean that distance is no longer a reason to go without.',
    },
    approach: {
      id: 'CBT dan konseling suportif.',
      en: 'CBT and supportive counselling.',
    },
    nextAvailable: '2026-08-30T09:00:00+08:00',
  },
  {
    slug: 'dewi-anggraini',
    name: 'Dewi Anggraini, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Medan',
    province: 'Sumatera Utara',
    timezone: 'WIB',
    yearsPractising: 7,
    languages: ['Bahasa Indonesia', 'Batak Toba'],
    concerns: ['keluarga', 'remaja', 'kecemasan', 'akademik'],
    formats: ['video', 'chat'],
    priceTier: 'standard',
    pricePerSession: 249000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0007', issuingRegion: 'Nasional', expiresOn: '2028-06-21', verifiedOn: '2026-07-01' },
      { type: 'SIPP', number: 'SIPP-SUMUT-0000-0007', issuingRegion: 'Sumatera Utara', expiresOn: '2027-09-09', verifiedOn: '2026-07-01' },
    ],
    faithSensitive: true,
    acceptsAdolescents: true,
    bio: {
      id: 'Saya bekerja dengan keluarga dan remaja. Sering kali yang dibutuhkan bukan siapa yang mengalah, tapi cara baru untuk bicara.',
      en: 'I work with families and adolescents. Often what is needed is not for someone to give in, but a new way of talking.',
    },
    approach: {
      id: 'Terapi keluarga sistemik.',
      en: 'Systemic family therapy.',
    },
    nextAvailable: '2026-09-01T15:30:00+07:00',
  },
  {
    slug: 'putu-arya-wibawa',
    name: 'Putu Arya Wibawa, M.Psi., Psikolog',
    role: 'psikolog-klinis',
    city: 'Denpasar',
    province: 'Bali',
    timezone: 'WITA',
    yearsPractising: 11,
    languages: ['Bahasa Indonesia', 'Bali', 'English'],
    concerns: ['stres-kerja', 'depresi', 'hubungan', 'tidur'],
    formats: ['video', 'audio', 'chat'],
    priceTier: 'senior',
    pricePerSession: 399000,
    credentials: [
      { type: 'STR', number: 'STR-PK-0000-0000-0008', issuingRegion: 'Nasional', expiresOn: '2029-03-17', verifiedOn: '2026-06-11' },
      { type: 'SIPP', number: 'SIPP-BALI-0000-0008', issuingRegion: 'Bali', expiresOn: '2028-05-05', verifiedOn: '2026-06-11' },
    ],
    faithSensitive: false,
    acceptsAdolescents: false,
    bio: {
      id: 'Sebelas tahun praktik, banyak bersama pekerja pariwisata dan wiraswasta yang penghasilannya tidak menentu. Tekanan finansial punya dampak psikologis yang nyata.',
      en: 'Eleven years of practice, much of it with tourism workers and self-employed people on unpredictable incomes. Financial pressure has a real psychological cost.',
    },
    approach: {
      id: 'CBT, ACT, dan konseling suportif jangka pendek.',
      en: 'CBT, ACT, and short-term supportive counselling.',
    },
    nextAvailable: '2026-08-31T13:00:00+08:00',
  },
];

export const concernAreas: ConcernArea[] = [
  'kecemasan', 'depresi', 'stres-kerja', 'hubungan', 'keluarga',
  'remaja', 'trauma', 'duka', 'tidur', 'akademik',
];

export function findPsychologist(slug: string): Psychologist | undefined {
  return psychologists.find((p) => p.slug === slug);
}

/** Rupiah, dot thousands separator, no decimals — docs/08. */
export function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
