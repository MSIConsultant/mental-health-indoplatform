# ADR-0002 — All personal and health data stays in Indonesia

**Status:** Accepted · **Date:** 2026-08 · **Deciders:** Founder, CTO, DPO (designate)

## Context

UU PDP permits cross-border transfer subject to conditions rather than prohibiting it `[VERIFY]`, so
a strict-residency posture is not obviously legally required. But:

- Health data is sensitive personal data, and the compliance argument for offshore processing must
  be made and defended for every vendor, forever.
- Institutional buyers — BUMN, banks, ministries, universities — treat Indonesian residency as a
  hard procurement requirement. Regional EAP competitors hosted in Singapore or Malaysia cannot meet
  it. This is one of the few requirements where we can be *structurally* better rather than merely
  better-executed.
- Permenkes electronic-medical-record rules point the same way.

## Decision

**All personal data and all health data is stored and processed within Indonesia.** Primary region:
AWS Jakarta (`ap-southeast-3`) or GCP Jakarta (`asia-southeast2`).

This binds vendors as well as our own services: analytics, error tracking, logs, support tickets,
video media, and backups all stay in-region. Vendors that cannot meet it are not used, regardless of
convenience.

Narrow, documented exceptions: payment processing via a licensed Indonesian PSP, and push
notification delivery — neither of which carries clinical content, because the notify module
enforces a no-PHI boundary in code ([07](../07-technical-architecture.md#module-boundaries)).

## Consequences

**Accepted costs**
- Rules out Firebase, US-hosted analytics (Mixpanel/Amplitude), US-hosted support desks holding PHI,
  managed video platforms terminating outside the region, and hosted error tracking.
- More self-hosting: PostHog, Sentry/GlitchTip, LiveKit, observability. Real operational burden for
  a small team.
- Some Jakarta-region services lag the flagship regions in features and price — verify each one
  (V1 in [99](../99-verification-checklist.md)).
- Constrains AI vendor choice (see [ADR-0004](0004-ai-scope-and-limits.md)).

**Gained**
- A clean, one-sentence answer in every enterprise security review.
- Simpler PDP compliance: no transfer mechanism to maintain per vendor.
- Lower latency for Indonesian users, which matters on the session-join path.
- A moat that a foreign competitor cannot cross without re-architecting.

## Revisit if

A specific capability with no in-region equivalent becomes essential — and then only for that
capability, on de-identified data, with a documented transfer assessment and a signed DPA. Never
wholesale.
