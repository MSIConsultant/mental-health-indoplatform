# 11 — Metrics

## North star

> **Completed care episodes with measured improvement.**

An *episode* = a client who completed ≥4 sessions with a repeat measurement. *Improvement* = a
clinically meaningful reduction on the primary instrument (threshold set by the Clinical Director,
not by growth).

Why not sessions, revenue, or MAU: each of those goes up when we do something harmful. Sessions rise
when we keep clients who should have been referred out. Revenue rises when we sell packages people
do not need. This metric only rises when someone actually gets better — and it is also the asset
that unlocks B2B and payers ([06](06-business-model.md)).

**Counter-metric, watched with equal seriousness: appropriate discharge rate.** A platform that
never graduates anyone is a subscription, not a health service.

## KPI tree

```
                 Completed care episodes with measured improvement
                                      │
        ┌─────────────────────────────┼─────────────────────────────┐
        ▼                             ▼                             ▼
    ACCESS                        ENGAGEMENT                    OUTCOME
        │                             │                             │
 screener completions          session-2 return rate         % reliable improvement
 screener → first booking      sessions per episode          % appropriate discharge
 time to first session         episode completion rate       non-response caught by S6-8
 supply liquidity              rematch rate (+ post-rematch  measurement completion rate
 geographic coverage            retention)
 subsidised share              async engagement
```

## Metrics by area

### Access
| Metric | Target (Phase 1 → 2) |
|---|---|
| Screener completions / month | 2,000 → 25,000 |
| Screener → booking conversion | ≥8% → ≥12% |
| **Time to first session** (booking → session) | ≤72h → ≤48h |
| Slot fill rate | ≥40% → ≥60% |
| Provinces with ≥3 practitioners | 5 → 15 |
| Subsidised/sponsored share of sessions | ≥10% |

### Engagement & retention
| Metric | Target |
|---|---|
| **Session-2 return rate** | ≥40% → ≥55% |
| Sessions per episode | ≥4 → ≥6 |
| Rematch requests | 10–15% (too low means people are silently churning) |
| Retention after rematch | ≥70% |
| No-show rate (client / practitioner) | <10% / <2% |
| Measurement completion at re-measure points | ≥70% |

### Outcome
| Metric | Target |
|---|---|
| Reliable improvement among completers | ≥50% |
| Deterioration rate (flagged and acted on) | tracked; 100% acted on |
| Non-response identified by session 6–8 | ≥90% of eligible cases |
| Appropriate discharge rate | tracked, reported, never optimised downward |

### Supply
| Metric | Target |
|---|---|
| Verified practitioners | 25 → 250 |
| Verification cycle time (p90) | ≤3 business days |
| Practitioner 90-day retention | ≥80% |
| Practitioner annual churn | <20% |
| Practitioner NPS | ≥40 |
| Utilisation (booked / offered hours) | ≥50% |
| % of practitioners bringing their own clients (bet B2) | ≥20% by Phase 2 |

### Safety — reported to the board every month, without exception
| Metric | Target |
|---|---|
| Risk flags raised | tracked (a fall is a warning sign, not a win) |
| **Escalation response time** | p95 ≤15 min in-hours, ≤60 min out-of-hours |
| Unacknowledged escalations past SLA | **0** |
| Clinical incidents | tracked, every one reviewed |
| Crisis-resource liveness check | 100% pass, monthly |
| Practitioners with expired credentials able to take bookings | **0** |
| Data incidents | tracked; notification clock met 100% |

### Commercial
| Metric | Target |
|---|---|
| GMV, net revenue, contribution margin | see [06](06-business-model.md) |
| Blended CAC | ≤Rp 160k |
| LTV:CAC | ≥3.0 |
| B2B: accounts, ACV, utilisation, renewal rate | Phase 2 |
| Payout accuracy / on-time rate | 100% |

## Bet tests

Each strategic bet from [00](00-vision-and-positioning.md#strategic-bets) has an explicit
confirm/kill test, with a date.

| Bet | Test | Confirm | Kill | By |
|---|---|---|---|---|
| B1 verification premium | Price A/B: verified-badge prominence vs price sensitivity | Conversion holds at a ≥15% premium over category norms | Users choose on price alone | T+9 |
| B2 supply lock-in | % of practitioners onboarding their own clients | ≥20% by Phase 2 | <5% | T+15 |
| B3 B2B funds B2C | First B2B pilot → paid conversion | ≥2 paid accounts by T+12, contribution ≥60% | No paid conversion by T+15 | T+12 |
| B4 outcomes → payers | Insurer/BUMN interest in outcome reporting | ≥2 serious conversations by T+24 | Nobody asks for outcome data | T+24 |
| B5 compliance-first | Institutional win rate attributable to residency/compliance | Compliance cited as a deciding factor in ≥50% of B2B wins | Never cited; we over-built | T+18 |

## Analytics under UU PDP

Measurement itself is regulated. The rules:

- **Self-hosted analytics in-region** (PostHog), never a US-hosted product analytics vendor
  ([07](07-technical-architecture.md#stack)).
- **Consent-gated**: analytics beyond strictly necessary operation requires consent, separately
  toggled ([05](05-regulatory-and-compliance.md#r3--personal-data-uu-pdp)).
- **Pseudonymised identifiers** in analytics; clinical content never flows into an analytics event.
- **Aggregate-only for anything shared externally**, with a k-anonymity floor (n ≥ 20). This binds
  investor updates and marketing as much as the B2B dashboard.
- **No third-party trackers, no ad-network pixels on clinical pages.** Accept the attribution
  penalty ([10](10-go-to-market.md#stigma-aware-marketing-rules)).
- Outcome research uses a separate, explicit research consent, and needs ethics review if it is
  going to be published.

## Reporting cadence

| Cadence | Audience | Content |
|---|---|---|
| Daily | Clinical ops | Escalation queue, unacknowledged flags, no-shows |
| Weekly | Leadership | Access, engagement, supply, safety, pipeline |
| Monthly | Board | Full KPI tree + **safety section first, before commercials** |
| Quarterly | Advisory Board | Outcomes, incidents, protocol changes |
| Quarterly | B2B customers | Aggregate utilisation + outcomes for their cohort |

Putting safety before commercials in the board pack is a governance choice, not a formatting one. It
determines what gets discussed when time runs short.

## Instrumentation principles

1. **Every clinical-path event is logged for audit, separately from product analytics.** Different
   retention, different access, different purpose.
2. **No dark patterns in measurement.** If a metric improves because a flow got harder to exit, it
   is a regression.
3. **Every metric has a named owner and a documented definition.** "Active user" arguments waste
   more time than they are worth.
4. **Safety metrics cannot be traded off.** They are not in the same optimisation as growth metrics,
   and they are reviewed by a different person.
