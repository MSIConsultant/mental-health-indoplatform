/**
 * PHQ-9 and GAD-7 screening instruments.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  ⚠ PLACEHOLDER CONTENT — NOT CLEARED FOR PRODUCTION USE
 *
 *  The Indonesian wording below is a working translation written for
 *  development. It is NOT the validated Indonesian version of either
 *  instrument, and it must be replaced before this screener is shown to a
 *  real user.
 *
 *  Blocking items (docs/99-verification-checklist.md):
 *    C1 — Indonesian-validated PHQ-9: version, licence terms, cut-points
 *    C2 — Same for GAD-7
 *    C4 — Appropriate structured suicidality assessment for remote ID use
 *
 *  Severity bands follow docs/04-clinical-model-and-safety.md#care-pathways
 *  (4 bands). The literature more commonly uses a 5-band PHQ-9 split
 *  (15–19 moderately severe, 20–27 severe). The Clinical Director decides
 *  which we use; the bands here match our own spec, not the literature.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type Locale = 'id' | 'en';

export interface InstrumentItem {
  id: string;
  text: Record<Locale, string>;
  /** Marks the self-harm item. A non-zero answer triggers the crisis branch. */
  riskItem?: boolean;
}

export interface Instrument {
  id: 'phq9' | 'gad7';
  name: Record<Locale, string>;
  prompt: Record<Locale, string>;
  items: InstrumentItem[];
}

/** Shared 0–3 response scale for both instruments. */
export const responseOptions: { value: number; label: Record<Locale, string> }[] = [
  { value: 0, label: { id: 'Tidak sama sekali', en: 'Not at all' } },
  { value: 1, label: { id: 'Beberapa hari', en: 'Several days' } },
  { value: 2, label: { id: 'Lebih dari separuh hari', en: 'More than half the days' } },
  { value: 3, label: { id: 'Hampir setiap hari', en: 'Nearly every day' } },
];

export const phq9: Instrument = {
  id: 'phq9',
  name: { id: 'PHQ-9', en: 'PHQ-9' },
  prompt: {
    id: 'Dalam 2 minggu terakhir, seberapa sering kamu terganggu oleh hal-hal berikut?',
    en: 'Over the last 2 weeks, how often have you been bothered by any of the following?',
  },
  items: [
    {
      id: 'phq9_1',
      text: {
        id: 'Kurang tertarik atau kurang senang melakukan apa pun',
        en: 'Little interest or pleasure in doing things',
      },
    },
    {
      id: 'phq9_2',
      text: {
        id: 'Merasa sedih, murung, atau putus asa',
        en: 'Feeling down, depressed, or hopeless',
      },
    },
    {
      id: 'phq9_3',
      text: {
        id: 'Sulit tidur, sering terbangun, atau tidur terlalu banyak',
        en: 'Trouble falling or staying asleep, or sleeping too much',
      },
    },
    {
      id: 'phq9_4',
      text: {
        id: 'Merasa lelah atau kurang bertenaga',
        en: 'Feeling tired or having little energy',
      },
    },
    {
      id: 'phq9_5',
      text: {
        id: 'Nafsu makan berkurang atau makan berlebihan',
        en: 'Poor appetite or overeating',
      },
    },
    {
      id: 'phq9_6',
      text: {
        id: 'Merasa buruk tentang diri sendiri, merasa gagal, atau merasa mengecewakan keluarga',
        en: 'Feeling bad about yourself, or that you are a failure, or have let yourself or your family down',
      },
    },
    {
      id: 'phq9_7',
      text: {
        id: 'Sulit berkonsentrasi, misalnya saat membaca atau menonton televisi',
        en: 'Trouble concentrating on things, such as reading or watching television',
      },
    },
    {
      id: 'phq9_8',
      text: {
        id: 'Bergerak atau berbicara sangat lambat sampai orang lain menyadarinya — atau sebaliknya, sangat gelisah sampai bergerak jauh lebih banyak dari biasanya',
        en: 'Moving or speaking so slowly that other people could have noticed — or the opposite, being so restless that you move around a lot more than usual',
      },
    },
    {
      id: 'phq9_9',
      riskItem: true,
      text: {
        id: 'Berpikir bahwa lebih baik kamu mati, atau berpikir untuk menyakiti diri sendiri',
        en: 'Thoughts that you would be better off dead, or of hurting yourself in some way',
      },
    },
  ],
};

export const gad7: Instrument = {
  id: 'gad7',
  name: { id: 'GAD-7', en: 'GAD-7' },
  prompt: {
    id: 'Dalam 2 minggu terakhir, seberapa sering kamu terganggu oleh hal-hal berikut?',
    en: 'Over the last 2 weeks, how often have you been bothered by any of the following?',
  },
  items: [
    {
      id: 'gad7_1',
      text: { id: 'Merasa gugup, cemas, atau tegang', en: 'Feeling nervous, anxious, or on edge' },
    },
    {
      id: 'gad7_2',
      text: {
        id: 'Tidak mampu menghentikan atau mengendalikan rasa khawatir',
        en: 'Not being able to stop or control worrying',
      },
    },
    {
      id: 'gad7_3',
      text: {
        id: 'Terlalu khawatir tentang berbagai hal',
        en: 'Worrying too much about different things',
      },
    },
    { id: 'gad7_4', text: { id: 'Sulit merasa santai', en: 'Trouble relaxing' } },
    {
      id: 'gad7_5',
      text: {
        id: 'Merasa sangat gelisah sampai sulit untuk diam',
        en: "Being so restless that it's hard to sit still",
      },
    },
    {
      id: 'gad7_6',
      text: { id: 'Mudah kesal atau mudah tersinggung', en: 'Becoming easily annoyed or irritable' },
    },
    {
      id: 'gad7_7',
      text: {
        id: 'Merasa takut seolah sesuatu yang buruk akan terjadi',
        en: 'Feeling afraid as if something awful might happen',
      },
    },
  ],
};

export type Severity = 'minimal' | 'mild' | 'moderate' | 'severe';

/** Bands per docs/04-clinical-model-and-safety.md#care-pathways. */
export function severityFor(score: number): Severity {
  if (score >= 15) return 'severe';
  if (score >= 10) return 'moderate';
  if (score >= 5) return 'mild';
  return 'minimal';
}

export interface ScreenerResult {
  phq9Score: number;
  gad7Score: number;
  phq9Severity: Severity;
  gad7Severity: Severity;
  /** Overall band = the more severe of the two. Drives the recommended pathway. */
  overall: Severity;
  /** True when the self-harm item scored above zero. Forces the crisis branch. */
  riskFlag: boolean;
}

const severityRank: Record<Severity, number> = {
  minimal: 0,
  mild: 1,
  moderate: 2,
  severe: 3,
};

export function scoreScreener(answers: Record<string, number>): ScreenerResult {
  const sum = (items: InstrumentItem[]) =>
    items.reduce((total, item) => total + (answers[item.id] ?? 0), 0);

  const phq9Score = sum(phq9.items);
  const gad7Score = sum(gad7.items);
  const phq9Severity = severityFor(phq9Score);
  const gad7Severity = severityFor(gad7Score);

  const riskItem = phq9.items.find((item) => item.riskItem);
  const riskFlag = riskItem ? (answers[riskItem.id] ?? 0) > 0 : false;

  return {
    phq9Score,
    gad7Score,
    phq9Severity,
    gad7Severity,
    overall:
      severityRank[phq9Severity] >= severityRank[gad7Severity] ? phq9Severity : gad7Severity,
    riskFlag,
  };
}

export const allItems = [...phq9.items, ...gad7.items];
export const totalQuestions = allItems.length;
