# Forward Deployment Engineering Framework

> **Working draft:** This framework organizes lessons from the Forward Deployment Engineering course into a practical customer-facing delivery lifecycle. Stage activities, practices, artifacts, and tools will be refined as course material and examples are shared.

## Purpose and scope

The framework guides an engineer working with a customer from understanding real user workflows through delivering a solution in its working context and improving it from evidence. It is intended to work across different domains, products, and solution types; begin with the customer workflow and evidence rather than assuming a particular technology or AI use case. Its eight stages are a repeatable lifecycle, not a rigid one-way checklist; stages may overlap or repeat.

It complements existing guides rather than duplicating them:

- The [Delivery Framework](../delivery-framework/README.md) gives deeper system-design guidance, especially for the **Design** stage.
- The [SRE System Assessment Framework](../sre/README.md) complements **Observe** and **Iterate** with operational assessment and reliability improvement.
- This framework carries the customer problem through design, implementation, integration, deployment, user and business outcomes, and continuous improvement.

FDE and Delivery overlap where a solution must be designed. Use the Delivery Framework for deeper technical design questions when needed, while this lifecycle keeps the customer workflow, implementation in context, adoption, outcomes, and iteration connected end to end. A design artifact or activity may serve both guides; it does not need to be repeated just to satisfy two frameworks.

## Delivery lifecycle

1. [Discovery](01-discovery.md) — understand customer and user workflows, roles, pain points, workarounds, and operating context.
2. [Refine](02-refine.md) — agree on the problem statement, requirements, constraints, solution boundaries, and success measures.
3. [Design](03-design.md) — determine components, APIs, data flows, AI layers where relevant, integrations, security, and deployment approach.
4. [Build](04-build.md) — create workflow solutions that deliver the defined capabilities.
5. [Integrate](05-integrate.md) — connect the solution with customer systems, APIs, databases, authorizations, and workflows.
6. [Deploy](06-deploy.md) - put the solution in an environment where users can use it; includes deployment selection questions and low-cost versus scalable paths.
7. [Observe](07-observe.md) — turn evidence about user behavior, errors, reliability, cost, and infrastructure into insights about outcomes.
8. [Iterate](08-iterate.md) — use feedback and evidence to plan and deliver continuous improvements.

## Reusable problem-to-solution blueprint

For a new engagement or use case, work through the following prompts before settling on an implementation. They are reusable across different solution types; the example in the [Refine](02-refine.md) and [Design](03-design.md) pages is illustrative only.

1. **Problem and users:** What workflow is involved? Who performs it, what are they trying to accomplish, and where is the observed pain?
2. **Requirements and constraints:** What must the solution do? Identify at least three material constraints when applicable, such as data access or quality, security and privacy, latency, integration limits, human review, cost, or operational ownership. Explain how each could affect success; do not add constraints just to reach a number.
3. **Measurable success:** Agree on two or three useful measures where feasible. Define what each means, its baseline or how a baseline will be established, and how it connects to a user or business outcome. Keep unknown targets explicit.
4. **High-level architecture:** Sketch only the relevant parts of the user experience and workflow, APIs or other interfaces, technology components, AI components if needed, data flows, integrations, security boundaries, and deployment approach. Mark assumptions and unresolved decisions.
5. **Validation and learning:** Identify how the design and its assumptions will be checked with users and evidence, and how post-deployment observations will inform iteration.

Use these prompts proportionally. Small or low-risk changes may need a concise written answer; uncertain or consequential work may need diagrams, a design review, or the linked Delivery Framework artifacts.

## Working principles

- Start with observed work and user needs; do not assume a requested solution is the underlying problem.
- Distinguish facts, stakeholder goals, estimates, assumptions, and unknowns.
- Treat security, privacy, and access boundaries as part of the solution design.
- Relate technical and operational signals to user and business outcomes where evidence allows.
- Choose methods and tools for their fit to the customer context; tools support the work and are not lifecycle stages.
- Leave clear ownership and enough knowledge for the customer to operate or extend the delivered outcome.

## Practices and tools

Tools will be added as the course introduces them. Each entry should explain the activity it supports, the lifecycle stage, relevant inputs and outputs, access or data considerations, and limitations or alternatives. Keep methods distinct from products.

## Learning notes

The course presents the lifecycle as Discovery, Refine, Design, Build, Integrate, Deploy, Observe, and Iterate. Stage pages are initial working outlines and should be updated as lessons add detail.

## Related material

- [fde-kit](../../../../fde-kit/README.md) — local project scaffold and deterministic contract checks that support this lifecycle.
- [System Design Process](../system-design-process/README.md)
- [Delivery Framework](../delivery-framework/README.md)
- [SRE System Assessment Framework](../sre/README.md)
- [Requirements brief template](../../artifacts-and-templates/requirements-brief.md)
- [System design document template](../../artifacts-and-templates/system-design-document.md)
