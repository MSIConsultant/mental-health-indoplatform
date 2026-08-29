# 00 — Vision & Positioning

## The problem, stated precisely

Indonesian mental health care fails on four distinct axes. Conflating them is the most common
strategic mistake in this market.

**1. Absolute scarcity.** There are on the order of ~1,200 psychiatrists and a few thousand
practising clinical psychologists serving ~280 million people `[VERIFY]`. Even perfect distribution
would leave the country far below WHO guidance. We cannot fix this; we can raise the utilisation of
the practitioners who exist.

**2. Maldistribution.** Practitioners cluster in Jakarta, Bandung, Surabaya, Yogyakarta, Medan,
Denpasar. A client in Palu, Jayapura or Pontianak may have no in-person option at all, while a
newly-graduated psikolog in Malang has open slots. This is the gap a platform is genuinely good at
closing, and it is the core of the business.

**3. Stigma and help-seeking behaviour.** "Gila" stigma, family-mediated decision-making, and a
strong preference for religious or family counsel before professional care mean the funnel loses
people *before* they ever search for a psychologist. Product must reduce the social cost of the
first step, not just the price of the fifth session.

**4. Quality and accountability opacity.** The current market cannot distinguish a licensed
Psikolog Klinis from a "konselor" with a weekend certificate. Clients cannot evaluate quality, so
they compete on price, so quality practitioners leave the platforms. This is a classic market for
lemons — and it is the wedge for a platform that verifies hard and measures outcomes.

## Vision

> Every Indonesian who needs psychological help can reach a qualified, licensed psychologist within
> 48 hours, in a language and a format they are comfortable with, at a price they can absorb —
> and can tell whether it is working.

## Mission (next 3 years)

Build the trusted clinical layer for Indonesian psychology: verified practitioners,
measurement-based care, compliant records, and a back office good enough that psychologists route
their *own* private clients through us.

## Positioning statement

> For **Indonesian adults and adolescents who need psychological support but face cost, distance,
> or stigma barriers**, Sinar is a **licensed-only psychology care platform** that provides
> **matched, measured, and confidential care in Bahasa Indonesia**. Unlike **general telehealth
> apps and chat-counselling marketplaces**, we **only work with STR/SIPP-verified psychologists,
> track clinical outcomes, and keep records to Indonesian medical-record standard.**

## Strategic bets

| # | Bet | If wrong |
|---|---|---|
| B1 | Verification-as-differentiator: clients will pay a premium for provable licensure once they can see the difference | We become a price-competing marketplace; margin compresses to ~15% |
| B2 | Supply-side tooling creates lock-in: psychologists stay because we run their practice, not because we send leads | Churn to whoever pays the highest split; CAC on supply never amortises |
| B3 | B2B (corporate + campus) funds the B2C flywheel, at 3–5× the ARPU and far lower CAC | Runway depends on consumer paid acquisition, which is brutal in ID |
| B4 | Measurement-based care is a wedge into insurers and BUMN, who need to justify spend | We stay a cash-pay consumer product with a low ceiling |
| B5 | Compliance-first is cheaper than compliance-later once PDP enforcement bites | We over-invest early and a fast, sloppy competitor takes the market |

Each bet has a kill/confirm test in [11-metrics.md](11-metrics.md#bet-tests).

## What we are explicitly **not** building

Saying no here is what keeps the clinical risk and the regulatory surface finite.

- **Not psychiatry, not prescribing.** No medication management. Psychiatric referral is a
  hand-off, and the hand-off protocol is in [04](04-clinical-model-and-safety.md#referral-out).
- **Not a crisis service.** We are not a suicide hotline and will never present as one. We triage,
  we escalate, we hand off to services that *are* staffed for crisis. See
  [04](04-clinical-model-and-safety.md#crisis-protocol).
- **Not an AI therapist.** AI is used for triage support, note drafting, and matching — always with
  a human psychologist accountable for every clinical judgement. See
  [ADR-0004](decisions/0004-ai-scope-and-limits.md).
- **Not anonymous, unverified peer support at launch.** Community features carry moderation and
  contagion risk disproportionate to their early value.
- **Not "konselor" supply to pad the marketplace.** The moment we admit unlicensed counsellors we
  lose B1 and become an incumbent.
- **Not BPJS integration in v1.** Enormous, slow, and it would set our price anchor at a level the
  business cannot survive on. Revisit in Phase 4.
- **Not psychometric testing for recruitment in v1** — despite real demand. It is a different
  buyer, a different compliance surface, and a distraction. Phase 3, if at all.

## Principles

1. **Clinician-accountable.** Every clinical output has a named, licensed human behind it.
2. **Least data.** Collect the minimum that clinical care and law require; see
   [07](07-technical-architecture.md#data-minimisation).
3. **Stigma-aware by default.** Discreet naming, discreet notifications, discreet billing
   descriptors. Assume the client's phone is shared with family.
4. **Works on a 3-year-old Android on 3G.** If a feature does not degrade to audio or text, it is
   not shippable.
5. **The psychologist is a customer, not inventory.** Two-sided products die from the supply side.
6. **Measure or do not claim.** No efficacy claim in marketing that our own outcome data does not
   support.

## One-line elevator pitch

> Indonesia has a few thousand licensed psychologists and 280 million people. Sinar is the platform
> that verifies them, fills their calendars, runs their practice, and proves their clients get
> better.
