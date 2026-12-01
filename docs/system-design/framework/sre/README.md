# SRE System Assessment Framework

> **Working draft for review:** This framework is a collaborative starting point for assessing a new or existing system from an SRE perspective. Its stages and prompts require review against the system context; they are not an approved operational standard or a substitute for the judgment of the responsible SRE and stakeholders.

## Purpose

Help an SRE reason about reliability throughout a system's lifecycle: frame user and business outcomes, assess design and operational risks, and turn evidence into owned improvements. It can be used while designing a new system, before launch, or to assess a running service. For a new system, unknown production evidence becomes a design and validation question rather than an assumed fact.

This guide complements the [Delivery Framework](../delivery-framework/README.md), which structures technical design, and the [System Design Process](../system-design-process/README.md), which frames the stakeholder problem and validates design choices. SRE practices should be adapted to the system's risks, scale, team, and constraints; they are not a mandatory maturity ladder.

## How to use the framework

Work through the six steps with the people who understand the users, product goals, architecture, data, and operations. Begin with the initial question for each step, then ask follow-ups based on the answers and evidence. Record sources and scope, distinguish facts from goals, estimates, assumptions, and unknowns, and summarize the findings before moving on. Revisit earlier steps when new evidence changes the picture.

The evaluator should identify gaps and trade-offs, not silently fill them in. Do not invent SLOs, capacity numbers, recovery objectives, or maturity ratings. A missing answer is an explicit unknown or risk to resolve with its owner. The SRE responsible for the assessment and relevant stakeholders must validate conclusions, objectives, priorities, and acceptance of risk.

Use the [SRE assessment worksheet](assessment-worksheet.md) to capture the conversation. Reuse the [reliability and metrics concepts](../../concepts/reliability-and-metrics.md), [reliability review template](../../artifacts-and-templates/reliability-review.md), and [runbook template](../../artifacts-and-templates/runbook.md) when a step needs a more detailed artifact.

## Assessment steps

1. [Understand the system and its context](01-system-context.md)
2. [Define reliability expectations and acceptable risk](02-reliability-expectations.md)
3. [Analyze architecture and failure behavior](03-architecture-and-failures.md)
4. [Assess observability and operational readiness](04-observability-and-operations.md)
5. [Evaluate change safety and operational learning](05-change-safety-and-learning.md)
6. [Prioritize and validate improvements](06-improvements-and-validation.md)

## Assessment output and review

The assessment should leave a traceable record of context, evidence, unknowns, risks, trade-offs, decisions, and owned actions. Findings are hypotheses when evidence is incomplete. The evaluator may ask follow-up questions and draft a summary, but the responsible SRE and stakeholders review and confirm the system context, SLI/SLO choices, risk acceptance, priorities, and action ownership before treating them as decisions.

## Source-informed foundations

This draft synthesizes the topics reviewed from *Site Reliability Engineering: How Google Runs Production Systems, 2nd Edition*: user-centered reliability objectives and error budgets; observability; on-call and incident management; blameless postmortems and systemic safety analysis; toil and automation; capacity, overload, and failure domains; data integrity and recovery; resilient product and platform design; and applying SRE principles to AI workloads and AI-assisted operations. It uses these as design principles, not as a claim that the book prescribes this exact six-step sequence. Example ROI figures or targets must be treated as illustrative unless supported by project evidence.

## Related material

- [Delivery Framework](../delivery-framework/README.md)
- [System Design Process](../system-design-process/README.md)
- [Assessment steps](#assessment-steps)
- [Reliability and metrics](../../concepts/reliability-and-metrics.md)
- [SRE assessment worksheet](assessment-worksheet.md)
- [Reliability review template](../../artifacts-and-templates/reliability-review.md)
- [Runbook template](../../artifacts-and-templates/runbook.md)
