# 13 — Open Questions & Decisions Needed

Ordered by how much they block. **Q1–Q6 are Phase 0 gates** — they change the architecture, the
corporate structure, or the viability of the model, so they are answered before code.

## Blocking (Phase 0 gates)

### Q1 — Does the platform itself need a health-facility (klinik/fasyankes) licence?
**Why it blocks:** determines corporate structure, cost base, timeline, and whether Permenkes 24/2022
binds us directly. If a clinic entity is required, Phase 1 slips 3–6 months and the cost base
changes materially.
**Who answers:** Indonesian healthcare lawyer. **Needed by:** T+1.
**Options:** (a) technology intermediary, each practitioner under their own SIPP; (b) licensed
telemedicine clinic entity; (c) hybrid — a clinic entity plus a technology entity.

### Q2 — Is SIPP location-bound, and what does a practitioner in Yogyakarta need to see a client in Papua?
**Why it blocks:** the maldistribution thesis in [00](00-vision-and-positioning.md) is the core of
the business. A restrictive answer forces province-scoped matching and changes the whole
geographic model.
**Who answers:** healthcare lawyer + HIMPSI consultation. **Needed by:** T+1.
**Mitigation regardless:** capture SIPP issuing region and client province from day one; build
province-scoped matching as a switchable constraint.

### Q3 — Which authority issues the STR post-UU 23/2022, and where do we verify it?
**Why it blocks:** the verification runbook and its SLA — our headline supply promise.
**Who answers:** legal + HIMPSI. **Needed by:** T+2.

### Q4 — Are we the principal or a marketplace agent, for tax and for consumer law?
**Why it blocks:** VAT treatment, PPh withholding mechanics, invoicing, gross-revenue accounting,
and liability. Retrofitting this is very expensive.
**Who answers:** tax advisor + lawyer. **Needed by:** T+2.

### Q5 — Does our escrow/hold-and-release model require a Bank Indonesia payment licence?
**Why it blocks:** if yes, redesign the money flow to settle directly through the PSP without us
holding funds.
**Who answers:** fintech-regulatory lawyer + the PSP. **Needed by:** T+2.

### Q6 — Which instruments can we license, at what cost?
**Why it blocks:** PHQ-9/GAD-7 underpin screening, matching, and the outcome dataset that the whole
B2B/payer strategy rests on. Also: which **Indonesian-validated** translations exist.
**Who answers:** Clinical Director. **Needed by:** T+2.

## Important (Phase 1)

### Q7 — Corporate structure: PT lokal, PT PMA, or a group?
Depends on Q1 and on the funding source. Foreign investment in health services carries restrictions
`[VERIFY the current negative-investment-list position for health services and for digital
platforms]`.

### Q8 — What exactly is an adolescent client's confidentiality from their parent?
Clinically and legally contested; needs a written policy that all three parties agree at intake, in
Bahasa, plus a UI that makes it comprehensible to a 15-year-old. **Clinical Director + lawyer.**

### Q9 — Is professional indemnity insurance available for psychologists practising via a platform in Indonesia?
If not, what does the practitioner agreement say about liability allocation, and is that fair enough
that good practitioners will still sign it? `[VERIFY market availability]`

### Q10 — Beachhead city pair for the pilot.
Jakarta is obvious. The second city should test the maldistribution thesis — Makassar, Pontianak,
Balikpapan, Manado? Decide with Phase 0 discovery data, not intuition.

### Q11 — Do we serve minors at launch at all?
Real need (I-NAMHS), real risk, real consent complexity. **Recommendation: 16–17 with guardian
consent in Phase 1; under 16 in Phase 2 with a dedicated child/adolescent pathway.** Needs Clinical
Director sign-off.

### Q12 — Take-rate schedule.
30% flat is simple; declining-with-tenure supports bet B2 but complicates the P&L and the pitch.
Model both before committing publicly — the take rate is very hard to raise later.

### Q13 — Should non-clinical Psikolog be on the platform at launch?
They expand supply and enable the coaching/psychoeducation lines, but they complicate the "licensed
clinical care" message that is our whole differentiation. **Recommendation: not at launch.** Revisit
in Phase 2 with a visibly separate product surface and separate language.

### Q14 — Where does async messaging sit clinically?
Is it a standalone care modality, or an adjunct to sessions only? It affects pricing, practitioner
workload, response SLAs, and clinical governance. **Clinical Director decides.**

## Deferrable (Phase 2+)

- **Q15** — SATUSEHAT integration scope and timing.
- **Q16** — Do we build a psychiatry line, or stay a referral partner permanently?
- **Q17** — Group therapy: clinical governance, pricing, and platform mechanics.
- **Q18** — Community/peer support: is the contagion and moderation risk ever worth it?
- **Q19** — Diaspora Indonesians abroad: foreign licensure and foreign data law.
- **Q20** — BPJS: feasibility, price anchoring, and whether it is compatible with our cost base.
- **Q21** — Open-sourcing the non-clinical parts of the platform (e.g. the Indonesian localisation
  layer, the FHIR mapping) as a credibility and recruitment play.

## Decisions already made

Recorded as ADRs in [decisions/](decisions/):

| ADR | Decision |
|---|---|
| [0001](decisions/0001-licensed-practitioners-only.md) | Licensed psychologists only — no unlicensed counsellors, ever |
| [0002](decisions/0002-data-residency-and-hosting.md) | All personal and health data stays in Indonesia |
| [0003](decisions/0003-encryption-and-key-management.md) | Strong at-rest encryption + audit, not E2EE, for clinical content |
| [0004](decisions/0004-ai-scope-and-limits.md) | AI assists clinicians; it never delivers clinical output to a client |
| [0005](decisions/0005-modular-monolith.md) | Modular monolith over microservices |

## How to use this file

When a question is answered: record the answer and its source here, write an ADR if it constrains
future decisions, update the affected doc, and delete the question. **A question that has been
answered but is still listed here is worse than no list** — it teaches people to ignore the list.
