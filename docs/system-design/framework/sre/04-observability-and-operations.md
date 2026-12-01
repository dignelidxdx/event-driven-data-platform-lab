# 4. Assess Observability and Operational Readiness

Determine whether the team can understand user-impacting behavior and system state well enough to detect, diagnose, and act. Instrumentation should support decisions and response; dashboards alone do not demonstrate operational readiness.

## Assess signals and response capability

Review metrics, logs, traces, profiling, and other signals for user relevance, context, coverage, cost, and privacy. Check whether alerts are actionable, tied to symptoms or user impact, and routed to a responsible owner. Assess diagnostic access and whether responders can correlate signals across critical dependencies.

Review on-call readiness, sustainable rotations, incident roles, escalation, communication, runbooks, and recovery procedures. Consider whether incident simulations and restore exercises expose gaps before a real incident.

## Questions to explore

- If a critical journey degraded now, how would the team detect and diagnose it?
- Which signals show user impact, and what important context or coverage is missing?
- Do alerts prompt a clear action and reach an accountable team?
- Can responders access the evidence, systems, and permissions they need?
- Are incident roles, escalation, and communication clear under pressure?
- Are runbooks and recovery paths current, exercised, and sustainable for on-call staff?

## Capture

Record signals and gaps, alert routing and owners, diagnostic context, incident roles and escalation, runbooks, exercise evidence, and operational readiness risks.

## Output

An evidence-based view of detection and response readiness, including concrete gaps that could delay restoration or increase impact.
