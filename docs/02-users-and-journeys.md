# 02 — Users, Personas & Journeys

Personas are hypotheses until Phase 0 discovery closes them out
([09](09-roadmap.md#phase-0)). Each carries the interviews needed to confirm or kill it.

## Client personas

### C1 — Dinda, 24, Jakarta, marketing associate  *(beachhead)*
- Rp 8–12 M/month, lives in a kos, phone is her only computer, Instagram/TikTok native.
- Has been anxious for months, self-diagnosed via social media, has never seen a psychologist.
- **Fear:** that a colleague or her mother finds out. Her mother would say "kurang ibadah".
- **JTBD:** *When I can't sleep and I'm dreading work, help me find out whether this is a real
  problem and talk to someone who won't tell anyone I know.*
- **Blocks:** price (~Rp 300k is 3% of monthly income), not knowing which of 40 listings is real,
  fear of a video call being overheard in a shared kos.
- **What wins her:** free 5-minute self-check with a real result, transparent per-session price,
  chat/audio option, a psychologist face and voice before booking, discreet app icon.
- **Kill test:** 10 interviews — do they choose audio over video? Would they pay Rp 250k?

### C2 — Rizky, 20, Malang, undergraduate
- Rp 0 income; parents pay. Academic pressure, possible depressive episode, thoughts of dropping out.
- **JTBD:** *Help me get through this semester without my parents knowing I'm struggling.*
- **Blocks:** cannot pay, cannot let payment appear on a parent's statement, campus counsellor has
  a 3-week wait and sits in the same building as his lecturers.
- **What wins him:** campus-funded access with institutional confidentiality guarantees.
- Highest clinical risk segment (self-harm/suicidality base rate) — see
  [04](04-clinical-model-and-safety.md).
- **Note:** if under 18, consent rules change materially — [05](05-regulatory-and-compliance.md#minors).

### C3 — Bu Sari, 41, Surabaya, mother of a 15-year-old
- Household income Rp 20 M+; the *payer and gatekeeper*, not the patient.
- Her son is withdrawn, gaming all night, grades collapsing.
- **JTBD:** *Tell me whether my child needs professional help, and find someone my child will
  actually talk to.*
- **Blocks:** the child refuses; she doesn't know child vs adult psychologist; worried about a
  record that could follow him.
- **What wins her:** child/adolescent specialisation filter, a parent-consultation session before
  the child is involved, clear explanation of what the child's confidentiality means.
- Structurally different journey: **payer ≠ patient**, and the product must model that.

### C4 — Pak Agus, 47, Balikpapan, offshore/oil-and-gas supervisor
- Employer-funded EAP. Marital strain, drinking, sleep. Would never self-refer.
- Rotational schedule, bad bandwidth, WIT/WITA timezone.
- **JTBD:** *Get me something that works during my two weeks off, without HR seeing my file.*
- **What wins him:** employer-paid, audio-only, evening/weekend slots, an explicit, plain statement
  that HR sees only aggregate numbers.

### C5 — Nadia, 33, Pontianak, small business owner  *(the maldistribution case)*
- No psychologist within a two-hour drive. Willing and able to pay.
- **JTBD:** *Give me access to the quality of psychologist a Jakarta person takes for granted.*
- Cheapest, happiest customer we have. Should be the flagship marketing story.

**Explicitly out of scope for v1:** active psychosis, acute suicidality requiring same-day
containment, substance-dependence detox, court-mandated assessment, and forensic work. Each is
routed by protocol in [04](04-clinical-model-and-safety.md).

## Psychologist personas

### P1 — Mbak Rani, 28, newly licensed Psikolog Klinis, Yogyakarta  *(primary supply)*
- 2 years post-profesi, has SIPP, works part-time at a klinik, ~6 private clients.
- Wants: more clients, supervision, a way to look legitimate online, an end to chasing transfers.
- Fears: being underpaid, being dumped with high-risk clients alone, platform take rates.
- **JTBD:** *Fill my empty hours with clients I'm competent to help, and handle the admin.*
- **What wins her:** a fair split, guaranteed payout timing, real supervision, risk-triaged
  referrals, and a profile page she is proud to send to her own contacts.

### P2 — Bu Yuni, 45, established practice, Jakarta
- Full book, own biro, waitlist. Does not need leads.
- **JTBD:** *Cut my admin, and let me serve people outside Jakarta on my terms.*
- **What wins her:** practice-management tooling (scheduling, records, invoices, tax-ready reports)
  with *her own* clients on the platform at a much lower or zero take rate — the bet-B2 motion.
  She is a credibility anchor for supply recruitment even if she is barely a revenue source.

### P3 — Mas Bagus, 31, organisational psychologist, Bandung
- Corporate assessment and training. Interested in EAP work.
- Constraint: **not necessarily a Psikolog Klinis.** Our role model must let him do psychoeducation,
  workshops, and coaching without letting him do clinical work. See
  [04](04-clinical-model-and-safety.md#scope-of-practice).

### P4 — Dr. Ratna, Sp.KJ, psychiatrist  *(Phase 2+)*
- Referral partner for medication. Not a marketplace listing in v1; a named referral network.

## Journey — client, first contact to fifth session

```
DISCOVER          → ASSESS           → MATCH          → BOOK
 IG/TikTok/SEO/       free screener      3 matches       pick slot
 campus/HR            (PHQ-9, GAD-7)     w/ reasons      (own TZ)
 ↓                    ↓                  ↓               ↓
 fear: "is this      trust: "a real     doubt: "is      friction: payment
 for people worse    result, not a      this person     method, price shock
 than me?"           horoscope"         real?"          ↓
                                                        PAY
                                                        QRIS / VA / e-wallet
                                                        ↓
INTAKE            → SESSION 1        → BETWEEN        → SESSION 2..n
 consent, history     30-min intro       homework,       measure every 4th
 risk screen          + plan             async msg,      session, review plan
 ↓                    ↓                  reminders       ↓
 drop-off risk:      drop-off risk:      ↓               RETAIN or
 form fatigue        "didn't click"     drop-off risk:   GRADUATE or
 → keep it <4 min    → free rematch     silence          REFER OUT
                        within 24h       → nudge at D3
```

**The four drop-off points that decide the business**

| Point | Symptom | Countermeasure |
|---|---|---|
| Screener → match | 60%+ bounce at "create account" | Screener result is shown *before* signup; account only at booking |
| Match → payment | Price shock at checkout | Show price on the match card, never later; offer a lower-cost async tier |
| Session 1 → 2 | "It didn't click" | **Free rematch guarantee within 24h** — the single highest-leverage policy in the product |
| Session 3 → 5 | Silent churn | Between-session check-in + measurement showing movement |

## Journey — psychologist, application to steady state

```
APPLY  →  VERIFY  →  ONBOARD  →  FIRST CLIENT  →  STEADY  →  ADVOCATE
 15 min   STR/SIPP    profile,     matched by      calendar   refers peers,
 form     + HIMPSI    calendar,    risk level      full,      brings own
          + e-KYC     rates,       + specialty     paid on    clients in
          (2-3 days   supervision  + language      time       (bet B2)
          SLA)        pairing
```

Two non-negotiables from the supply side:

- **Verification SLA ≤ 3 business days.** A two-week manual review loses candidates to the
  incumbents, who verify in hours because they barely verify at all.
- **Payout on a published, fixed schedule** (e.g. every Tuesday for sessions completed through the
  prior Sunday). Payment predictability beats payment size in retention interviews `[VERIFY in
  discovery]`.

## Service blueprint — one session, front stage to back stage

| Stage | Client sees | Psychologist sees | Backstage |
|---|---|---|---|
| T-24h | Reminder (neutral wording) | Reminder + client summary | Notification service, WA template (no PHI) |
| T-15m | "Join" enabled, mic/cam test | Prep view: notes, last scores | Bandwidth pre-check, region-pinned media server |
| T-0 | Session (video/audio/chat) | Session + private note pad | LiveKit room, no recording by default |
| T+0 | "How was it?" 1-tap | Structured note (AI-drafted, clinician-edited) | Note stored in RME; escrow release scheduled |
| T+24h | Homework / resources | Risk flag review if triggered | Escalation queue if flagged |
| T+7d | Re-measure prompt (every 4th) | Outcome trend on client card | Outcome store, B2B aggregate rollup |

The backstage column is what [07](07-technical-architecture.md) has to build.
