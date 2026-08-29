# 99 — Verification Checklist

Every `[VERIFY]` marker in these documents, in one place. **None of these figures or citations may
appear in a pitch deck, a contract, a regulatory filing, or user-facing copy until the row is
closed with a primary source and a date.**

Status: `open` · `confirmed` · `corrected` · `dropped`

## Legal & regulatory  — *highest priority; these are Phase 0 gates*

| # | Claim to verify | Primary source | Owner | Status |
|---|---|---|---|---|
| L1 | UU 23/2022 provisions on Psikolog vs Ilmuwan Psikologi and the right to practise | Statute text + lawyer | Legal | open |
| L2 | Which authority issues STR for psychologists, and the current transition state from the prior HIMPSI SIPP regime | Kemenkes/Kemendikbud regs + HIMPSI | Legal | open |
| L3 | Whether SIPP is location-bound and what cross-province telehealth requires | Lawyer opinion | Legal | open |
| L4 | Whether the platform requires a fasyankes/klinik licence | Lawyer opinion | Legal | open |
| L5 | Telehealth provisions under UU 17/2023 + PP 28/2024, and any Permenkes implementing them for psychologists | Statute + regs | Legal | open |
| L6 | Whether Permenkes 20/2019 (inter-facility telemedicine) applies to our model | Reg text + lawyer | Legal | open |
| L7 | UU PDP breach-notification window (commonly cited as 3×24 hours) and to whom | Statute + implementing reg | DPO | open |
| L8 | UU PDP cross-border transfer conditions and adequacy mechanism | Statute + implementing reg | DPO | open |
| L9 | UU PDP penalty regime (administrative % of revenue; criminal provisions) | Statute | DPO | open |
| L10 | DPO appointment threshold and duties | Statute + implementing reg | DPO | open |
| L11 | Permenkes 24/2022 retention period for medical records, and whether it binds a non-fasyankes platform | Reg text | Legal | open |
| L12 | PSE Lingkup Privat registration process, timeline, renewal cadence | Komdigi | Ops | open |
| L13 | Registered PSrE list for e-signature (Privy/VIDA/Peruri status) | Komdigi registry | Eng | open |
| L14 | Whether Perpres 63/2019 requires Bahasa-language contracts for our agreements | Reg + lawyer | Legal | open |
| L15 | Child-protection reporting obligations under UU 35/2014 for suspected abuse disclosed in session | Lawyer + Clinical Director | Clinical | open |
| L16 | Foreign-investment restrictions applicable to health services / digital health platforms | Investment list + lawyer | Legal | open |
| L17 | Whether the escrow model triggers a Bank Indonesia PJP licensing requirement | Fintech lawyer + PSP | Legal | open |
| L18 | Independent-contractor vs employee classification risk for practitioners | Labour lawyer | Legal | open |

## Clinical

| # | Claim | Source | Owner | Status |
|---|---|---|---|---|
| C1 | Indonesian-validated PHQ-9: existence, version, licence terms, cut-points | Published validation + licensor | Clinical | open |
| C2 | Same for GAD-7 | Same | Clinical | open |
| C3 | Suitability of SRQ-20 / DASS-21 (ID) as alternatives or complements | Literature + Clinical Director | Clinical | open |
| C4 | Appropriate structured suicidality assessment for remote ID use | Clinical Director | Clinical | open |
| C5 | HIMPSI CPD/SKP requirements for practitioners | HIMPSI | Clinical | open |
| C6 | HIMPSI ethics complaint mechanism and how a platform refers into it | HIMPSI | Clinical | open |
| C7 | Availability of professional indemnity insurance for ID psychologists | Insurance brokers | Ops | open |

## Crisis resources — *re-verified monthly, forever*

| # | Resource | What to verify | Owner | Status |
|---|---|---|---|---|
| X1 | Kemenkes 119 ext. 8 / "SEJIWA" | Whether it currently operates, hours, coverage | Clinical | **open — launch blocker** |
| X2 | LISA helpline | Number, hours, languages, current status | Clinical | **open — launch blocker** |
| X3 | Into The Light Indonesia | Confirm it is advocacy, not a crisis line, and list it accurately | Clinical | open |
| X4 | Yayasan Pulih | Services, intake route, coverage | Clinical | open |
| X5 | 112 / local emergency coverage by region | Which regions have functioning 112 | Clinical | open |
| X6 | RSJ / IGD directory by province | Build and schedule maintenance | Clinical | open |

## Market & data

| # | Claim | Source | Owner | Status |
|---|---|---|---|---|
| M1 | Population, median age | BPS | Product | open |
| M2 | Riskesdas 2018 prevalence figures (9.8% GME, 6.1% depression) | Riskesdas report | Product | open |
| M3 | I-NAMHS 2022 figures (~34.9% any problem, ~5.5% disorder, ~2.6% service access) | I-NAMHS report | Product | open |
| M4 | Psychiatrist count and per-capita ratio | Kemenkes / PDSKJI | Product | open |
| M5 | Practising clinical psychologist count | HIMPSI / Kemenkes SISDMK | Product | open |
| M6 | Number of Magister Profesi Psikologi programmes and annual graduate output | Kemendikbud / HIMPSI | Product | open |
| M7 | Share of districts without a psychiatrist; puskesmas mental health coverage | Kemenkes | Product | open |
| M8 | Current status, model and pricing of each named competitor | Direct research | Product | open |
| M9 | EAP utilisation benchmarks for Indonesia | Industry sources | B2B | open |
| M10 | Typical private-practice session pricing by city and seniority | Practitioner interviews | Product | open |

## Commercial & tax

| # | Claim | Source | Owner | Status |
|---|---|---|---|---|
| T1 | PPN treatment of our service fee; scope of any healthcare exemption for psychological services | Tax advisor | Finance | open |
| T2 | PPh 21 mechanics for independent professionals (incl. deemed-profit norms) | Tax advisor | Finance | open |
| T3 | Higher withholding rate without NPWP | Tax advisor | Finance | open |
| T4 | e-Faktur / e-Bupot obligations for our model | Tax advisor | Finance | open |
| T5 | PSP fee schedules (Xendit/Midtrans) for QRIS, VA, e-wallet, disbursement | Vendor quotes | Finance | open |

## Technical & vendor

| # | Claim | Source | Owner | Status |
|---|---|---|---|---|
| V1 | AWS `ap-southeast-3` / GCP `asia-southeast2` service availability for everything we need (KMS, managed Postgres, object lock/WORM) | Vendor docs | Eng | open |
| V2 | e-KYC vendor Dukcapil access, pricing, DPA terms | Vendor | Eng | open |
| V3 | WhatsApp Business API terms regarding health-related messaging | Meta policy | Eng | open |
| V4 | In-region LLM options, or DPA + residency terms for any external model | Vendors | Eng | open |
| V5 | LiveKit self-hosting cost and capacity in the Jakarta region | Benchmark | Eng | open |

## Working rules

1. A row moves to `confirmed` only with a **link or document reference and a date**, recorded next
   to it. "I checked" is not a source.
2. Anything still `open` is written as an assumption wherever it appears, never as a fact.
3. Legal rows are confirmed by **counsel**, not by reading the statute ourselves. Reading the statute
   tells us what to ask; it does not tell us what it means in practice.
4. **Crisis-resource rows (X1–X6) never close permanently.** They are re-verified monthly for the
   life of the product.
