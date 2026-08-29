# 09 — Roadmap

Time is expressed in months from kickoff (T0). Dates are deliberately absent; the gates are what
matter.

**The sequencing principle:** every phase ends at a gate that could stop the company. Passing the
gate is the milestone, not shipping the features.

```
T0        T+3            T+9              T+18                 T+30
├─ PHASE 0 ─┼─── PHASE 1 ───┼──── PHASE 2 ────┼───── PHASE 3 ─────┼─ PHASE 4
│ Foundation│  MVP + pilot  │  Scale + B2B    │ Depth + national  │ Payer
│           │               │                 │                   │
└ legal,    └ 50 clients,   └ 250 psychol.,   └ regional lang.,   └ insurers,
  clinical,   25 psychol.,    mobile apps,      SATUSEHAT,          psychiatry,
  discovery   1 B2B pilot     EAP motion        assessments         BPJS study
```

## Phase 0 — Foundation (T0 → T+3)

**Nothing consumer-facing ships in this phase.** Resist the pressure to.

| Workstream | Deliverable | Owner |
|---|---|---|
| Legal | Lawyer opinion on the four questions in [05](05-regulatory-and-compliance.md#r1--who-may-practise); corporate structure decided; entity incorporated | Founder/CEO |
| Clinical | **Clinical Director hired**; all protocols in [04](04-clinical-model-and-safety.md) signed off; Advisory Board convened; crisis resources verified live | Clinical Director |
| Compliance | DPO appointed; DPIA drafted; PSE registration filed; policy documents drafted in Bahasa | Ops/Legal |
| Discovery | 25 client interviews across C1/C2/C3/C5; 20 psychologist interviews; 5 HR/campus buyer conversations | Product |
| Supply | 30 psychologists in a waitlist with signed letters of intent | BD |
| Design | Design system v1; end-to-end prototype tested with 8 users | Design |
| Tech | Repo, IaC, environments, CI/CD, auth, audit-log skeleton | Eng |

**Gate 0 → 1 (all must be true):**
- [ ] Legal opinion says the model is viable, with a defined structure
- [ ] Clinical Director in post and has signed off the crisis protocol
- [ ] ≥20 psychologists have committed in writing
- [ ] Discovery has either confirmed the C1 beachhead or replaced it with evidence
- [ ] Crisis resources verified live and a liveness check is automated

If the legal opinion requires a clinic licence, **stop and re-plan** — that changes cost, timeline
and structure enough that carrying on would be wishful.

## Phase 1 — MVP & closed pilot (T+3 → T+9)

Ship the [MVP cut line](03-product-scope.md#the-mvp-cut-line). Pilot in **2 cities** (suggest
Jakarta + one non-Java city such as Makassar or Pontianak, so we test the maldistribution thesis
from day one rather than assuming it).

Sequenced monthly:

| Month | Focus |
|---|---|
| T+3 | Identity, roles, practitioner application, verification queue, audit log |
| T+4 | Consent framework, intake, records skeleton (immutability + access logging) |
| T+5 | Screener, matching v1, practitioner profiles, scheduling |
| T+6 | Payments, escrow, payouts + **PPh withholding**, session (LiveKit), chat |
| T+7 | Risk flags, escalation queue, crisis flows, clinical notes, measurement |
| T+8 | Closed pilot with 50 invited clients; instrument everything; daily clinical review |
| T+9 | Fix, harden, pen-test, soft public launch in 2 cities |

**Pull forward from Phase 2:** start **one B2B pilot** (a friendly mid-size employer or a single
university faculty) in T+7, unpaid or heavily discounted. Bet B3 carries the P&L and we should learn
whether it is true a year earlier than the naive sequencing allows.

**Gate 1 → 2:**
- [ ] 500 completed sessions with **zero unmanaged safety incidents**
- [ ] ≥40% of first-session clients book a second
- [ ] Practitioner NPS ≥ 40; ≥80% of pilot practitioners still active at 90 days
- [ ] Verification SLA met (≤3 business days) at p90
- [ ] Risk escalation SLA met at p95
- [ ] Contribution margin per session positive
- [ ] ≥2 B2B letters of intent

## Phase 2 — Scale & B2B (T+9 → T+18)

| Workstream | Deliverable |
|---|---|
| Supply | 250 verified practitioners; supervision programme running; BYO-client onboarding |
| Product | Native mobile apps; group sessions; practice-management suite (bet B2); B2B sponsor portal with k-anonymised reporting |
| B2B | 5–10 corporate accounts; 3–5 campus contracts; account management function |
| Clinical | Outcome dataset on ≥1,000 clients; first internal effectiveness report; non-response review process live |
| Ops | 24/7 risk coverage; support scaled; incident reviews cadenced |
| Compliance | External security assessment; annual re-verification cycle; PDP request desk operating to statutory clocks |

**Gate 2 → 3:**
- [ ] Rp 1.5 B+ ARR
- [ ] Blended contribution margin ≥ 30%
- [ ] Outcome data showing clinically meaningful improvement in a majority of completers
- [ ] Practitioner churn < 20%/yr
- [ ] LTV:CAC ≥ 3 on blended acquisition

## Phase 3 — Depth & national coverage (T+18 → T+30)

- Practitioners in ≥15 provinces; explicit coverage targets outside Java.
- Regional-language matching, then UI for the two largest.
- **SATUSEHAT interoperability**; partnerships with klinik/RS for hybrid in-person referral.
- Psychometric assessment line (if, and only if, Phase 2 revenue is stable).
- Specialist pathways: child & adolescent, couples/family, trauma, perinatal.
- Advanced practice management: multi-practitioner biro accounts, supervision billing.

## Phase 4 — Payers (T+30 →)

- Private insurer partnerships priced on the outcome dataset.
- Psychiatry integration for medication management.
- BPJS feasibility study — study, not integration.
- Public-health partnerships (Kemenkes, provincial dinas kesehatan) for underserved regions.

## Team shape

| Phase | Headcount | Composition |
|---|---|---|
| 0 | 5–7 | Founder/CEO, Clinical Director, product, 2 eng, design, ops/legal |
| 1 | 10–14 | +3 eng, +BD/supply, +support, +DPO (may be fractional) |
| 2 | 25–35 | +B2B sales, +account mgmt, +clinical ops team, +data, +QA, +marketing |
| 3 | 50–70 | +regional teams, +partnerships, +research |

Two hires that are non-obvious and load-bearing:
- **Clinical Director in Phase 0, not Phase 1.** Everything downstream depends on their sign-off,
  and hiring a senior clinician takes months.
- **A supply-side BD person who is themselves a psychologist.** Psychologists are recruited by peers,
  not by sales.

## What could compress or blow up this timeline

| Event | Effect |
|---|---|
| Clinic-licence requirement | +3–6 months, changes corporate structure and cost base |
| Cross-province SIPP restriction | Forces province-scoped matching; hurts the maldistribution thesis badly |
| A super-app decides mental health is strategic | Compresses the B2C window; accelerate B2B |
| Clinical incident with press coverage | Existential; the reason [04](04-clinical-model-and-safety.md) is over-specified |
| Instrument licensing costs | Forces substitution; small but annoying |
| Slower practitioner recruitment | The most likely failure mode. See [01](01-market-and-landscape.md#supply-constraint-check) |
