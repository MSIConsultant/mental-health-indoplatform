# 08 — Design, Localisation & Accessibility

## Design principles

1. **Discretion first.** Assume the phone is shared, the screen is visible on a commuter train, and
   a family member may pick it up. Neutral icon and name, neutral notifications, neutral billing
   descriptor, a quick-exit control, and no health content on the lock screen.
2. **Calm, not clinical.** Hospital aesthetics signal "gila" to a stigma-sensitive user. Warm,
   grounded, unhurried. Also: not so soft that institutional buyers dismiss it.
3. **One decision per screen.** Our users are frequently anxious, low-bandwidth, and one-handed on a
   phone. Cognitive load is a clinical variable, not just a UX metric.
4. **Honest about limits.** Every surface that could be mistaken for crisis support says what it is
   not, in plain Bahasa, at the top — not in a footer.
5. **Show the price, always.** Price shock at checkout is the second-biggest drop-off in
   [02](02-users-and-journeys.md). Price appears on the match card.
6. **Progress over perfection.** The user should always be able to see how far through a flow they
   are and how long it will take. "3 pertanyaan lagi, sekitar 1 menit."

## Language & tone

**Bahasa Indonesia is the primary language.** English is a secondary locale, not a source of truth —
copy is authored in Bahasa and reviewed by a clinician for clinical accuracy.

| Do | Don't |
|---|---|
| "Kamu" for younger users; "Anda" for formal/institutional surfaces — set by segment, consistently | Mix registers within one flow |
| "Cerita" / "ngobrol" for the act of talking | "Sesi terapi psikologis" everywhere |
| "Psikolog" (accurate and respected) | "Konselor", "terapis", "ahli jiwa" |
| "Butuh bantuan sekarang?" | "Apakah Anda mengalami krisis bunuh diri?" as a headline |
| Plain words: "sedih terus-menerus", "susah tidur" | DSM jargon in client-facing copy |
| Explain what a psychologist actually does | Assume the concept is understood |

**Faith sensitivity.** A large share of users will frame distress religiously and may want a
practitioner who can hold that frame. Provide a *preference* filter (faith-sensitive practice,
practitioner's own faith background where they choose to disclose) without turning the product into
religious counselling, and without making non-religious users feel othered. Neither dismiss
"perbanyak ibadah" nor endorse it as treatment.

**Regional languages.** Bahasa Indonesia is universal in writing, but emotional vocabulary is often
native — a 50-year-old in Central Java may be far more precise in Javanese. Phase 3: practitioner
language tags (Jawa, Sunda, Batak, Minang, Bugis, Bali) as a matching input first, then UI
localisation for the largest two if usage justifies it. Language matching is likely a stronger
outcome lever than UI translation.

## Localisation specifics that bite

| Item | Requirement |
|---|---|
| **Timezones** | WIB (UTC+7), WITA (UTC+8), WIT (UTC+9). Store UTC, render in the viewer's zone, always label the zone. Show both parties' zones on any shared time. |
| **Dates** | `DD/MM/YYYY`; Indonesian month names; Indonesian weekday names. |
| **Currency** | `Rp 249.000` — dot thousands separator, no decimals. |
| **Names** | Many Indonesians use a single name, or names longer than typical form fields. **Never require a surname.** One free-text `full_name` field. |
| **Addresses** | Provinsi → Kota/Kabupaten → Kecamatan → Kelurahan. Needed for emergency routing and province-scoped licensing. |
| **Phone** | `+62`, leading-zero variants, WhatsApp-first. Normalise on input. |
| **NIK** | 16 digits, encodes birthdate and region — treat as sensitive, never display in full. |
| **Holidays** | Idul Fitri, Idul Adha, Natal, Nyepi, Waisak, Imlek, cuti bersama. Scheduling and demand planning must know them; the weeks around Lebaran change both supply and demand sharply. |
| **Ramadan** | Session timing shifts (post-tarawih demand, daytime dips). Make availability easy to reshape for a month. |
| **Payments** | QRIS first — it is the default mental model now. Then VA, then e-wallet, then card. |

## Accessibility

- **WCAG 2.2 AA** as the baseline, tested, not asserted.
- Contrast ratios that survive a cheap LCD in direct sunlight.
- Full functionality at 200% zoom; no horizontal scroll.
- Touch targets ≥ 44 px; thumb-reachable primary actions.
- Screen-reader labels authored **in Bahasa**, not machine-translated.
- Captions/transcripts for video content; consider Deaf/HoH users — text-based sessions are an
  accessibility feature, not just a budget tier.
- Respect `prefers-reduced-motion`; no autoplaying video with sound.
- Readability target around a 12-year-old reading level for client-facing copy.

## Low-bandwidth and low-end device

Non-negotiable, from [03](03-product-scope.md#non-functional-requirements):

- Initial PWA payload **< 300 KB gzipped**; route-level code splitting.
- Android 8+ support; test on a genuinely low-end device, not just a throttled desktop.
- Images: AVIF/WebP, aggressive sizing, lazy loading.
- Offline shell: booked sessions, safety plan, and **crisis resources readable offline once loaded**.
- Explicit "hemat data" mode: audio-only, no avatars, no video previews.
- Show an estimated data cost for a video session before it starts.

## Design system

- Tokens for colour, type, spacing, radius, elevation. Light and dark.
- Type: a variable sans with strong Latin coverage; ≥16 px body; generous line height for
  Bahasa's longer words.
- Colour: a calm, non-clinical primary; **red reserved exclusively for crisis/safety** — never for
  errors, never for promotions. If red appears, it means safety.
- Components: the usual set, plus product-specific ones — practitioner card, slot picker
  (multi-timezone), consent block, measurement chart, risk banner, crisis sheet.
- **Crisis sheet is a system-level component** with its own visual rules: maximum contrast, no
  imagery, no commercial elements, always dismissible only by explicit action.

## Content strategy

- Psychoeducation library in Bahasa: what therapy is, what a first session looks like, how to talk
  to family about it, sleep, anxiety, exam stress, workplace burnout, grief.
- Every clinical article carries a named, licensed reviewer and a review date. Unreviewed clinical
  content does not publish.
- Content doubles as SEO for demand capture and as the between-session homework library.
- Deliberate register split: TikTok/IG for reach in the C1/C2 segments, long-form for SEO and for
  the C3 parent segment who research before they buy.

## Research practice

- Usability testing in Bahasa, with Indonesian participants, on their own devices, on their own data
  plans. Remote-moderated for outside-Java participants — otherwise every insight is a Jakarta
  insight.
- **Never test on people in active distress.** Recruit past-experience participants and clinicians
  as proxies for clinical flows; test crisis flows with clinicians and trained volunteers only.
- Compensate participants properly.
- Ethics review for anything resembling research on clinical populations.
