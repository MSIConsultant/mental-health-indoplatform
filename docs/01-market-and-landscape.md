# 01 — Market & Competitive Landscape

> Every number in this document is `[VERIFY]` unless it carries a citation. They are written from
> working knowledge to make the model runnable, not to be quoted. Re-source all of them from
> Riskesdas / I-NAMHS / BPS / Kemenkes before external use — see
> [99-verification-checklist.md](99-verification-checklist.md).

## Demand side

### Prevalence

| Indicator | Figure | Source |
|---|---|---|
| Population | ~280–285 M | BPS `[VERIFY]` |
| Median age | ~30 yrs | BPS `[VERIFY]` |
| Adults 15+ with *gangguan mental emosional* | ~9.8% | Riskesdas 2018 `[VERIFY]` |
| Adults 15+ with depression | ~6.1% | Riskesdas 2018 `[VERIFY]` |
| Adolescents 10–17 with a mental health problem (12-mo) | ~1 in 3 (~34.9%) | I-NAMHS 2022 `[VERIFY]` |
| Adolescents with a diagnosable disorder (12-mo) | ~5.5% | I-NAMHS 2022 `[VERIFY]` |
| Of those, share who accessed any service | ~2.6% | I-NAMHS 2022 `[VERIFY]` |

The last row is the entire thesis. The treatment gap is not ~50%, it is ~97%. This means **demand
generation, not demand capture, is the growth problem.** Ranking well for "psikolog online" wins a
share of a tiny pool. The larger opportunity is converting people who have not yet framed their
problem as clinical.

### Structural demand drivers

- **Urban young adults (18–34)** — the segment with the highest willingness to pay, highest digital
  fluency, lowest stigma sensitivity, and the mental-health vocabulary already imported from social
  media. This is the beachhead.
- **University students** — 4,000+ higher-education institutions; campus counselling units are
  chronically understaffed. Institutional budget exists, and the population is concentrated and
  reachable.
- **White-collar employees** — corporate wellbeing budgets are growing; burnout is a legitimised,
  non-stigmatised entry frame ("stres kerja" is socially safe to admit in a way "depresi" is not).
- **Parents of adolescents** — high anxiety, high willingness to pay for the *child*, even when they
  would not pay for themselves. Note: minors bring consent complexity, see
  [05](05-regulatory-and-compliance.md#minors).
- **Diaspora / remote-area workers** — sailors, mining, plantation, migrant workers. Underserved,
  employer-funded, and video-hostile (satellite/low bandwidth) — an argument for audio-first.

### Barriers, ranked by how much they cost us

1. **Stigma / fear of being found out** — mitigations: pseudonymous handles, discreet app name and
   icon, neutral notification copy, neutral payment descriptor, no family-visible billing.
2. **Price** — a private session is commonly Rp 150k–500k; median monthly wage makes weekly therapy
   unaffordable for most. Mitigations: tiered pricing, chat/async packages, subsidised slots,
   employer/campus funding.
3. **Not knowing what a psychologist does** — mitigation: content, free structured self-assessment,
   a clear "what happens in session 1" explainer.
4. **Not knowing who is real** — mitigation: our verification wedge.
5. **Language & register** — clinical Bahasa is alienating; regional-language comfort matters for
   40+ users. Mitigation: [08](08-design-and-localisation.md).

## Supply side

| Indicator | Figure |
|---|---|
| Psychiatrists (Sp.KJ) | ~1,200 nationally `[VERIFY]` |
| Ratio | ~0.4 per 100,000 vs WHO guidance ~1 per 30,000 `[VERIFY]` |
| Practising clinical psychologists | low thousands `[VERIFY]` |
| HIMPSI members | tens of thousands, incl. non-practising `[VERIFY]` |
| Geographic concentration | heavily Java + Bali + Medan `[VERIFY]` |
| Districts with no psychiatrist | roughly half `[VERIFY]` |

**Supply pipeline:** ~40+ universities run Magister Profesi Psikologi programmes `[VERIFY]`,
producing a steady flow of newly-licensed psychologists whose principal problem is *client
acquisition*, not capability. New graduates are our cheapest, most motivated supply — and they need
supervision structure, which we can provide as a product (see
[04](04-clinical-model-and-safety.md#supervision)).

**What psychologists actually complain about** (validate in discovery, [09](09-roadmap.md#phase-0)):
inconsistent bookings, no-shows without penalty, chasing payment, admin (notes, invoices, receipts),
platforms taking 30–40% and still not filling slots, being ranked next to unlicensed "konselor",
being asked to work outside their competence, and having no supervision or peer contact.

## Competitive landscape

Categories matter more than individual names — the names churn.

### A. Dedicated mental-health apps (ID)
Riliv, KALM, Bicarakan.id, Ibunda.id, Sehatmental.id, Konsulin, Rekan Cerita `[VERIFY current
status of each]`.
- **Strengths:** brand recognition with young urban users, low price points, meditation/self-help
  content, strong social presence.
- **Weaknesses:** blurred practitioner credentials (mix of psikolog, konselor, "sahabat"), no
  outcome measurement, thin clinical governance, weak records compliance.
- **Our attack:** license-only supply, published verification, measured outcomes.

### B. General telehealth super-apps
Halodoc, Alodokter, Good Doctor, KlikDokter, plus Grab/Gojek health tie-ins.
- **Strengths:** enormous distribution, pharmacy + lab + insurance integration, real capital.
- **Weaknesses:** mental health is one tab among twenty; 10-minute consult format is wrong for
  therapy; no continuity of therapist; no therapeutic alliance.
- **Our attack:** depth and continuity. Also a **partnership** target — they may prefer to
  white-label a specialist rather than build one. See [10](10-go-to-market.md#partnerships).
- **Our risk:** if one of them decides mental health is strategic, they can outspend us. Mitigation
  is B2 and B4 (tooling lock-in and outcome data), not price.

### C. Corporate wellbeing / EAP
Naluri, Intellect, Mindtera, Wellin5, plus global EAPs serving multinationals in ID `[VERIFY]`.
- **Strengths:** clean B2B motion, PEPM revenue, HR-friendly reporting.
- **Weaknesses:** often regional (SG/MY) with thin *Indonesian-licensed* clinical bench and
  Indonesian data-residency exposure under UU PDP.
- **Our attack:** "Indonesian-licensed clinicians, Indonesian data residency, Indonesian-language
  care" is a genuinely hard requirement for BUMN, banks, and regulated industries.

### D. Self-development / content-led
Satu Persen and similar — huge audiences, life-coaching framing, some psychology services attached.
- **Strengths:** demand *generation* at a cost we cannot match with paid ads.
- **Our attack:** be their clinical referral partner rather than their competitor. Content-led
  players hit a ceiling the moment a user needs actual clinical care.

### E. Offline incumbents
Biro psikologi, klinik utama, hospital psychology units, campus counselling centres, puskesmas.
- **Strengths:** trust, insurance/BPJS acceptance, face-to-face.
- **Weaknesses:** access hours, waitlists, geography, zero digital infrastructure.
- **Our attack:** be their software and their overflow channel, not their replacement. A hybrid
  offering (book an in-person biro slot through us) is a Phase 3 differentiator nobody else has.

### Positioning map

```
                     high clinical rigour
                              ▲
        hospital / RSJ  ●     │     ● SINAR (target)
        klinik utama    ●     │
                              │           ● EAP players (Naluri, Intellect)
    offline ◄─────────────────┼─────────────────► digital-first
                              │
              puskesmas ●     │   ● telehealth super-apps
                              │   ● chat-counselling apps
                              │   ● content/coaching
                              ▼
                     low clinical rigour
```

The upper-right quadrant — digitally-native *and* clinically rigorous — is empty in Indonesia. That
is the wedge.

## Market sizing (illustrative, bottom-up)

Do not treat this as a forecast. It is a structure for arguing about the forecast.

**TAM** — Indonesians 15+ with a 12-month mental health need who could conceivably pay or be paid
for:
`~200 M adults × ~10% need = ~20 M people`. At a notional Rp 1.5 M/yr of care → **~Rp 30 T**.
This number is not addressable and should never be presented alone.

**SAM** — digitally reachable, urban/peri-urban, with disposable income or an employer/campus payer:
`~20 M × ~15% = ~3 M people` → **~Rp 4.5 T**.

**SOM (Year 3)** — a defensible ambition:

| Line | Y3 assumption | Y3 GMV |
|---|---|---|
| B2C paid sessions | 25,000 active clients × 6 sessions/yr × Rp 250k | Rp 37.5 B |
| B2B EAP | 60,000 covered employees × Rp 25k PEPM × 12 | Rp 18.0 B |
| Campus | 25 institutions × Rp 150 M/yr | Rp 3.8 B |
| Practitioner SaaS | 700 psychologists × Rp 200k × 12 | Rp 1.7 B |
| **Total GMV** | | **~Rp 61 B** |
| **Net revenue** @ blended ~35% | | **~Rp 21 B (~USD 1.3 M)** |

The sensitivity that matters: **B2B is ~36% of GMV on ~5% of the CAC.** If B2B lands, the model
works at a fraction of the marketing spend. If it does not, B2C alone needs roughly 3× the client
count and a far larger paid-acquisition budget. This is bet **B3**, and it should be tested in
Phase 1, not Phase 3 — see [09](09-roadmap.md).

## Supply constraint check

25,000 active clients × 6 sessions = 150,000 sessions/yr. At ~600 billable sessions per full-time
psychologist per year, that is **~250 full-time-equivalent psychologists** — plausibly ~700
part-time practitioners. Against a national pool in the low thousands, we would need to recruit a
double-digit percentage of the country's practising clinical psychologists.

**This is the binding constraint on the whole plan, not demand.** Supply acquisition is therefore
treated as a first-class product problem, not a BD problem — see
[10](10-go-to-market.md#supply-side-acquisition) and [03](03-product-scope.md#psychologist-app).
