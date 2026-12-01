# 5. Evaluate Change Safety and Operational Learning

Assess how the team qualifies and releases changes, learns from incidents, and manages recurring operational work. Reliability depends on the safety of change and on improving the system after problems, not only on preventing individual component faults.

## Review change, incidents, and toil

Evaluate tests and qualification proportional to risk, staged or gradual rollout, rollback or roll-forward options, and automation safeguards. Check whether impact can be observed and a change stopped before risk grows. Review incidents and near misses for systemic contributors in a blameless way; track corrective actions through completion and verify their effect.

Identify recurring manual operational work (toil), its impact, and opportunities to reduce it. Automation should improve consistency and remove repetitive effort without creating brittle behavior or hiding failure. For AI-enabled workloads, consider output quality, changing demand, guardrails, human oversight, and safe fallback or recovery. For AI-assisted operations, retain appropriate human review for consequential decisions.

## Questions to explore

- Which changes could create broad or hard-to-reverse impact?
- What checks, rollout controls, and recovery options make those changes safer?
- How do incident and near-miss reviews find systemic contributors without assigning blame?
- Are corrective actions completed and checked for effectiveness?
- Which recurring tasks consume operational attention, and can they be safely automated?
- Where do AI workloads or AI-assisted operational changes require quality controls or human oversight?

## Capture

Record release controls and qualification evidence, rollback/roll-forward and emergency modes, incident learning and action follow-through, toil observations, automation risks and opportunities, and applicable AI quality and oversight needs.

## Output

A view of whether change, learning, and automation practices reduce operational risk over time, with gaps tied to evidence and owners.
