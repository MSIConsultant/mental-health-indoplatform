# ADR-0004 — AI assists clinicians; it never delivers clinical output to a client

**Status:** Accepted · **Date:** 2026-08 · **Deciders:** Founder, CTO, Clinical Director (designate)

## Context

An "AI therapist" would relieve the supply constraint that is our largest risk (R2) and is what
investors will ask about. It is also, in our judgement:

- Clinically unsafe for the population we serve, whose highest-risk segment is adolescents.
- Arguably a claim to practise psychology, which UU 23/2022 reserves to licensed humans `[VERIFY]`.
- Directly contrary to the positioning in [00](../00-vision-and-positioning.md) — we are selling
  *verified human clinical accountability*.

Meanwhile there are genuinely valuable, low-risk AI applications: reducing the documentation burden
that practitioners cite as their main complaint, and catching risk language a human might miss.

## Decision

AI is used **only** to assist licensed humans, never to substitute for them.

**Permitted**
| Use | Guardrail |
|---|---|
| Risk-language detection in messages | High recall by design; over-triggering is acceptable; **never** auto-closes a flag; every hit is human-reviewed |
| Clinical note drafting | Drafted from a *clinician-authored* summary; clinician edits and signs; the signed note is the clinician's |
| Match-explanation copy | Ranking stays rules-based and auditable |
| Psychoeducation drafting | Named clinician reviews before publication |
| Triage suggestion (Phase 3) | Shown to the clinician only, labelled as advisory, never to the client |

**Prohibited, without exception**
- Autonomous therapeutic conversation with a client.
- Diagnosis, or any output framed as a diagnosis.
- Any unreviewed AI-generated clinical content reaching a client.
- Ranking or triage that a human cannot inspect and explain.
- Sending identifiable clinical text to a model hosted outside Indonesia.

**Data handling.** De-identified input only; in-region self-hosted models preferred; any external
provider requires a DPA, a documented transfer assessment, and a contractual no-training term.

**Change control.** Any AI change on a clinical path requires Clinical Director approval and a
documented evaluation against a held-out set before it ships. AI changes ride behind feature flags
with the Clinical Director as flag approver.

## Consequences

**Accepted costs**
- No AI-scale answer to the supply constraint; supply stays a human recruitment problem.
- We will look conservative next to competitors shipping AI chat companions.
- Marketing gives up a currently fashionable claim.

**Gained**
- Clinical risk stays bounded and attributable.
- Regulatory position stays clean.
- Documentation burden — the practitioners' top complaint — is genuinely reduced, which supports
  bet B2.
- Our differentiation strengthens as the category fills with AI companions: "a real, licensed
  Indonesian psychologist" becomes scarcer and more valuable.

## Revisit if

Indonesian regulators establish a framework for AI in mental health care, **and** an evidence base
emerges for a specific bounded use (e.g. guided self-help for mild presentations with clinician
oversight). Even then: bounded indication, clinician oversight, explicit consent, published
evaluation. Never as an unsupervised substitute.
