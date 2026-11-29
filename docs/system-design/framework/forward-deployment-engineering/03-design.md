# 3. Design

## Purpose

Determine a solution shape that addresses the refined problem and fits the customer's technical and operating context.

## Initial activities

- Identify technical components and their responsibilities.
- Define APIs and other interfaces, data flows, and customer-system integrations.
- Include AI layers when relevant to the agreed capabilities and constraints.
- Address security and privacy as core design concerns: identity, authorization, data handling, trust boundaries, and applicable threats.
- Choose an appropriate deployment approach and account for operational ownership.
- Compare viable options and record consequential trade-offs.

## High-level solution sketch

Sketch the parts that answer the problem and constraints identified in [Refine](02-refine.md). Depending on the use case, this may include:

- the user experience and workflow, including human decisions or review;
- APIs and other interfaces to customer systems;
- technology components and their responsibilities;
- AI components only when they address a validated need, including where inputs, outputs, and human oversight sit;
- data sources, movement, storage, and ownership;
- security boundaries, identity, authorization, and sensitive-data handling;
- the deployment environment and operational owner.

This is a context-sensitive sketch, not a required fixed architecture or technology stack. Reuse the relevant [Delivery Framework](../delivery-framework/README.md) stages for deeper analysis; keep unresolved choices and assumptions visible.

### Illustrative example: ticket workflow

If discovery confirms a ticket-routing problem and stakeholders agree that automated classification is worth evaluating, a high-level sketch might show a ticketing UI, an API or event integration, ticket data with defined access controls, a classification component, a human review path for uncertain results, and the destination queue. The design would also show how corrections are captured and how the component is deployed and observed. This is one possible approach, not a recommendation for every ticketing workflow; a rules-based or manual workflow change may fit better depending on evidence and constraints.

## Questions to answer

- Which components and interfaces are needed to deliver the capabilities?
- What data enters, leaves, or persists in the solution, and who may access it?
- How will the design protect customer systems and data?
- How will the solution be deployed, operated, observed, and recovered?
- Which assumptions or risks require validation before wider implementation?

## Outputs

- A reviewed solution outline with components, interfaces, data flows, security considerations, and deployment approach.
- Decisions, trade-offs, and design risks that inform [Build](04-build.md) and [Integrate](05-integrate.md).

## Related guidance

Use the relevant stages of the [Delivery Framework](../delivery-framework/README.md)—requirements, core entities, APIs and protocols, data flow, high-level design, and deep dives—at the depth the problem needs. Record significant architectural decisions in an ADR.
