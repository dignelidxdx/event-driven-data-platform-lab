# SRE System Assessment Framework

> **Working draft:** This outline is a starting point for collaborative development. Refine its stages and terminology using the source excerpts shared for this project. It is not a complete operating standard.

## Purpose

Provide a practical way to understand and assess a system from a Site Reliability Engineering (SRE) perspective: how users experience it, how it behaves in production, how failures are detected and handled, and how operational evidence guides reliability improvements.

## Scope and boundaries

This framework focuses on reading and improving an operating system. It complements, rather than replaces, the design-oriented guides:

- The [Delivery Framework](../delivery-framework/README.md) guides the technical design from requirements through deep dives.
- The [System Design Process](../system-design-process/README.md) frames the stakeholder problem, compares design options, validates risks, and communicates a proposal.
- This SRE framework starts from the system and its operational evidence, then guides assessment and improvement.

Reuse existing explanations and artifacts instead of repeating them. In particular, refer to [reliability and metrics](../../concepts/reliability-and-metrics.md), the [reliability review](../../artifacts-and-templates/reliability-review.md), and the [runbook template](../../artifacts-and-templates/runbook.md). Add a new artifact only when the SRE workflow reveals a distinct need.

## Initial workflow outline

These stages are provisional prompts for assessing a system. Their order and contents will evolve as we review source material and apply the framework to examples.

1. **Understand users and critical journeys** — identify who depends on the system, which outcomes matter, and where service boundaries begin and end.
2. **Map the running system** — trace request and data paths, dependencies, ownership, and operational boundaries using available diagrams and evidence.
3. **Read service behavior** — identify observable signals and define relevant SLIs from user-visible outcomes. Use actual evidence where available; mark missing data and assumptions.
4. **Assess reliability objectives** — review existing SLOs, alert thresholds, and error-budget policies if the service uses them. Do not invent targets; surface unclear ownership or definitions.
5. **Examine detection and response** — assess whether telemetry and alerts support diagnosis and action, and whether runbooks, escalation, and recovery procedures are usable.
6. **Trace failure and recovery behavior** — follow important dependency and component failures through impact, containment, data safety, restoration, and verification.
7. **Learn from operations** — use incident records, changes, recurring work, and operational toil to identify risks and improvement opportunities.
8. **Prioritize reliability work** — connect proposed actions to user impact and evidence, assign ownership, and define how improvement will be verified.

The stages are not a mandatory checklist. Select the depth according to system criticality, available evidence, and the question being investigated.

## Guiding principle: Start small, prove value, scale smart

Apply the framework incrementally:

- **Start small:** choose one service, critical user journey, or operational risk with a clear boundary. Establish what is known and what remains uncertain before expanding the assessment.
- **Prove value:** connect the assessment to a user or operational outcome. Use available service indicators, incidents, recovery evidence, or toil observations to show whether an action helps. Treat missing or weak evidence as a finding, not as proof of reliability.
- **Scale smart:** expand practices that have demonstrated value, adapting them to each service's criticality, architecture, ownership, and evidence. Reuse useful definitions and tools, but avoid imposing identical objectives or processes where the context differs.

This principle guides how to adopt the framework; it does not add mandatory stages or justify numerical targets without evidence and agreement.

## Working principles

- Start from user impact and observed behavior, not infrastructure inventory alone.
- Separate measured facts, stakeholder objectives, estimates, and unknowns.
- Treat metrics as evidence only when their definitions, scope, time window, and data source are clear.
- Connect alerts and runbooks to decisions or actions; dashboards alone do not demonstrate readiness.
- Prefer specific, testable reliability improvements over unsupported claims or generic best-practice lists.
- Keep recommendations conditional on the service context, team ownership, and available evidence.

## Open questions for development

- What system boundaries and operating context should the initial assessment establish?
- Which signals and operational records should be considered when direct production access is unavailable?
- How should the framework handle services without agreed SLOs or reliable telemetry?
- Which incident learning and toil concepts from the source guide belong in the core workflow?
- What worked example should be used to validate the stages without implying a real company's internal design?

## Related material

- [Reliability and metrics](../../concepts/reliability-and-metrics.md)
- [Reliability review template](../../artifacts-and-templates/reliability-review.md)
- [Runbook template](../../artifacts-and-templates/runbook.md)
