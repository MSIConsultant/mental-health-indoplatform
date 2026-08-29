# ADR-0003 — At-rest encryption with audit, not end-to-end encryption, for clinical content

**Status:** Accepted · **Date:** 2026-08 · **Deciders:** CTO, Clinical Director (designate), DPO

## Context

End-to-end encryption of therapy chat is superficially attractive and would market well to a
stigma-sensitive, privacy-anxious audience.

It also conflicts with obligations we cannot avoid:
- Medical records must be maintained, retained, and producible ([05](../05-regulatory-and-compliance.md#r5--medical-records)).
- Clinical supervision and note-quality audit require authorised access to clinical content.
- Safety review after a risk flag requires reading what was said.
- Data-subject access requests must be satisfiable.
- Risk-language detection on messages ([04](../04-clinical-model-and-safety.md#triggers)) is a
  safety control that E2EE would eliminate.

A "we can't read it" architecture is genuinely incompatible with "we are clinically accountable for
what happens here".

## Decision

**No E2EE for clinical content.** Instead:

- TLS 1.3 in transit; AES-256 at rest.
- **Envelope encryption via KMS with per-record data keys** for clinical notes, messages, intake,
  and recordings — a database dump alone does not disclose content.
- Strict RBAC/ABAC: a practitioner sees only clients in an active care relationship; non-clinical
  staff need a logged, reviewed break-glass flow.
- **Every clinical read writes an immutable audit entry with actor, resource, and purpose.**
- Recordings off by default; per-session dual consent; separate keys; short retention.
- **We state this plainly in the privacy policy** rather than implying encryption we do not have.

## Consequences

**Accepted costs**
- We cannot make an E2EE marketing claim; a competitor may (accurately or otherwise).
- Insider risk is real and must be controlled by process and audit, not by mathematics.
- Key management is now a first-class operational responsibility.

**Gained**
- Lawful record-keeping, supervision, safety review, and DSAR fulfilment all remain possible.
- Automated risk detection stays available — a safety control we judge more valuable to our users
  than E2EE would be.
- Honesty we can defend under scrutiny, rather than a claim that quietly has exceptions.

## Revisit if

A design emerges that satisfies retention, supervision, safety review and access requests while
keeping content inaccessible to us by default — for example, client-held keys with a lawful,
audited escrow. Worth revisiting; not worth blocking on.
