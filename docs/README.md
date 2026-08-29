# Planning documents

## How to read this

**If you have 15 minutes:** [00 Vision](00-vision-and-positioning.md) →
[03 Product scope](03-product-scope.md#the-mvp-cut-line) → [09 Roadmap](09-roadmap.md).

**If you are an investor:** 00 → [01 Market](01-market-and-landscape.md) →
[06 Business model](06-business-model.md) → [12 Risks](12-risks.md).

**If you are a clinician joining us:** [04 Clinical model](04-clinical-model-and-safety.md) →
[05 Regulatory](05-regulatory-and-compliance.md) → [02 Users](02-users-and-journeys.md).

**If you are an engineer:** [07 Architecture](07-technical-architecture.md) →
[05 Regulatory](05-regulatory-and-compliance.md) (it constrains the architecture more than anything
else) → [decisions/](decisions/).

## Conventions used in these docs

- **Bahasa terms are kept untranslated** where they are legal terms of art (`SIPP`, `STR`,
  `rekam medis`, `puskesmas`). A glossary is at the end of this file.
- Anything marked **`[VERIFY]`** is a claim written from working knowledge that has **not** been
  checked against a primary source. Every one of them is tracked in
  [99-verification-checklist.md](99-verification-checklist.md). Do not put a `[VERIFY]` claim in a
  pitch deck, a contract, or user-facing copy.
- Money is in IDR (`Rp`) unless stated. Illustrative figures are labelled as such.
- Timezones: Indonesia has **three** (WIB/UTC+7, WITA/UTC+8, WIT/UTC+9). Any doc that talks about
  scheduling means "the user's local zone", never "server time".

## Glossary

| Term | Meaning |
|---|---|
| **Psikolog** | Professional psychologist: S1 Psikologi + Pendidikan Profesi Psikologi (Magister Profesi). May practise. |
| **Ilmuwan Psikologi** | Psychology scientist: academic S1/S2/S3 without professional programme. **May not** deliver independent clinical psychological services. |
| **Psikolog Klinis** | Clinical psychologist; recognised as *tenaga kesehatan* and may practise in health facilities. |
| **STR** | Surat Tanda Registrasi — national registration certificate. |
| **SIPP / SIPPK** | Surat Izin Praktik Psikologi (Klinis) — the permit to practise at a named location. |
| **HIMPSI** | Himpunan Psikologi Indonesia — the national professional association. |
| **UU PLP** | UU No. 23 Tahun 2022 tentang Pendidikan dan Layanan Psikologi. |
| **UU PDP** | UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. |
| **PSE** | Penyelenggara Sistem Elektronik — electronic system operator, must register with Komdigi. |
| **RME** | Rekam Medis Elektronik — electronic medical record. |
| **SATUSEHAT** | Kemenkes' national health data interoperability platform (HL7 FHIR based). |
| **BPJS Kesehatan** | National health insurance administrator. |
| **QRIS** | Quick Response Code Indonesian Standard — the unified QR payment standard. |
| **Puskesmas** | Community health centre (sub-district level). |
| **RSJ** | Rumah Sakit Jiwa — psychiatric hospital. |
| **Faskes** | Fasilitas kesehatan — health facility. |
| **PEPM** | Per employee per month (B2B pricing unit). |
