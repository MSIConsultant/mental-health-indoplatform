# 04 — Clinical Model & Safety

> **This document must be reviewed and signed off by a HIMPSI-registered Psikolog Klinis before any
> production code is written.** Nothing in it is clinical advice; it is a product specification of
> clinical process, written to be corrected by a clinician.

Safety is the part of this product where a bug is not a bug. Everything here is designed so that
the failure mode is "a person got escalated who did not need it", never the reverse.

## Governance

| Role | Responsibility | When |
|---|---|---|
| **Clinical Director** (Psikolog Klinis, senior, SIPP-active) | Owns clinical policy, sign-off on protocols, final authority on suspensions | Hire before launch — hard gate |
| **On-call clinical lead** | Responds to risk escalations within SLA | Rostered from day 1 of pilot |
| **Clinical Advisory Board** (3–5: clinical psychologist, psychiatrist, child specialist, ethicist, lived-experience representative) | Quarterly review of protocols, incidents, outcomes | Convene in Phase 0 |
| **Supervisors** | Supervise early-career practitioners | 1 per ~10 practitioners |

The Clinical Director has an **absolute veto over product decisions with clinical consequences**,
including growth experiments. Write this into the operating agreement, not just the org chart.

## Scope of practice

Enforced in software, not just policy. The role model in
[07](07-technical-architecture.md#data-model) encodes this.

| Role | May do | May not do |
|---|---|---|
| **Psikolog Klinis** (STR + SIPPK active) | Assessment, psychodiagnostics, psychotherapy, all clinical concerns within declared competence | Prescribe; work outside declared competence |
| **Psikolog** (non-clinical, e.g. PIO/pendidikan) | Psychoeducation, workshops, coaching, career/organisational consultation, non-clinical developmental concerns | Any clinical assessment, diagnosis, or psychotherapy |
| **Ilmuwan Psikologi** (no profesi) | Content authoring, research, non-clinical support roles | **Any** service delivery to clients |
| **Psychiatrist (Sp.KJ)** | Referral partner (Phase 2+) | — (not a marketplace listing in v1) |

Three enforcement points:
1. **Matching** will not surface a practitioner for a concern outside their verified competence.
2. **Booking** is blocked on expired STR/SIPP — hard block, no grace period, no override.
3. **Note templates** differ by role; a non-clinical role has no diagnosis field to fill in.

## Care pathways

Severity determines the pathway. Severity is determined by instrument + clinician judgement, never
by algorithm alone.

```
                        ┌── SCREENER (self-serve, no account) ──┐
                        │  PHQ-9 · GAD-7 · risk item · context  │
                        └───────────────────┬───────────────────┘
                                            │
        ┌──────────────┬────────────────────┼───────────────────┬──────────────────┐
        ▼              ▼                    ▼                   ▼                  ▼
   MINIMAL         MILD                MODERATE            SEVERE            RISK POSITIVE
   PHQ<5           PHQ 5–9             PHQ 10–14           PHQ 15+           any Q9 > 0
   GAD<5           GAD 5–9             GAD 10–14           GAD 15+           or explicit
        │              │                    │                   │            disclosure
        ▼              ▼                    ▼                   ▼                  ▼
   Self-help       Guided self-help    Standard therapy   Therapy + strong   CRISIS PROTOCOL
   library +       + async pack        6–12 sessions      psychiatric        (below) — runs
   optional        or 4-session        + measurement      referral +         BEFORE any
   check-in        block               every 4th          safety plan        commercial flow
                                            │                   │
                                            └─────► REFER OUT ◄──┘
                                              if beyond platform scope
```

Cut-points above are the conventional PHQ-9/GAD-7 bands and are **placeholders pending the
Clinical Director's confirmation against Indonesian-validated versions** `[VERIFY]`.

## Instruments

| Instrument | Use | Status |
|---|---|---|
| PHQ-9 (ID) | Depression screening + outcome tracking | `[VERIFY]` Indonesian validation + licence terms |
| GAD-7 (ID) | Anxiety screening + outcome | `[VERIFY]` same |
| SRQ-20 | Kemenkes-familiar general screen; may aid credibility with health institutions | Consider |
| ORS/SRS or equivalent | Session-by-session alliance + outcome | Phase 2; licensing cost |
| DASS-21 (ID) | Alternative broad screen, widely used in ID | Consider |
| Suicidality | **Do not rely on PHQ-9 Q9 alone.** Adopt a structured tool (e.g. C-SSRS-class) under clinician direction | Clinical Director decides |

**Licensing is a real constraint.** Some instruments are free for clinical use, others are not, and
"widely used in Indonesian research" is not a licence. Confirm every instrument before it ships.

## Crisis protocol

**Design rule: the crisis path never competes with a commercial path.** No booking CTA, no
upsell, no paywall on a crisis screen. Ever.

### Triggers
- Positive response on the screener's self-harm item.
- Free-text disclosure detected in intake or messaging (classifier is **high-recall, low-precision
  by design** — false positives are acceptable, false negatives are not).
- Practitioner raises a risk flag during or after a session.
- Panic control pressed by either party during a session.
- Third-party report (a family member contacts support).

### Response

```
TRIGGER
   │
   ├─► IMMEDIATE (automated, < 1 s)
   │     • Crisis resource screen: emergency numbers, nearest RSJ/IGD, what to do now
   │     • Plain Bahasa, high contrast, no login required, works offline once loaded
   │     • Commercial UI suppressed for this session
   │
   ├─► FAST (human, SLA ≤ 15 min in-hours / ≤ 60 min out-of-hours)
   │     • Escalation queue → on-call clinical lead
   │     • Outreach via the client's stated preferred channel
   │     • If mid-session: practitioner follows the in-session crisis script
   │
   └─► FOLLOW-UP (≤ 24 h and ≤ 7 d)
         • Safety plan created with the client (collaborative, written, client keeps a copy)
         • Emergency contact involved only per the consent given at intake, or where an
           imminent-risk exception applies under the Clinical Director's documented standard
         • Incident logged in the clinical incident register; reviewed weekly
```

### Crisis resources — **must be verified before launch**

Hotline availability in Indonesia changes; publishing a dead number in a crisis screen is the worst
possible defect in this product.

| Resource | Note |
|---|---|
| Emergency services **112** | National emergency number |
| **119** (Kemenkes) | Health emergency line; the "SEJIWA" ext. 8 mental-health service **`[VERIFY current status]`** |
| LISA suicide-prevention helpline | `[VERIFY number and operating hours]` |
| Into The Light Indonesia | Advocacy/education — **not** a crisis line; do not list as one |
| Yayasan Pulih | Trauma/psychosocial services `[VERIFY]` |
| Nearest RSJ / hospital IGD | Build a maintained directory keyed by province |
| Local police / SAR | Only where imminent physical danger |

**Operational requirement:** an automated monthly liveness check on every published number, plus a
manual quarterly review by ops. Owned by the Clinical Director. A number that fails the check is
removed the same day.

## Referral out

We refer out — and say so plainly — when the presentation involves:
- Active psychosis or mania
- Acute suicidality requiring same-day containment
- Substance dependence requiring detox
- Eating disorders needing medical monitoring
- Suspected abuse of a child or vulnerable adult (plus any mandatory reporting duty — `[VERIFY]`
  Indonesian reporting obligations under UU Perlindungan Anak)
- Court-ordered or forensic assessment
- Anything outside the practitioner's verified competence

Referral is a **warm hand-off with a written summary the client owns**, not a dropped call. We
maintain a curated referral directory (RSJ, klinik utama, psychiatrists, puskesmas with mental
health services) and we track whether the referral was completed — an unfollowed referral is a
clinical event, not an admin one.

## Measurement-based care

- Baseline at intake; re-measure every 4th session and at discharge.
- Practitioner sees the trend before each session.
- Client sees their own trend (framed carefully: improvement is not linear, and the copy must say so).
- **Non-response rule:** no meaningful improvement by session 6–8 triggers a case review — change
  approach, change practitioner, or refer out. This is the difference between therapy and a
  subscription.
- Aggregate outcomes drive the B2B pitch and, later, insurer conversations — but only in aggregate,
  and only with consent granted for that specific purpose.

## Supervision & competence

- Every practitioner with < 3 years post-profesi experience gets **fortnightly group supervision**,
  platform-funded. This is a recruitment feature as much as a safety control.
- Peer consultation space for all practitioners.
- Note-quality audit: random sample per practitioner per quarter.
- CPD/SKP tracking aligned to HIMPSI requirements `[VERIFY]`.
- Competence is declared, evidenced, and re-confirmed annually. Adding a specialisation requires
  evidence, not a checkbox.

## Session conduct standards

- Practitioner joins from a **private, quiet space**, on a secured device, with no other person
  present, and confirms this each session.
- Identity confirmed at the start of every session.
- Client's physical location confirmed each session — required to route an emergency response and
  to check jurisdiction.
- No dual relationships; no contact outside the platform; no personal social media contact.
- No recording without explicit dual consent, per session.
- Practitioner must not conduct sessions while travelling on public transport, in a car, or in a
  public space. Sounds obvious; put it in the agreement and audit it.

## Incident management

Two separate registers, two separate escalation paths, deliberately not merged:

1. **Clinical incident register** — harm or near-harm, boundary violations, missed escalation,
   complaint about care. Reviewed weekly by the Clinical Director; serious incidents go to the
   Advisory Board.
2. **Data incident register** — breach or suspected breach. Statutory notification obligations under
   UU PDP apply on a tight clock; see [05](05-regulatory-and-compliance.md#breach-notification).

Both use a blameless post-incident review with a written, tracked corrective action.

## Complaints & professional conduct

A client can complain about care through a route that does not go through their psychologist.
Complaints alleging professional misconduct are referred to **HIMPSI's ethics mechanism** as well
as handled internally — we do not adjudicate professional ethics ourselves. Practitioner suspension
pending investigation is available to ops and must be exercisable within one minute.
