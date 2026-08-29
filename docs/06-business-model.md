# 06 — Business Model & Unit Economics

All figures are **illustrative planning assumptions** in IDR, not forecasts. The purpose is to show
which levers matter, and at what point the model breaks.

## Revenue lines

| # | Line | Unit | Phase | Notes |
|---|---|---|---|---|
| R1 | B2C sessions (marketplace take) | per session | 1 | Core; highest CAC |
| R2 | B2C packages / subscription | per month | 1 | Improves retention + cash cycle |
| R3 | B2B EAP | PEPM | 2 | Best margin, lowest CAC — bet B3 |
| R4 | Campus / institutional | annual contract | 2 | Long sales cycle, sticky |
| R5 | Practitioner SaaS | per practitioner/month | 2 | Bet B2; the retention moat |
| R6 | Bring-your-own-client processing | reduced take | 2 | Converts competitors' supply |
| R7 | Assessment & psychoeducation for corporates | per engagement | 3 | Cash generative, distracting |
| R8 | Insurer / payer partnerships | per covered life | 4 | Requires R11 outcome evidence |

## B2C pricing

Anchored to the existing private market (~Rp 150k–500k per session) and to what our personas can
absorb ([02](02-users-and-journeys.md)).

| Tier | Format | Price to client | Practitioner receives | Take |
|---|---|---|---|---|
| **Async** | Messaging pack, 1 reply/working day, 7 days | Rp 149k | Rp 105k | 30% |
| **Standard** | 50-min video/audio/chat, early-career psikolog | Rp 249k | Rp 174k | 30% |
| **Senior** | 50-min, 5+ yrs or specialist | Rp 399k | Rp 291k | 27% |
| **Package ×4** | 4 standard sessions | Rp 899k (‑10%) | Rp 174k/session | ~22% |
| **Subsidised** | Means-tested / campus-referred | Rp 0–75k | Full standard rate | negative — funded from R3/R4 |

Design notes:
- **Take rate declines as practitioner tenure and volume rise.** This is deliberate: it makes
  staying more valuable than leaving, and it is the economic expression of bet B2.
- **Bring-your-own-client take is 8–10%** (payment + tooling only). We would rather earn 8% of a
  session we did not source than 0%.
- **Subsidised slots are a real cost line, not marketing.** Budget them explicitly; they are also
  the strongest B2B and PR asset we have.

## B2B pricing

| Product | Unit | Indicative | Includes |
|---|---|---|---|
| **EAP Essential** | PEPM | Rp 15–25k | Screener, self-help, 2 sessions/employee/yr, aggregate dashboard |
| **EAP Plus** | PEPM | Rp 35–50k | 6 sessions/yr, manager training, crisis support, quarterly review |
| **Campus** | per student/yr | Rp 30–60k | Student access, campus-counsellor tooling, cohort reporting |
| **Overflow** | per session | Rp 300–450k | For institutions with their own counsellors, buying surge capacity |

Typical EAP utilisation runs low single digits to ~10% of covered lives per year `[VERIFY against
ID benchmarks]`. **Underwriting risk is real**: price EAP Plus assuming utilisation *above* the
benchmark, because a platform that markets itself well inside a client account drives utilisation up
— our own success is the thing that breaks the pricing.

## Money flow

```
Client pays ──► PSP (Xendit/Midtrans) ──► Platform escrow account
                                              │
                     session completed + 48h dispute window
                                              │
                    ┌─────────────────────────┴──────────────────────┐
                    ▼                                                ▼
        Practitioner payout (weekly, fixed day)            Platform revenue
        less PPh withholding + payout fee                  (take rate)
```

- **Escrow-style hold** protects the client on no-show and protects us on chargebacks.
- **Payout cadence: weekly, on a published fixed day.** Predictability is a retention feature.
- Practitioner sees projected earnings and the exact payout date from the moment a session is booked.
- Disputes: 48-hour window, ops-adjudicated, with a published policy. Refund policy is generous by
  design early on — the cost is small next to the trust.

Payment providers: **Xendit or Midtrans** for collection (QRIS, VA, e-wallets, cards) and
disbursement. We are **not** a payment institution and will not hold funds in a way that requires a
Bank Indonesia PJP licence — confirm the escrow structure with counsel (see
[13](13-open-questions.md)).

## Tax  `[VERIFY every line with an Indonesian tax advisor]`

| Item | Treatment | Consequence |
|---|---|---|
| **PPN (VAT)** | Applies to our service fee; healthcare services have exemptions whose scope for psychological services is unclear `[VERIFY]` | Determines whether we quote prices VAT-inclusive and whether "marketplace" vs "principal" is better |
| **Marketplace vs principal** | If we are the principal, the *whole* session price may be our revenue and possibly VATable; as a marketplace agent, only the commission | Materially changes gross revenue optics and tax exposure — settle before the first invoice |
| **PPh 21** | Withholding on payments to individual practitioners; a norm-based deemed-profit calculation may apply to independent professionals `[VERIFY]` | We must withhold, remit, and issue *bukti potong* — build it into payouts from day one |
| **PPh 23** | If a practitioner invoices via a company | Different withholding path |
| **e-Faktur / e-Bupot** | Required documentation | Integrate or handle in finance ops |
| **NPWP collection** | Higher withholding without an NPWP `[VERIFY]` | Collect at onboarding; explain plainly, it is a common practitioner grievance |

**Retrofitting withholding is painful and damages practitioner trust.** Build it in Phase 1.

## Unit economics — B2C (illustrative)

Per standard session at Rp 249k:

| Line | Amount |
|---|---|
| Gross booking value | 249,000 |
| Practitioner fee | (174,300) |
| Payment processing ~2.0% | (4,980) |
| Video/infra per session | (2,500) |
| Support allocation | (3,000) |
| **Contribution per session** | **≈ 64,220 (~26%)** |

Per client cohort:

| Metric | Assumption |
|---|---|
| Sessions per client per year | 6 |
| Annual contribution per client | ~Rp 385,000 |
| Retention into Y2 | 25% |
| **LTV (2-yr, undiscounted)** | **~Rp 480,000** |
| Blended CAC target | ≤ Rp 160,000 |
| **LTV:CAC** | **~3.0** |

**This is tight.** Rp 160k CAC on paid social in a category where you cannot use behavioural
targeting on health interests is optimistic. Two consequences:

1. **B2C paid acquisition alone does not clear the bar.** The model needs organic/content/referral
   to carry a majority of B2C volume, or B2B to carry the P&L.
2. **Sessions-per-client is the most sensitive variable.** Moving 6 → 8 sessions raises LTV ~33%
   with no CAC increase. That is a *clinical* and *product* problem (rematch guarantee,
   measurement, between-session engagement), which is why those features are MVP, not nice-to-have.

## Unit economics — B2B (illustrative)

1,000-employee client on EAP Essential at Rp 20k PEPM:

| Line | Amount |
|---|---|
| Annual contract value | Rp 240,000,000 |
| Utilisation 8% → 80 employees × 2 sessions = 160 sessions | |
| Practitioner cost @ Rp 174,300 | (Rp 27,888,000) |
| Account management + reporting | (Rp 30,000,000) |
| Infra + support | (Rp 8,000,000) |
| **Contribution** | **≈ Rp 174,000,000 (~72%)** |
| Sales cost per account (amortised) | ~Rp 60,000,000 |
| **Y1 net** | **≈ Rp 114,000,000** |

One mid-size corporate ≈ 300 B2C clients of contribution, at a fraction of the acquisition effort.
**Hence bet B3, and hence the recommendation in [09](09-roadmap.md) to pull the first B2B pilot
forward into Phase 1** rather than waiting for Phase 2.

Sensitivity: at 20% utilisation contribution falls to ~Rp 130 M — still good. At 40% (a
well-marketed account with a real need) it approaches break-even. **Cap sessions per employee
contractually** and price the overage.

## Cost structure (steady state, indicative)

| Category | Share of net revenue |
|---|---|
| Clinical operations (Clinical Director, on-call, supervision, ops) | 20–25% |
| Engineering & product | 25–30% |
| Sales & marketing | 20–30% |
| Infrastructure & vendors | 5–8% |
| Compliance, legal, insurance | 5–8% |
| G&A | 8–10% |

Two lines that are unusually high versus a generic marketplace, and should stay that way: **clinical
operations** and **compliance**. They are the product.

## Funding shape (indicative)

| Stage | Amount | Buys | Milestone to raise the next round |
|---|---|---|---|
| Pre-seed | USD 300–500k | Phase 0 + 1: compliance, clinical setup, MVP, pilot | 500 completed sessions, ≥40% session-2 return, 2 B2B LOIs |
| Seed | USD 2–3 M | Phase 2: supply to ~250, B2B motion, mobile apps | Rp 1.5 B+ ARR, positive contribution, outcome data on ≥1,000 clients |
| Series A | USD 8–12 M | National coverage, insurer conversations | Multi-region supply, defensible outcome evidence |

## What makes this defensible

Ranked by durability, because the first two are weak and the last two are strong:

1. Brand/trust — real but purchasable.
2. Supply liquidity — real but poachable.
3. **Practice-management lock-in** (B2) — a psychologist running their whole practice on us,
   including their private clients, does not casually switch.
4. **Compliance + institutional relationships** — a signed BUMN or university, with data residency
   and audit history, is a two-year moat against a faster, sloppier entrant.
5. **Outcome dataset** — the only asset that compounds and the only one that unlocks payers.
