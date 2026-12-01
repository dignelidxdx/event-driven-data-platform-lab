# SRE System Assessment Worksheet

Use this worksheet with the [SRE System Assessment Framework](README.md). Tailor the detail to the system's risk and the evidence available. Duplicate the step sections when assessing multiple services or critical journeys.

## Assessment record

- System or service:
- Assessment scope and date:
- Assessment participants and decision owners:
- Lifecycle: proposed / in design / pre-production / operating:
- Critical user journey in scope:
- Evidence reviewed and time range:

For every statement, label it as a measured fact, stakeholder objective, estimate, assumption, or unknown. Include the source and scope of evidence where applicable.

## Step 1 — Understand the system, its users, and its context

- User or business outcome:
- Users, stakeholders, and owners:
- Critical journeys and impact of failure:
- System boundary and important dependencies:
- Workload evidence, source, time range, and conditions:
- Constraints:
- Assumptions and unknowns:
- Follow-up questions:
- Step summary confirmed by the responsible SRE:

## Step 2 — Define reliability expectations and acceptable risk

- Candidate SLIs and event definitions:
- Existing stakeholder-approved SLOs and owners, or undecided items:
- Measurement windows, data source, and gaps:
- Error-budget policy, if adopted:
- User impact and reliability trade-offs:
- Risks and uncertainty:
- Follow-up questions:
- Step summary confirmed by the responsible SRE and stakeholders:

## Step 3 — Analyze architecture, dependencies, and failure behavior

- Critical paths, components, and dependencies:
- Failure scenario and user/data impact:
- Detection, containment, and degradation behavior:
- Capacity and overload concerns:
- Data integrity, security, retention, backup, restore, and replay:
- Recovery objectives and owners, if agreed:
- Evidence or exercises reviewed:
- Follow-up questions:
- Step summary confirmed by the responsible SRE and relevant owners:

## Step 4 — Assess observability and operational readiness

- User-impact signals and coverage gaps:
- Actionable alerts, routing, and owners:
- Diagnostic context and access:
- Incident roles, escalation, and on-call readiness:
- Runbooks and recovery procedures:
- Exercise results and sustainability concerns:
- Follow-up questions:
- Step summary confirmed by the responsible SRE and operations owners:

## Step 5 — Evaluate change safety, learning, and toil

- Risky changes and qualification checks:
- Rollout, rollback, roll-forward, and emergency controls:
- Incident and near-miss learning:
- Corrective actions and closure evidence:
- Repetitive manual work and automation opportunities/risks:
- AI workload or AI-assisted operation concerns, if applicable:
- Follow-up questions:
- Step summary confirmed by the responsible SRE and delivery owners:

## Step 6 — Prioritize and validate reliability improvements

| Priority | Finding and evidence | User impact / uncertainty | Proposed action | Owner | Expected outcome and validation | Follow-up |
|---|---|---|---|---|---|---|
| | | | | | | |

- Accepted risks and decision owners:
- Deferred work and rationale:
- Reassessment trigger:
- Final summary reviewed by:

## Review before treating the assessment as a decision

- [ ] Unknowns remain visible; no objectives, measurements, or capacity figures were invented.
- [ ] Evidence has a source and relevant scope or time range.
- [ ] Risks and trade-offs are linked to user or data impact.
- [ ] Each action has an owner and a way to validate its outcome.
- [ ] The responsible SRE and relevant stakeholders confirmed the conclusions and accepted risks.
