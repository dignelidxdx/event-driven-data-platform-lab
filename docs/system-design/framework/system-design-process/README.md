# System Design Process

This process helps a team move from a stakeholder problem to a validated and communicable system proposal. It complements the [Delivery Framework](../delivery-framework/README.md): that framework organizes the technical solution through requirements, core entities, interfaces, data flow, high-level design, and deep dives; this process frames the design work, makes trade-offs explicit, validates risk, and prepares a stakeholder walkthrough.

Use the depth appropriate to the change. A small feature may need a short requirements note and one diagram. A high-scale or high-risk system may need workload estimates, multiple alternatives, detailed failure analysis, and review artifacts. The [System Design Document](../../artifacts-and-templates/system-design-document.md) can serve as the evolving proposal.

## Transversal inquiry guide

Use questions throughout this process to expose assumptions before they harden into design. This is an adaptable inquiry guide, not an additional stage or a checklist to complete in full. Choose questions that could change the scope, guarantees, architecture, or validation plan. Explore edge cases in proportion to uncertainty and consequence; identifying a scenario does not mean implementing it in the first release.

Start with the smallest useful validation. A proof of concept (POC) can test a high-risk assumption; an MVP can deliver a bounded user outcome and provide evidence for the next decision. Either may show that the problem has changed, the proposed solution is unnecessary, or more validation is needed. Keep the initial design simple while making important ownership, data, and interface boundaries explicit enough to evolve.

### 1. Purpose and evidence

- What problem are we solving, and for whom?
- What evidence shows that the problem exists and remains worth solving?
- Who benefits, and what outcome would demonstrate value?
- What uncertainty must be reduced before we commit to a larger solution?
- Could a focused validation or POC answer that question?

### 2. Domain, actors, and rules

- Which actors participate, and what is each trying to accomplish?
- How does the business create value, and who carries the cost, risk, or responsibility?
- Which business model, policy, or obligation changes the design?
- Which domain terms describe distinct states or commitments?
- What must be correct, fresh, explainable, or recoverable, and who owns the data and state transitions?

### 3. Journey and trust moments

- What does each actor do, including pauses, retries, backtracking, and escalation?
- At which moments does a person believe the system has acted or made a promise?
- What information must be verified at each moment?
- What failure would the person experience, and should the system wait, explain, retry, degrade, reverse, or escalate?
- What signals could reveal that the experience is failing while technical health appears normal?

### 4. Capabilities and guarantees

- What outcome must the system stand behind at each important moment?
- Who owns that outcome when several components or teams participate?
- What guarantee applies, under which conditions, and where does it stop?
- What happens when the system cannot keep the promise?
- Who owns escalation and recovery?

### 5. AI authority and evidence

- What evidenced problem would AI address, and what data may it use?
- Does AI advise, perform bounded assistance, or make an automated decision?
- What authorized evidence is required before it responds or acts?
- Which actions require deterministic validation or human approval?
- When must AI ask for clarification, stop, refuse, or escalate?
- What context and evidence must be preserved for a handoff or later review?
- How will the team detect when AI authority exceeds its intended boundary or confidence outpaces correctness?

### 6. Options and architecture

- Which options can meet the identified guarantees?
- What promise does each proposed pattern or component protect, and what new failure mode or cost does it introduce?
- What is the simplest useful starting point, and which decisions should remain flexible?
- Which architecture views make the relevant responsibilities, interactions, AI decisions, and recovery paths clear?

Use C4 views to communicate system structure. For AI-enabled or high-risk paths, an accountability overlay such as the ARCHVIEW perspectives can help examine context, capability guarantees, interactions, decision authority, and recovery. Apply only the views that clarify a real risk; ARCHVIEW is an optional method, not a required notation or software tool.

### 7. Validation and pressure

- Which assumption could invalidate the design, and what evidence would test it?
- What happens with incomplete, stale, or conflicting data; timeouts; retries; duplicates; and partial failure?
- Where do retries help, and where could they amplify damage?
- Which paths can be approximate or asynchronous, and which require stronger guarantees?
- What evidence will show that the design protects its promises under pressure?
- Which signals will tell us to learn, change, or scale the solution?

Use this guide together with the [Delivery Framework](../delivery-framework/README.md), which structures the technical solution, and the stages below, which frame and validate the design. The guide does not prescribe implementing every identified scenario; prioritize by user impact, business consequence, uncertainty, and reversibility.

## Stages

1. [Problem and scope](01-problem-and-scope.md)
2. [Requirements and workload](02-requirements-and-workload.md)
3. [Domain and data](03-domain-and-data.md)
4. [Capacity and quality attributes](04-capacity-and-quality-attributes.md)
5. [Options and trade-offs](05-options-and-trade-offs.md)
6. [High-level architecture](06-high-level-architecture.md)
7. [Deep dives](07-deep-dives.md)
8. [Validation and risk review](08-validation-and-risk-review.md)
9. [Stakeholder walkthrough](09-stakeholder-walkthrough.md)

## Supporting artifacts by stage

| Stage | Supporting methods or artifacts |
|---|---|
| Problem and scope | Requirements brief, stakeholder notes |
| Requirements and workload | System Design Document, workload assumptions, capacity estimate |
| Domain and data | Domain model, glossary, data model; DDD techniques where useful |
| Options and trade-offs | RFC for broad discussion before a decision; ADR to record a significant decision and its consequences |
| High-level architecture | C4 context and container diagrams; component diagrams when useful |
| Deep dives | API/event contracts, sequence diagrams, threat model, reliability review, database query-plan review with `EXPLAIN` |
| Validation and risk review | Prototypes, load tests, risk register, design review checklist |
| Stakeholder walkthrough | Concise design summary, diagrams, decisions, open questions |

These are optional aids, chosen to answer concrete questions. C4 is a diagramming model, ADR records a decision, RFC invites discussion, DDD offers domain modeling techniques, and `EXPLAIN` inspects a database query plan; none is a complete system-design process on its own.
