# ADR-0001 — Licensed psychologists only

**Status:** Accepted · **Date:** 2026-08 · **Deciders:** Founder, Clinical Director (designate)

## Context

The Indonesian market is full of "konselor", "life coach", "sahabat cerita" and peer-support roles
with no statutory standing. Admitting them would multiply available supply overnight and lower our
cost per session — supply is our binding constraint
([01](../01-market-and-landscape.md#supply-constraint-check)), so the temptation is real and will
recur every time recruitment misses plan.

UU 23/2022 distinguishes **Psikolog** (may practise) from **Ilmuwan Psikologi** (may not deliver
independent services). Clients cannot currently tell the difference, which is precisely why the
category competes on price rather than quality.

## Decision

**Only practitioners with a verified, current STR and SIPP may deliver clinical services on the
platform.** Non-clinical Psikolog may deliver clearly-labelled non-clinical services (workshops,
psychoeducation, coaching) on a visibly separate surface, and only from Phase 2. Ilmuwan Psikologi
may not deliver services at all.

Enforced in software: matching, booking, and note templates are all gated on verified role and
current credentials. Expiry is a **hard block with no override**.

## Consequences

**Accepted costs**
- A much smaller supply pool, in a market where supply is already the constraint.
- Higher cost per session; we cannot compete on price.
- Slower geographic expansion into provinces with few licensed practitioners.
- We will lose price-sensitive clients to cheaper competitors, permanently.

**Gained**
- The differentiation the entire strategy rests on (bet B1).
- A defensible position with institutional buyers, insurers, and regulators.
- Lower clinical risk, and a coherent answer when something goes wrong.
- Credibility with practitioners themselves — the licensed-only rule is a *recruitment* asset with
  P1/P2, who resent being ranked alongside uncertified counsellors.

## Revisit if

Never on cost grounds. Only if the regulatory framework itself creates a new, licensed
paraprofessional tier — in which case that tier is admitted on its own terms, with its own scope of
practice, not blended into "psychologist".
