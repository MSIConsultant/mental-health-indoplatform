# ADR-0005 — Modular monolith, not microservices

**Status:** Accepted · **Date:** 2026-08 · **Deciders:** CTO

## Context

The team is 2 engineers at Phase 0 and 5–6 at the end of Phase 1
([09](../09-roadmap.md#team-shape)). The domain has real internal complexity — scheduling, records,
money, risk — but modest scale: hundreds of concurrent sessions at Phase 2, not hundreds of
thousands.

Compliance argues for *fewer* trust boundaries, not more: every service boundary is another place
personal data crosses, another audit surface, another DPA-relevant flow to document.

## Decision

**One deployable NestJS application, with strictly enforced internal module boundaries**
([07](../07-technical-architecture.md#module-boundaries)). Modules communicate through explicit
interfaces, not by reaching into each other's tables. One PostgreSQL database, with schema
separation per module and no cross-module foreign keys except through published contracts.

Two things run as separate deployables from day one, because their failure and scaling
characteristics genuinely differ:
- **The LiveKit media plane** (video/audio) — different scaling curve, different hardware.
- **The tier-0 session-join path** — must survive an outage of everything else
  ([07](../07-technical-architecture.md#performance--resilience)).

Background work runs as separate worker processes off the same codebase.

## Consequences

**Accepted costs**
- One deploy affects everything; needs good tests, feature flags, and staged rollout.
- Module discipline is a social contract; it decays without review enforcement. Add lint rules on
  import boundaries so it is mechanical, not aspirational.
- Scaling is coarse-grained early on.

**Gained**
- Vastly less operational overhead for a team this size.
- Transactional integrity across booking + payment + records without distributed-transaction pain.
- A single audit surface, which is exactly what the compliance story needs.
- Fast local development and a simple staging environment.

## Revisit if

A module develops a genuinely different scaling profile (most likely messaging or measurement), or
the team passes roughly 25 engineers and deploy contention becomes the bottleneck. Module boundaries
are drawn so extraction is a refactor, not a rewrite.
