# 2. Refine

## Purpose

Turn discovery into a shared, bounded problem statement and agree what a useful outcome means before committing to a solution.

## Initial activities

- Define and review the problem statement with relevant stakeholders.
- Clarify requirements, priorities, constraints, assumptions, and non-goals.
- Bound the candidate solution and identify dependencies and risks.
- Define success measures tied to user or business outcomes where they can be established.
- Record unknown measures as questions; do not invent targets.

## Reusable prompts

- **Problem and users:** Which user workflow is affected, who is involved, what outcome do they need, and what evidence shows where the pain occurs?
- **Requirements:** What capabilities and quality attributes must the solution provide? What is out of scope?
- **Constraints:** Identify at least three material constraints when applicable. For each, state how it could affect solution feasibility or success. Candidate areas include data availability or quality, security and privacy, latency, integration boundaries, human review, cost, and ownership; select only those relevant to the case.
- **Success measures:** Choose two or three useful measures where feasible. State the definition, baseline or baseline plan, and connection to the desired user or business outcome. Do not invent numerical targets.

## Illustrative example

Suppose a service team receives support tickets and asks for an AI system to interpret them. Treat that request as a hypothesis, not the agreed problem. Discovery and Refine should first establish who handles the tickets, what “interpret” means in the workflow, which decisions or outcomes matter, and what evidence shows the current problem. Potential constraints might include sensitive ticket content, inconsistent historical labels, and a requirement for human review before a response is sent; validate whether these apply. Possible measures could include time to route a ticket, routing accuracy against an agreed review method, and the share of tickets requiring correction. Define baselines and targets with stakeholders before treating these as commitments.

## Questions to answer

- Which problem will this effort address, for whom, and why now?
- What capabilities are needed, and what is explicitly out of scope?
- What technical, operational, security, privacy, or organizational constraints apply?
- How will stakeholders recognize success, and what evidence can be collected?
- What assumptions or decisions must be validated during delivery?

## Outputs

- An agreed problem statement and bounded scope.
- Requirements, constraints, assumptions, risks, and open questions.
- Success measures or a plan to establish them.
- Inputs to [Design](03-design.md).

## Related guidance

Use the [requirements brief template](../../artifacts-and-templates/requirements-brief.md) where a written brief is useful. The [Delivery Framework requirements stage](../delivery-framework/01-requirements.md) provides additional system-design guidance.
