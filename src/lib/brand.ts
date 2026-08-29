/**
 * Single source of truth for brand identity.
 *
 * The product name is a PLACEHOLDER pending a decision from Brain Capital
 * Indonesia. Changing `product` here renames it across the entire site —
 * page titles, header, footer, metadata, and all copy in both locales.
 * Nothing else needs to be touched.
 *
 * Before any public launch, see docs/10-go-to-market.md#naming--trademark:
 * a DJKI trademark search and filing is required in classes 44, 42, 41 and 35.
 */
export const brand = {
  /** Parent company. Established brand — do not change without instruction. */
  company: 'Brain Capital Indonesia',
  companyShort: 'Brain Capital',

  /** Product name. PLACEHOLDER — awaiting decision. */
  product: 'Sinar',

  /** How the product is introduced on first mention. */
  productFull: 'Sinar dari Brain Capital Indonesia',

  /** Endorsement line shown under the logo, in header and footer. */
  endorsement: {
    id: 'bagian dari Brain Capital Indonesia',
    en: 'part of Brain Capital Indonesia',
  },

  domain: 'sinar.braincapital.id',
  email: {
    general: 'halo@braincapital.id',
    privacy: 'privasi@braincapital.id',
    clinical: 'klinis@braincapital.id',
  },
} as const;

/** Convenience: "Sinar — bagian dari Brain Capital Indonesia" */
export function brandLine(locale: 'id' | 'en'): string {
  return `${brand.product} — ${brand.endorsement[locale]}`;
}
