# 12 — Risk Register

Scoring: **Likelihood** and **Impact** on 1–5. Score = L × I. Reviewed monthly by leadership,
quarterly by the Advisory Board.

## Ranked

| # | Risk | L | I | Score | Mitigation | Owner |
|---|---|---|---|---|---|---|
| **R1** | **A client dies by suicide while in our care** | 3 | 5 | **15** | Crisis protocol [04](04-clinical-model-and-safety.md#crisis-protocol); verified live resources; escalation SLA; safety planning; supervision; incident review; PI insurance; a pre-agreed, humane press and family-contact protocol written *before* it is needed | Clinical Director |
| **R2** | **Supply recruitment falls short of the plan** | 4 | 5 | **20** | Supply-first GTM [10](10-go-to-market.md); university pipeline; supervision as a lead magnet; declining take rate; no exclusivity; a supply dashboard that gates demand spend | CEO / BD |
| **R3** | **Regulatory ruling requires a clinic licence or blocks cross-province telehealth** | 3 | 5 | **15** | Phase 0 legal opinion as a hard gate; province-scoped matching built regardless; corporate structure kept flexible; relationships with Kemenkes/HIMPSI | CEO / Legal |
| **R4** | **Data breach of clinical records** | 2 | 5 | **10** | Envelope encryption + KMS; least privilege + break-glass; WORM audit; pen tests; DPO; 3×24h notification runbook; cyber insurance; minimisation so there is less to lose | CTO / DPO |
| **R5** | **Unit economics never clear CAC** (B2C-only path) | 4 | 4 | **16** | B2B pulled into Phase 1; content/SEO as the primary B2C engine; sessions-per-episode as the lever; strict CAC gates on paid spend | CEO |
| **R6** | **A super-app or a funded regional player targets the segment** | 3 | 4 | **12** | Compliance + residency moat; practitioner lock-in via tooling; institutional contracts; outcome dataset; do not compete on price | CEO |
| **R7** | **Practitioner misconduct** (boundary violation, exploitation) | 2 | 5 | **10** | Verification; supervision; no off-platform contact; session-conduct standards; one-minute suspension capability; HIMPSI ethics referral; complaint route that bypasses the practitioner | Clinical Director |
| **R8** | **Clients cannot afford ongoing care; they churn after one session** | 4 | 3 | **12** | Tiered pricing incl. async; packages; employer/campus funding; subsidised slots; measurement showing progress justifies session 5 | Product |
| **R9** | **Stigma keeps the funnel narrow regardless of product quality** | 3 | 4 | **12** | Screener-led demand generation; discretion features; content; normalisation via prevalence; institutional entry points that reframe the ask ("stres kerja") | Marketing |
| **R10** | **PDP enforcement action** (consent, residency, or a vendor DPA gap) | 2 | 4 | **8** | Compliance-first build; DPIA; granular consent; vendor DPA register; annual audit | DPO |
| **R11** | **Key-person dependency on the Clinical Director** | 3 | 4 | **12** | Documented protocols (this repo); deputy clinical lead by Phase 2; Advisory Board continuity | CEO |
| **R12** | **B2B buyer demands individual-level reporting and we refuse** | 3 | 3 | **9** | Make the k-anonymity floor a published, non-negotiable term; walk away from accounts that insist; it is a feature for the champion even when it disappoints the buyer | B2B lead |
| **R13** | **Instrument licensing costs or restrictions** | 3 | 2 | **6** | Confirm licences in Phase 0; keep substitutes identified (SRQ-20, DASS-21) | Clinical Director |
| **R14** | **Payment/PSP outage or a payout failure damaging practitioner trust** | 3 | 3 | **9** | Two PSPs where feasible; payout reconciliation alerting; a manual payout runbook; proactive comms — silence is what actually breaks trust | Finance / Eng |
| **R15** | **Adverse media on a competitor taints the whole category** | 3 | 3 | **9** | Differentiate publicly on verification and clinical governance; pre-prepared press position; do not attack competitors | Marketing |
| **R16** | **Misclassification of practitioners as employees** (labour exposure) | 2 | 3 | **6** | Clear independent-practitioner agreements reviewed by counsel; avoid controls that imply employment `[VERIFY ID labour law]` | Legal |
| **R17** | **AI feature causes clinical harm or an inappropriate output reaches a client** | 2 | 5 | **10** | [ADR-0004](decisions/0004-ai-scope-and-limits.md): no client-facing AI clinical output, ever; human sign-off on everything clinical; evaluation before any AI change to a clinical path | CTO / Clinical Director |
| **R18** | **Minors misstate age and receive care without guardian consent** | 3 | 4 | **12** | Guardian record required for under-18; age-consistency checks; practitioner confirms age in session 1; documented protocol when discovered mid-care | Clinical Director |
| **R19** | **Video infrastructure fails during sessions at scale** | 3 | 3 | **9** | Degradation ladder (video→audio→chat→phone); tier-0 join path; capacity testing; status page | CTO |
| **R20** | **Funding gap between Phase 1 and Phase 2** | 3 | 4 | **12** | Gate-based milestones designed as fundable proof points; B2B revenue pulled forward; cost base kept variable | CEO |

## Top five, expanded

### R2 — Supply shortfall (score 20) — *the most likely way this fails*
Every other plan assumes practitioners exist on the platform. The national pool is small
([01](01-market-and-landscape.md#supply-constraint-check)), incumbents are already recruiting, and
psychologists have been burned by platforms before.
**Leading indicators:** applications/week, verification pass rate, 90-day retention, referral rate
from existing practitioners.
**Trigger:** if applications/week is below plan for two consecutive months, stop all demand-side
paid spend and move the budget to supply. Write this rule down now, while it is cheap to agree.

### R5 — Unit economics (score 16)
LTV:CAC ≈ 3.0 in [06](06-business-model.md#unit-economics--b2c-illustrative) assumes a CAC we may
not achieve without behavioural targeting we have ruled out on principle.
**Leading indicators:** blended CAC by channel, sessions per episode, session-2 return rate.
**Trigger:** if blended CAC exceeds Rp 200k for a quarter, cut paid acquisition to zero and run
B2B + content only. The model survives that; it does not survive burning through a seed round on
paid social.

### R1 — Client death (score 15)
Statistically, at scale in this population, this will eventually happen even with excellent care.
The questions that matter are whether the protocol was followed, whether it was documented, and
whether the response afterwards was humane. The protocol, the documentation discipline, and the
pre-written response plan are the mitigation — not the belief that it will not happen.
**Never** allow a growth metric to justify weakening triage.

### R3 — Regulatory (score 15)
Two specific unknowns ([05](05-regulatory-and-compliance.md#r1--who-may-practise)) can each reshape
the company. Both are Phase 0 gates precisely so we learn before we build.
**Trigger:** an unfavourable opinion → stop, re-plan, do not "build and hope".

### R4 — Data breach (score 10)
Lower likelihood, but a breach of Indonesian mental health records would be a category-level event,
not just a company event. Minimisation is the strongest control we have: the records we do not hold
cannot leak.

## Risks we accept

Explicit acceptances, so that nobody re-litigates them quietly later:

- **Higher CAC from refusing behavioural retargeting on health interests.** Accepted permanently.
- **Slower launch from compliance-first sequencing.** Accepted; it is bet B5.
- **Lower gross margin from real clinical operations** (supervision, on-call, subsidised slots).
  Accepted; it is the product.
- **Smaller supply pool from licensed-only.** Accepted; it is bet B1 and the whole positioning.
- **No E2EE on clinical chat**, in exchange for lawful record-keeping and safety review — disclosed
  honestly rather than obscured ([07](07-technical-architecture.md#security)).
