# Sinar — Platform Layanan Psikologi Indonesia

> Working codename. Name is not final — see [Naming & trademark](docs/10-go-to-market.md#naming--trademark) before any public use.

A two-sided platform connecting **Indonesian clients** with **licensed Indonesian psychologists
(Psikolog / Psikolog Klinis)** for online and hybrid mental health care — built for Indonesian
regulation, Indonesian payment rails, Indonesian bandwidth, and Indonesian stigma.

This repository currently holds **product, clinical, legal and technical planning**. No application
code has been written yet — that is deliberate. The regulatory and clinical-safety decisions in
`docs/04` and `docs/05` change the architecture, so they come first.

## Why this, why now

- Roughly **1 in 3 Indonesian adolescents** reports a mental health problem in a 12-month period,
  but only a small minority ever access services (I-NAMHS 2022 — verify figures before publishing).
- Indonesia has on the order of **~1,200 psychiatrists and a few thousand practising clinical
  psychologists for ~280 million people**, overwhelmingly concentrated on Java.
- Supply is not just scarce, it is *misallocated*: qualified psychologists in Tier-2/3 cities are
  underbooked while urban practices have multi-week waitlists.
- **UU 23/2022** (Pendidikan dan Layanan Psikologi) finally gives the profession a statutory frame,
  and **UU 27/2022** (Pelindungan Data Pribadi) gives patients enforceable data rights. A platform
  built compliance-first now has a durable moat over the "counselling marketplace" incumbents.

## What makes this different from the incumbents

| | Typical Indonesian counselling app | Sinar |
|---|---|---|
| Practitioner bar | "Konselor" / psychology graduates, loosely verified | Only **Psikolog with verified STR + SIPP**; Ilmuwan Psikologi restricted to non-clinical roles |
| Clinical model | Chat packages, no measurement | Structured intake → measurement-based care (PHQ-9/GAD-7 ID-validated) → outcome tracking |
| Risk handling | Terms-of-service disclaimer | Explicit **triage + crisis escalation protocol** with named human on-call |
| Records | Chat logs | **Rekam medis elektronik** per Permenkes 24/2022, Indonesian data residency |
| Supply side | Take a cut, nothing else | Free practice-management tooling — we become the psychologist's back office |

## Planning documents

Start at **[docs/README.md](docs/README.md)** for the reading order.

| # | Document | What it answers |
|---|---|---|
| 00 | [Vision & positioning](docs/00-vision-and-positioning.md) | What we are building and for whom, what we refuse to build |
| 01 | [Market & landscape](docs/01-market-and-landscape.md) | Demand, supply, competitors, sizing |
| 02 | [Users & journeys](docs/02-users-and-journeys.md) | Personas, jobs-to-be-done, end-to-end journeys |
| 03 | [Product scope](docs/03-product-scope.md) | Feature set, MVP cut line, user stories |
| 04 | [Clinical model & safety](docs/04-clinical-model-and-safety.md) | Triage, crisis protocol, scope of practice |
| 05 | [Regulatory & compliance](docs/05-regulatory-and-compliance.md) | UU 23/2022, UU PDP, telehealth, EMR, PSE |
| 06 | [Business model](docs/06-business-model.md) | Pricing, take rate, unit economics, tax |
| 07 | [Technical architecture](docs/07-technical-architecture.md) | Stack, data model, security, data residency |
| 08 | [Design & localisation](docs/08-design-and-localisation.md) | UX principles, Bahasa tone, accessibility, low-bandwidth |
| 09 | [Roadmap](docs/09-roadmap.md) | Phases, milestones, staffing, budget shape |
| 10 | [Go-to-market](docs/10-go-to-market.md) | Supply-side and demand-side acquisition, B2B |
| 11 | [Metrics](docs/11-metrics.md) | North star, KPI tree, analytics under PDP |
| 12 | [Risk register](docs/12-risks.md) | Ranked risks and mitigations |
| 13 | [Open questions](docs/13-open-questions.md) | Decisions that block build, with owners |
| — | [Decision records](docs/decisions/) | ADRs for choices already made |
| — | [Verification checklist](docs/99-verification-checklist.md) | Every claim that must be re-checked with a primary source |

## The site

A bilingual (Bahasa Indonesia default, English toggle) public site and free screener. Built as the
first surface deliberately: it is the top-of-funnel product per `docs/10`, and it is the **only**
surface that stores nothing server-side, so it is safe to build before the Phase 0 legal gates in
`docs/13` close.

```bash
npm install
npm run dev          # http://localhost:3000 -> redirects to /id
npm run build        # 32 static pages, both locales
npm run typecheck
```

| Route | Page |
|---|---|
| `/id`, `/en` | Landing |
| `/id/skrining` | Free PHQ-9 + GAD-7 screener with the crisis branch |
| `/id/psikolog` | Practitioner directory with filters |
| `/id/psikolog/[slug]` | Practitioner profile, licence details shown openly |
| `/id/harga` | Pricing |
| `/id/perusahaan` | B2B / campus |
| `/id/tentang` | About |
| `/id/bantuan` | Crisis resources — no commercial elements, ever |

### Where the plan is enforced in code

| Rule | Where |
|---|---|
| Screener answers never leave the device | `src/components/screener/screener.tsx` — component state only, no `localStorage`, no fetch |
| Crisis branch fires on the risk item, before any commercial screen | same file, `choose()` |
| Commercial CTA demoted once a risk flag is raised | same file, `Result` |
| Red reserved for safety; validation uses amber | `src/app/globals.css` |
| Price shown on the card, never revealed at checkout | `src/components/psychologist-card.tsx` |
| Brand renameable in one line | `src/lib/brand.ts` |
| Bahasa is the source of truth, English the translation | `src/lib/dictionaries/` — a missing key is a type error |

### Not ready to publish

- `src/lib/data/crisis-resources.ts` — every hotline is **unverified**. `CRISIS_RESOURCES_VERIFIED`
  is `false`, which renders an internal warning on `/bantuan` until `docs/99` rows X1-X6 close.
  Unverified entries render without a dialable number by design.
- `src/lib/instruments.ts` — the Indonesian PHQ-9/GAD-7 wording is a working translation, **not**
  the validated instrument. Blocked on `docs/99` rows C1, C2, C4.
- `src/lib/data/psychologists.ts` — fictional practitioners, placeholder registration numbers.
- Pages are `noindex` while the site is a preview.

## Status

Planning draft, 2026-08. Nothing here has been reviewed by an Indonesian healthcare lawyer or a
HIMPSI-registered clinical psychologist. **Both reviews are hard gates before writing production
code** — see `docs/13-open-questions.md`.
