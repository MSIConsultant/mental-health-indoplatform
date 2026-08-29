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

## Status

Planning draft, 2026-08. Nothing here has been reviewed by an Indonesian healthcare lawyer or a
HIMPSI-registered clinical psychologist. **Both reviews are hard gates before writing production
code** — see `docs/13-open-questions.md`.
