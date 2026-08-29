# 05 — Regulatory & Compliance

> **Not legal advice.** This is a working map written from general knowledge of Indonesian law so
> that engineering and product can plan around it. Every citation is `[VERIFY]` until confirmed by
> an Indonesian healthcare/data lawyer. Several items below are genuinely ambiguous in practice —
> they are flagged as such rather than papered over.

Compliance is not a phase. It shapes the data model, the hosting region, the role model, and the
consent UI, so it is specified before the architecture.

## The five regimes that bind us

| # | Regime | Instrument | What it forces |
|---|---|---|---|
| R1 | Psychology practice | **UU No. 23/2022** (Pendidikan dan Layanan Psikologi) | Who may practise, registration, titles |
| R2 | Health services / telehealth | **UU No. 17/2023** (Kesehatan) + **PP 28/2024**; **Permenkes 20/2019** (telemedicine) | How remote services may be delivered |
| R3 | Personal data | **UU No. 27/2022** (PDP) | Consent, residency posture, rights, breach clock, DPO |
| R4 | Electronic systems | **PP 71/2019**, **Permenkominfo 5/2020**, **UU ITE 11/2008** as amended (19/2016, 1/2024) | PSE registration, e-signature validity, content duties |
| R5 | Medical records | **Permenkes 24/2022** (Rekam Medis Elektronik) | Record format, retention, SATUSEHAT interoperability |

Plus, depending on lines of business: **UU 8/1999** (consumer protection), **UU 35/2014**
(perlindungan anak), payment-services rules from **Bank Indonesia**, and tax
([06](06-business-model.md#tax)).

## R1 — Who may practise

**UU 23/2022** draws the line the whole product depends on:

- **Psikolog** — completed S1 Psikologi *and* Pendidikan Profesi Psikologi. May deliver
  psychological services.
- **Ilmuwan Psikologi** — academic psychology qualification without the professional programme.
  **May not** deliver independent psychological services.
- Practice requires **registration (STR)** and a **practice permit (SIPP/SIPPK)**.

`[VERIFY]` — the details that actually matter for our verification flow, and where practice on the
ground is currently inconsistent:
1. **Which authority issues the STR** for psychologists post-UU 23/2022, and whether the transition
   from the previous HIMPSI-issued SIPP regime is complete.
2. **Whether SIPP is location-bound**, and if so, what a telehealth practitioner serving a client in
   another province requires. This is the single biggest open legal question for our model.
3. Whether **Psikolog Klinis** (as *tenaga kesehatan* under the health law) and non-clinical
   Psikolog have different telehealth permissions.
4. Whether the platform itself needs a **facility licence** (klinik / fasyankes) to host clinical
   services, or whether we can operate as a technology intermediary while each practitioner
   practises under their own permit. **This determines our corporate structure** — see
   [13](13-open-questions.md).

**Product consequence, regardless of how (2) resolves:** we capture SIPP issuing region and expiry,
we record client province at every session, and we build the ability to constrain matching by
province. If cross-province telehealth turns out to require something extra, that capability is
already there.

### Verification procedure (ops runbook)

| Check | Method | Evidence stored |
|---|---|---|
| Identity | e-KYC liveness + NIK verification via a licensed provider (Privy/VIDA/Verihubs class) `[VERIFY]` | Provider reference ID, not the raw biometric |
| Degree | Certificate upload + institutional check where feasible | Document hash + reviewer sign-off |
| Profesi | Magister Profesi certificate | Same |
| STR | Number + expiry, checked against the issuing registry | Number, expiry, check date, checker |
| SIPP/SIPPK | Number, issuing dinas, expiry | Same |
| HIMPSI membership | Membership number + status | Same |
| Sanctions/ethics | Declaration + check where a register exists | Declaration record |

Re-verification annually and on every expiry event. Every decision is attributable to a named
reviewer with a timestamp — this file *is* our defence if a practitioner is later challenged.

## R2 — Telehealth

**Permenkes 20/2019** addresses telemedicine *between health facilities*, which is not obviously our
model. **UU 17/2023** and **PP 28/2024** broaden the telehealth frame `[VERIFY the operative
provisions and any Permenkes implementing telehealth for tenaga kesehatan generally]`.

Practical requirements we will design to regardless of how the detail resolves:
- Practitioner identity disclosed to the client, with licence details visible.
- Informed consent to remote delivery specifically, separate from consent to treatment.
- Client location captured per session (emergency routing + jurisdiction).
- Documented escalation to in-person care.
- Records kept to the same standard as in-person care.
- No cross-border delivery in v1: **practitioner in Indonesia, client in Indonesia.** Serving the
  diaspora looks tempting and drags in foreign licensure and foreign data law. Phase 4 at the
  earliest, with separate advice.

## R3 — Personal data (UU PDP)

Health data is **specific/sensitive personal data**. The obligations that shape the build:

| Obligation | Design consequence |
|---|---|
| Lawful basis + **explicit, granular, unbundled consent** for sensitive data | Layered consent UI; each purpose separately toggled, versioned, and logged. No pre-ticked boxes. Withdrawal must be as easy as granting. |
| Purpose limitation & minimisation | Field-level justification; screener data stays client-side until consent |
| Data subject rights: access, correction, erasure, objection, portability, withdraw consent | Self-serve where possible; ops desk with statutory clocks for the rest |
| **DPO required** for large-scale sensitive-data processing | Appoint before launch; publish contact |
| **Breach notification** to the authority and affected subjects — commonly cited as **3×24 hours** `[VERIFY]` | Detection + notification runbook that can actually meet 72h; pre-drafted templates |
| Processor contracts | DPA with every vendor touching personal data — video, payments, e-KYC, analytics, LLM |
| Cross-border transfer conditions | See residency below |
| Penalties up to ~2% of annual revenue + criminal exposure `[VERIFY]` | Board-level risk item |

### Data residency

UU PDP permits cross-border transfer subject to conditions rather than banning it outright
`[VERIFY]`. But sectoral health rules and, above all, **institutional buyers** (BUMN, banks,
ministries, universities) will demand Indonesian residency. Combined with Permenkes EMR rules, the
decision is straightforward:

> **All personal and health data is stored and processed in Indonesia.** Primary region:
> AWS Jakarta (`ap-southeast-3`) or GCP Jakarta (`asia-southeast2`). See
> [ADR-0002](decisions/0002-data-residency-and-hosting.md).

This has teeth: it rules out several convenient SaaS vendors (US-hosted analytics, US-hosted video,
US-hosted support desks holding PHI) and it constrains LLM usage
([ADR-0004](decisions/0004-ai-scope-and-limits.md)).

### Minors

- Consent for a minor is given by a parent/guardian, **and** the minor's assent should be obtained
  as a matter of clinical ethics.
- The adolescent's confidentiality vis-à-vis the parent must be defined explicitly, agreed by all
  three parties in writing at intake, and stated in the UI in plain Bahasa — including the specific
  circumstances where it would be broken.
- Age verification is weak everywhere; we will require a guardian record for under-18 accounts and
  design the flow assuming misstated ages happen.
- Child-safeguarding duties under **UU 35/2014** `[VERIFY reporting obligations]`.

### Retention

Medical-record retention obligations conflict with a naive "delete my account" button. Under
Permenkes 24/2022 there is a defined retention period for medical records `[VERIFY the period and
whether it binds a non-fasyankes platform]`.

**Design:** deletion is **two-tier** —
- *Account/profile/marketing data:* deleted on request.
- *Clinical record:* retained for the statutory period in a restricted, access-logged archive, then
  destroyed on schedule.

The UI must say this **before** the user presses delete, in plain language. Promising erasure we
cannot perform is both a PDP violation and a trust catastrophe.

## R4 — Electronic system operator

- **PSE Lingkup Privat registration** with Komdigi (ex-Kominfo) before public launch `[VERIFY
  current process and timeline]`.
- **Electronic signatures**: use a Kominfo-registered certification authority (PSrE) — Privy, VIDA,
  Peruri class `[VERIFY]` — so that consent forms and practitioner agreements carry the stronger
  legal weight available under UU ITE.
- **UU ITE** content and defamation exposure: user-generated content (reviews, messages) needs
  moderation and a takedown process.
- Terms of Service and Privacy Policy in **Bahasa Indonesia** (Presidential Regulation on language
  use in contracts involving Indonesian parties `[VERIFY Perpres 63/2019 applicability]`). An
  English-only ToS is a defect, not a translation backlog item.

## R5 — Medical records

**Permenkes 24/2022** mandates electronic medical records for health facilities. Whether it binds us
directly depends on the facility-licence question above — but institutional buyers will hold us to
it regardless, so we build to it:

- Structured, timestamped, attributable entries.
- **Immutable once signed**; corrections as append-only addenda that preserve the original.
- Access control + full access logging.
- Defined retention and disposal.
- **SATUSEHAT interoperability** (HL7 FHIR) — required for health-facility integration. Not a launch
  blocker; design the record model FHIR-compatible from day one so it is a mapping exercise later,
  not a migration. See [07](07-technical-architecture.md#data-model).

## Consumer protection & advertising

- **UU 8/1999**: clear pricing, honest description, working refunds, accessible complaints.
- No efficacy claims we cannot evidence from our own outcome data.
- No "AI therapy" or "AI psychologist" framing — misleading and, given R1, arguably a claim to
  practise.
- Testimonials require documented consent and must not be cherry-picked into an implied outcome
  guarantee.
- Careful with the word "terapi" in marketing where the practitioner is non-clinical.

## Compliance calendar

| Cadence | Item |
|---|---|
| Continuous | STR/SIPP expiry monitoring; consent-log integrity; access-log review |
| Monthly | Crisis-resource liveness check; new-practitioner verification audit sample |
| Quarterly | Records/notes quality audit; vendor DPA review; incident-register review; penetration-test findings triage |
| Annually | Practitioner re-verification; DPIA refresh; policy review; external security assessment; PSE registration renewal `[VERIFY cadence]` |
| Event-driven | Breach → 3×24h clock; regulation change → impact assessment |

## Pre-launch compliance gates

Nothing goes live to the public until all of these are closed. They are tracked in
[13-open-questions.md](13-open-questions.md).

- [ ] Indonesian healthcare lawyer opinion on: facility licence requirement, cross-province SIPP,
      platform liability, minors' consent
- [ ] Corporate structure (PT PMA vs PT lokal; klinik entity vs technology entity) settled
- [ ] DPO appointed; DPIA completed
- [ ] PSE registration filed
- [ ] Privacy Policy, ToS, practitioner agreement, informed-consent forms — drafted in Bahasa,
      lawyer-reviewed
- [ ] DPAs signed with every processor
- [ ] Clinical Director appointed; all protocols in [04](04-clinical-model-and-safety.md) signed off
- [ ] Crisis resources verified live
- [ ] Instrument licences confirmed
- [ ] Professional indemnity insurance in place — platform and practitioners `[VERIFY availability
      of PI cover for psychologists in ID]`
- [ ] Security assessment / penetration test completed with criticals closed
