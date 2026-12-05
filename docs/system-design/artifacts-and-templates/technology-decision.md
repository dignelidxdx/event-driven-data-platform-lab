# Technology Decision Template

## Decision context

- Capability or component:
- Requirements that constrain the choice:
- Workload and operating environment:
- Team and delivery constraints:

## Candidates

| Candidate | Strengths for this context | Limitations and risks | Evidence or open questions |
|---|---|---|---|

## Evaluation criteria

List criteria and relative importance, such as runtime behavior, build feedback, ecosystem, security support, learning curve, hiring, maintainability, deployment, and cost.

### Impact vs. effort matrix

Use this matrix to prioritize candidate changes or architecture options after checking that each option can meet the required quality attributes. Define impact against the decision goal (for example, user value, risk reduction, reliability, or cost reduction); do not treat impact as a substitute for hard requirements. Estimate effort across implementation, migration, and ongoing operation. Keep infrastructure cost visible as a separate criterion or estimate in the candidate table.

| | Low effort | High effort |
|---|---|---|
| **High impact** | **Quick wins:** prioritize when evidence and dependencies are clear. | **Strategic investments:** plan, validate assumptions, and break into milestones. |
| **Low impact** | **Fill-ins:** do when convenient or bundle with related work. | **Defer or avoid:** reconsider unless a requirement or new evidence changes the impact. |

Place each candidate in one quadrant and record the evidence and confidence behind its impact and effort ratings. A simple score is not a decision: security, reliability, legal, or other mandatory requirements can make a low-scoring option necessary. Revisit the placement when workload, costs, team capability, or evidence changes.

## Decision and trade-offs

- Selected option:
- Why it fits:
- What is given up:
- Validation still needed:
- Review trigger:

Link the decision from the relevant System Design Document and ADR when it is consequential.
