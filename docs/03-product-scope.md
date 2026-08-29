# 03 — Product Scope

Three surfaces: **Client app**, **Psychologist app**, **Ops/Admin console**. A fourth, the **B2B
sponsor portal**, arrives in Phase 2.

## The MVP cut line

MVP = the smallest thing that lets a real client complete a real, safe, paid, compliant session
with a verified psychologist and come back for a second one.

**In:**
- Client: screener → match → book → pay → session (video/audio/chat) → rebook
- Psychologist: apply → verified → calendar → session → clinical note → payout
- Ops: verification queue, risk-escalation queue, refund/dispute handling
- Cross-cutting: consent, records, crisis protocol, PDP compliance

**Out (deliberately deferred, with the phase they land in):**

| Deferred | Why | Phase |
|---|---|---|
| Native iOS/Android apps | PWA covers Android-dominant ID; app stores add release latency | 2 |
| Group therapy / workshops | Different clinical governance + different pricing | 2 |
| Community / peer forum | Moderation + contagion risk ≫ early value | 3+ |
| Psychometric testing suite | Different buyer, licensing of instruments | 3 |
| Psychiatry & prescribing | Different regulatory surface entirely | 4 |
| BPJS / insurance claims | Long integration, wrong price anchor early | 4 |
| SATUSEHAT interoperability | Required eventually; not gating first revenue | 3 |
| Regional-language UI (Jawa/Sunda) | Real differentiator, but not a launch blocker | 3 |

## Client app

### 1. Discovery & self-assessment
- **Free screener**, no account required. PHQ-9 + GAD-7 (Indonesian-validated versions —
  **licensing and validation must be confirmed**, see [05](05-regulatory-and-compliance.md#instruments)),
  plus 3 context questions (age band, main concern, preferred format).
- Result page: plain-Bahasa severity band, "what this does and does not mean", and a **hard-coded
  risk branch** — any positive on the self-harm item routes to the crisis screen
  ([04](04-clinical-model-and-safety.md#crisis-protocol)) *before* any commercial flow.
- Screener results held in local storage until the user creates an account; nothing server-side
  without consent. This is a PDP requirement, not a nicety.

### 2. Matching
- Inputs: concern taxonomy, severity band, preferred language (ID/EN/regional), gender preference,
  faith-sensitivity preference, format (video/audio/chat), budget band, timezone/availability.
- Output: **exactly 3 psychologists**, each with a plain-language *reason for the match*.
  Three beats forty: choice overload is the biggest matching failure in this category.
- Each card shows: photo, video intro (≤60s), specialisations, **verified badge with STR/SIPP
  status**, years of practice, languages, price, next available slot, and cancellation terms.
- Ranking is rules-based, explainable, and auditable in v1. No opaque ML ranking on a clinical
  product — see [ADR-0004](decisions/0004-ai-scope-and-limits.md).

### 3. Booking & payment
- Slot picker in **the client's own timezone**, with the psychologist's timezone shown alongside.
- Formats: video (50 min), audio (50 min), chat session (50 min live text), async messaging pack.
- Payment: **QRIS, bank VA (BCA/Mandiri/BNI/BRI), e-wallets (GoPay/OVO/DANA/ShopeePay)**, cards
  last. Paylater considered but rejected for v1 (debt + vulnerable users is a bad combination).
- **Neutral billing descriptor** on statements — a stigma requirement.
- Funds held and released to the psychologist after session completion + dispute window
  ([06](06-business-model.md#money-flow)).
- Cancellation: free ≥24h, 50% 4–24h, 100% <4h; no-show by psychologist = full refund + credit.

### 4. Intake & consent
- Structured intake ≤ 4 minutes: presenting concern, history, medication, prior care, emergency
  contact, safety screen.
- **Layered consent**, separately toggled and separately logged: (a) treatment, (b) health-data
  processing, (c) optional recording, (d) optional research/aggregate use, (e) marketing.
  Bundled consent is invalid under UU PDP.
- Emergency contact and location-at-time-of-session are collected with an explicit explanation of
  when they would be used. This is a clinical-safety requirement.

### 5. Session
- WebRTC video/audio, live chat fallback, automatic downgrade on poor bandwidth with an explicit
  "switch to audio?" prompt rather than a silent degrade.
- Pre-session device/bandwidth check.
- **No recording by default.** Recording requires per-session dual consent and is stored encrypted
  with a short retention clock.
- In-session: waiting room, session timer, one-tap "I feel unsafe" panic control for both parties.

### 6. Between sessions
- Async messaging with a published response SLA (e.g. one reply per working day; **not** a crisis
  channel, stated at the top of every thread).
- Homework/exercises assigned by the psychologist from a curated library.
- Mood check-ins (opt-in, ≤3 taps).
- Re-measurement every 4th session; the client sees their own trend.

### 7. Account & privacy controls
- Pseudonymous display name; legal identity is required for clinical records but never shown to
  other users.
- **Panic-hide**: disguise the app icon/name (a stigma feature that will be quoted back to us in
  every user interview).
- Export my data, delete my account (with a clear, honest statement of what medical-record
  retention law prevents us from deleting — see [05](05-regulatory-and-compliance.md#retention)).
- Session history, receipts, and consent log visible to the client.

## Psychologist app

### 1. Application & verification
- Form: identity (NIK), education (S1 + Profesi), **STR number, SIPP number + issuing dinas +
  expiry**, HIMPSI membership, CV, specialisations, competency self-declaration.
- Document upload + **e-KYC liveness check** (Privy / VIDA / Verihubs class of vendor `[VERIFY]`).
- Ops verifies against primary sources; result in ≤3 business days.
- **SIPP expiry tracking with automatic 60/30/7-day reminders and hard auto-suspension of booking
  on expiry.** Letting a lapsed practitioner take bookings is the single worst compliance failure
  available to us.

### 2. Practice management  *(the bet-B2 surface)*
- Calendar with recurring availability, buffers, blackout dates, timezone-correct.
- Client list with clinical summary, history, outcome trend, risk flags.
- **Clinical notes** — structured (SOAP or equivalent), AI-drafted from a *clinician-authored*
  summary, always clinician-edited and clinician-signed. Immutable once signed; corrections are
  append-only addenda.
- Earnings dashboard, payout schedule, downloadable **tax-ready statements** (PPh withholding
  evidence — [06](06-business-model.md#tax)).
- **Bring-your-own-client**: invite a private client onto the platform at a much lower take rate.
  This is what makes us their back office rather than another lead source.

### 3. Clinical support
- Risk-flag inbox and a documented escalation path with a named on-call clinical lead.
- **Supervision**: group supervision sessions for early-career practitioners, peer consultation
  space, and a CPD/SKP tracker aligned to HIMPSI requirements `[VERIFY requirements]`.
- Referral tools: to a psychiatrist, to in-person care, to a higher level of care.
- Competency boundaries enforced in matching — a practitioner cannot be matched to a concern
  outside their declared and verified competence.

### 4. Quality
- Client feedback (session rating + free text), visible to the practitioner with a delay and
  aggregation to avoid single-review distortion.
- Outcome dashboard: their own clients' PHQ-9/GAD-7 trajectories vs the platform average.
- Notes-quality audit sampling by the clinical lead.

## Ops / Admin console

- **Verification queue** with an audit trail per decision (who approved, against what evidence).
- **Risk-escalation queue** — the highest-priority screen in the entire product. SLA-tracked,
  never empty-state-optimised, always visibly staffed.
- Refunds, disputes, rematch requests.
- Practitioner suspension/reinstatement with reason codes.
- Content moderation for profiles and messages.
- **PDP request desk**: access, correction, deletion, objection — with statutory clocks.
- Incident register (clinical incidents and data incidents, separately).

## B2B sponsor portal *(Phase 2)*

- Eligibility management (employee/student roster, SSO, or one-time codes).
- Session allowance and utilisation controls.
- **Aggregate-only reporting with a k-anonymity floor (no cohort below ~20 people) and no
  individual-level data, ever.** This is contractual and technical, not a policy promise. If HR can
  identify a user, the product is dead in that account and probably in the market.
- Invoicing, PO handling, contract terms.

## User stories (MVP acceptance-shaped)

**Client**
- As a client, I can complete a screener and see my result *without creating an account*, so I can
  evaluate the service before exposing my identity.
- As a client who discloses suicidal ideation in the screener, I am shown crisis resources and a
  human contact path **before** any booking or payment UI.
- As a client, I can see the total price before I enter any payment details.
- As a client, I can request a free rematch within 24 hours of my first session.
- As a client, I can pay with QRIS and see a neutral descriptor on my statement.
- As a client, I can withdraw a specific consent without deleting my whole account.

**Psychologist**
- As an applicant, I know my verification status and what is outstanding at every point.
- As a practitioner, I cannot accept a booking if my SIPP has expired.
- As a practitioner, I can sign a clinical note and know it is immutable afterwards.
- As a practitioner, I can raise a risk flag and see a named human respond within the SLA.
- As a practitioner, I can see exactly what I will be paid and when.

**Ops**
- As ops, I can suspend a practitioner within one minute of a credible safety report.
- As ops, I can produce a complete consent and access audit trail for a single client on demand.
- As ops, I am paged when a risk flag is unacknowledged past its SLA.

## Non-functional requirements

| Area | Requirement |
|---|---|
| Availability | 99.5% for booking/session paths; session join path is tier-0 |
| Session join | < 5 s on a 3G connection; audio fallback within 10 s of video failure |
| App weight | Initial PWA payload < 300 KB gzipped; usable on Android 8+ |
| Data residency | All personal and health data stored in Indonesia — [07](07-technical-architecture.md#data-residency) |
| Encryption | TLS 1.3 in transit; AES-256 at rest; envelope encryption + KMS for clinical records |
| Audit | Every access to a clinical record is logged, immutably, with actor and purpose |
| Accessibility | WCAG 2.2 AA; usable at 200% zoom; full screen-reader support in Bahasa |
| RTO / RPO | RTO 4 h, RPO 15 min |
