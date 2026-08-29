# 07 — Technical Architecture

Design constraints, in the order they override each other:

1. **Data residency in Indonesia** (R3/R5, [05](05-regulatory-and-compliance.md#data-residency)) —
   eliminates a lot of otherwise-obvious SaaS.
2. **Clinical records must be immutable, attributable, access-logged, FHIR-mappable** (R5).
3. **Works on a mid-range Android on 3G** — the median user's device is the real target.
4. **Three timezones**, one country.
5. **Small team** — pick boring, well-documented technology; a modular monolith beats microservices
   at this size, every time.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Web client | **Next.js (App Router) + TypeScript + Tailwind**, PWA | One codebase for client + practitioner + admin; SSR helps SEO, which matters for demand capture; installable without app-store latency |
| Mobile | PWA in Phase 1; **React Native (Expo)** in Phase 2 | Android-dominant market; push + app icon disguise eventually need native |
| API | **NestJS + TypeScript**, modular monolith, REST + OpenAPI | Shared types with the frontend; one language for a small team; module boundaries drawn so extraction is possible later |
| DB | **PostgreSQL 16** (managed, Jakarta region) + **Prisma** | Relational is right for scheduling, records, money; row-level security available |
| Cache/queue | **Redis** + **BullMQ** | Reminders, payouts, escalation SLA timers |
| Object storage | S3-compatible in Jakarta (AWS S3 `ap-southeast-3`) | Documents, recordings, exports — SSE-KMS |
| Realtime chat | Own WebSocket service (NestJS gateway) + Postgres/Redis | Chat is clinical record material; it cannot live in a third-party SaaS |
| Video | **LiveKit**, self-hosted in Jakarta, SFU | Region pinning is non-negotiable; open source; audio-only mode is first-class |
| Search | Postgres FTS in Phase 1 | Directory-scale search does not need Elasticsearch |
| Payments | **Xendit** or **Midtrans** | QRIS, VA, e-wallets, plus disbursement for payouts |
| e-KYC / e-sign | **Privy / VIDA** class (PSrE registered) | Legal weight for consent under UU ITE |
| Notifications | FCM (push) + SMTP + WhatsApp Business API + SMS fallback | **No PHI in any of these channels** |
| Observability | OpenTelemetry → self-hosted Grafana/Loki/Tempo in-region | Vendor APM often means logs leaving Indonesia |
| Errors | Self-hosted **GlitchTip/Sentry** in-region | Same reason; stack traces leak PHI |
| Analytics | Self-hosted **PostHog** in-region | Same reason, plus PDP consent gating |
| IaC | Terraform | Reproducible, auditable |
| CI/CD | GitHub Actions → staging → manual gate → prod | Small team, clear gates |

**Rejected and why:** Firebase (residency), Vercel-hosted data paths (residency), Twilio Video
(cost/region), US-hosted Intercom/Zendesk holding PHI (residency), managed US LLM APIs on raw
clinical text (see below), microservices (team size).

## System context

```
   ┌────────────┐   ┌──────────────┐   ┌───────────────┐   ┌────────────┐
   │  Client    │   │ Psychologist │   │  Ops console  │   │ B2B portal │
   │  PWA/app   │   │   PWA/app    │   │               │   │  (Ph. 2)   │
   └─────┬──────┘   └──────┬───────┘   └───────┬───────┘   └─────┬──────┘
         └─────────────────┴───────────┬───────┴─────────────────┘
                                       │ HTTPS / WSS
                            ┌──────────▼───────────┐
                            │   API Gateway        │
                            │  authn · authz · rate│
                            └──────────┬───────────┘
                                       │
   ┌───────────────────────────────────┼──────────────────────────────────┐
   │                       Modular monolith (NestJS)                      │
   │  identity · verification · matching · scheduling · session · records │
   │  messaging · measurement · payments · risk · consent · notify · b2b  │
   └───┬──────────┬──────────┬──────────┬──────────┬──────────┬───────────┘
       │          │          │          │          │          │
   ┌───▼───┐ ┌────▼───┐ ┌────▼────┐ ┌───▼────┐ ┌───▼────┐ ┌───▼──────┐
   │Postgres│ │ Redis │ │   S3    │ │LiveKit │ │  KMS   │ │ Audit log│
   │   +RLS │ │ +queue│ │ (SSE)   │ │  SFU   │ │        │ │(WORM)    │
   └────────┘ └───────┘ └─────────┘ └────────┘ └────────┘ └──────────┘
       ▲                                   ▲                    ▲
       │            all inside ap-southeast-3 (Jakarta)         │
       └───────────────────────────────────┼────────────────────┘
                                           │
              external (no PHI crosses this line except where noted)
       ┌───────────┬───────────┬───────────┼──────────┬──────────────┐
       ▼           ▼           ▼           ▼          ▼              ▼
   Xendit/     Privy/VIDA   WhatsApp     FCM /      SATUSEHAT    LLM provider
   Midtrans    (e-KYC,      Business    SMS         (Phase 3,    (de-identified
   (payments)   e-sign)      API         (no PHI)    FHIR)        only, Ph. 2)
```

## Module boundaries

| Module | Owns | Notable rule |
|---|---|---|
| **identity** | Accounts, sessions, MFA, roles | Pseudonym ≠ legal identity; separated at the storage layer |
| **verification** | Practitioner credentials, STR/SIPP lifecycle | Emits `credential.expired` → hard-blocks booking |
| **matching** | Concern taxonomy, ranking, availability | Rules-based and explainable; every match records its reasons |
| **scheduling** | Slots, bookings, cancellations, reminders | All times stored UTC; every render is zone-aware |
| **session** | Room lifecycle, join tokens, attendance | Issues short-lived LiveKit tokens; never long-lived |
| **records** | Clinical notes, intake, consent, documents | **Append-only.** Signed notes are immutable; corrections are addenda |
| **messaging** | Async + in-session chat | Clinical record material; retention rules apply |
| **measurement** | Instruments, scoring, trends | Scoring logic is versioned; a score always records its instrument version |
| **payments** | Charges, escrow, payouts, withholding | Idempotent everywhere; ledger is double-entry |
| **risk** | Flags, escalation queue, SLA timers | Cannot be blocked by any other module's failure |
| **consent** | Granular consent grants + withdrawal | Every processing action checks it; consent is versioned |
| **notify** | Push/email/WA/SMS | **Enforces the no-PHI rule at the boundary, in code** |
| **b2b** | Sponsors, eligibility, aggregate reporting | k-anonymity floor enforced in the query layer, not the dashboard |

## Data model (core, abbreviated)

```
person ─┬─ client_profile ──┬── consent_grant (versioned, per purpose)
        │                   ├── intake_record
        │                   ├── measurement_result ──► instrument (versioned)
        │                   └── safety_plan
        │
        └─ practitioner_profile ─┬── credential (type, number, issuer, region, expiry, verified_by)
                                 ├── competency (concern_area, evidence, verified_at)
                                 ├── availability_rule / availability_exception
                                 └── payout_account

booking ── session ─┬── attendance
                    ├── clinical_note (signed_at, signature, immutable)
                    ├── note_addendum (append-only)
                    ├── risk_flag ──► escalation ──► escalation_action
                    └── session_feedback

payment ── ledger_entry (double-entry) ── payout ── tax_withholding

sponsor ── eligibility ── coverage_grant   (B2B)

audit_log  (actor, action, resource, purpose, at)   -- WORM, never updated
```

Design rules that fall out of the regulatory doc:

- **`clinical_note` is immutable after signing.** No `UPDATE`. Enforced with a database trigger *and*
  an application guard — belt and braces, because this is the one that gets us in court.
- **Consent is checked at query time**, not at write time. A withdrawn consent must stop processing
  immediately, so the check lives in a repository decorator that every clinical read passes through.
- **Every clinical read writes an audit entry with a `purpose`.** "Because the code needed it" is not
  a purpose; the enum is small and reviewed.
- **FHIR mapping from day one:** `person`→Patient, `practitioner_profile`→Practitioner,
  `session`→Encounter, `clinical_note`→DocumentReference/Composition,
  `measurement_result`→Observation (with LOINC codes for PHQ-9/GAD-7). We do not implement a FHIR
  server in Phase 1; we just make sure the mapping is not a rewrite later.
- **Pseudonym separation:** display identity and legal identity live in separate tables with separate
  access rules, so a breach of the social surface is not a breach of identity.

## Data minimisation

| Data | Collected? | Rule |
|---|---|---|
| Full legal name, NIK | Clients: yes, at first booking. Practitioners: yes | Never shown to counterparties; NIK stored hashed + tokenised via the e-KYC provider where possible |
| Screener answers pre-signup | Client-side only | Never leaves the device until an account and consent exist |
| Precise geolocation | No | Province/city only, confirmed per session for emergency routing |
| Contacts, device ID, ad ID | No | Kills a lot of attribution tooling; accepted cost |
| Session recording | Off by default | Dual per-session consent; short retention clock; encrypted with a per-recording key |
| Payment card data | Never touches us | Tokenised at the PSP |

## Security

- **Encryption:** TLS 1.3 in transit. AES-256 at rest. **Envelope encryption via KMS for clinical
  records and recordings**, with per-record data keys, so a database dump alone is not a disclosure.
- **Why not end-to-end encryption for clinical chat?** It conflicts with the legal duty to maintain
  and disclose medical records, and with supervision and safety review. We chose strong at-rest
  encryption plus rigorous access logging instead, and we say so honestly in the privacy policy
  rather than implying E2EE we do not have. See
  [ADR-0003](decisions/0003-encryption-and-key-management.md).
- **Access control:** RBAC + ABAC. A practitioner can read only the records of clients in an active
  care relationship. Ops roles are least-privilege, and clinical-record access by non-clinical staff
  requires a break-glass flow that is logged and reviewed weekly.
- **MFA** mandatory for practitioners and all staff.
- **Audit log is WORM** (append-only, separate credentials, offsite copy).
- **Secrets** in a managed KMS/secret store; no secrets in env files in the repo.
- **Backups** encrypted, in-region, restore-tested quarterly. An untested backup is not a backup.
- **Penetration test** before public launch, then annually.
- Vulnerability disclosure policy + a security contact published.

## AI usage

Constrained hard — see [ADR-0004](decisions/0004-ai-scope-and-limits.md). Summary:

| Use | Allowed? | Conditions |
|---|---|---|
| Risk-language detection on messages | Yes | High recall, tuned to over-trigger; **never** auto-closes a flag; always human-reviewed |
| Clinical note drafting | Yes, Phase 2 | From a clinician-authored summary; clinician edits and signs; the model never sees raw client identity |
| Matching explanation copy | Yes | Ranking itself stays rules-based |
| Content/psychoeducation drafting | Yes | Clinician-reviewed before publication |
| Triage suggestion to a clinician | Yes, Phase 3 | Advisory only, clearly labelled, never shown to the client |
| **Autonomous therapy or advice to a client** | **No** | Ever |
| **Diagnosis** | **No** | Ever |
| Sending identifiable clinical text to a foreign-hosted model | **No** | De-identified only, under a DPA, with a documented residency assessment; or an in-region self-hosted model |

## Environments & delivery

`local → staging (synthetic data only) → production`.

- **Production data is never copied to staging.** Seeded synthetic data generator instead; this is a
  hard rule, and it is cheaper to build the generator than to explain the alternative to a regulator.
- Trunk-based development, short-lived branches, PR review required.
- Migrations are forward-only and reversible-by-compensation; every migration is reviewed for
  effects on immutable records.
- Feature flags for clinical-path changes, with the Clinical Director as approver for flags that
  touch triage, crisis, or measurement.

## Performance & resilience

- Session-join is the **tier-0 path**: if everything else is down, a scheduled session must still
  connect. Static join page, minimal dependencies, health-checked separately.
- Graceful degradation ladder: video → audio → chat → "call your psychologist on the phone number
  we surface only in this failure state".
- Bandwidth: pre-session check, adaptive bitrate, explicit audio-only toggle, and a visible data
  usage estimate (data cost is a real barrier for our users).
- Rate limits on screener and messaging to blunt abuse.
- Load target for Phase 2: 500 concurrent sessions, 5,000 concurrent connections.

## Build vs buy

| Component | Decision | Rationale |
|---|---|---|
| Video SFU | **Buy open-source, self-host** (LiveKit) | Residency + cost; managed alternatives are US/EU-terminated |
| Payments | **Buy** (Xendit/Midtrans) | Never build payment rails; licensing burden |
| e-KYC / e-sign | **Buy** (Privy/VIDA) | Dukcapil access and PSrE status are not buildable |
| Scheduling | **Build** | Timezone + clinical rules + escrow coupling make generic tools a poor fit |
| Clinical records | **Build** | The compliance surface *is* the product; no ID-resident SaaS fits |
| Analytics | **Self-host** (PostHog) | Residency + consent gating |
| Support desk | **Self-host or in-region** | Support tickets contain PHI |
