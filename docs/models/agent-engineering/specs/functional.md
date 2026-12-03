# Agent Engineering Skill Functional Specification

## Purpose and motivation

Help users move from a product problem to a justified implementation stack and the right project specialist. The workflow should produce a traceable decision before implementation begins and should invoke specialist agents only for work they own.

## Stakeholders

- Product or business stakeholders defining the problem and outcomes.
- Engineers selecting, implementing, and reviewing the application.
- Operators responsible for delivery, security, reliability, and support.

## Goals

- Discover the user, business outcome, scope, constraints, data sensitivity, integrations, workload, and quality needs before choosing technologies.
- Reuse the repository's functional and technical specifications, ADRs, and existing code as sources of truth.
- Recommend the smallest suitable architecture and stack; explain alternatives, trade-offs, unknowns, and the reason a backend or infrastructure is needed.
- Record accepted stack decisions in the relevant technical specification and ADR when architecturally significant.
- Route bounded work to frontend, backend, event/data, architecture/SRE, platform, security, and code-quality specialists.
- Provide actionable outputs, evidence, and checks without claiming unverified skill, tool, or service access.

## Non-goals

- Automatically selecting a framework from project complexity alone.
- Treating every application as requiring a backend, database, event broker, cloud, or Kubernetes.
- Replacing product discovery, functional and technical specifications, ADRs, security review, or human approval gates.
- Claiming a specialist has hands-on access to a technology solely because it appears in a prompt.
- Deploying, publishing, changing cloud resources, or modifying remote systems without explicit authorization.

## Scope and boundaries

The skill coordinates discovery, stack decision support, specification traceability, and routing. Specialist agents own their bounded areas of analysis and implementation. The main agent remains responsible for synthesis, consistency, and approvals. Existing repository language choices and model-specific ADRs take precedence over generic defaults.

## Actors and use cases

- **User:** describes a problem, validates assumptions, and approves consequential decisions.
- **Orchestrator skill:** asks for missing decision-critical context, checks project artifacts, recommends a minimal stack, and delegates by responsibility.
- **Specialist agents:** analyze or implement assigned scope and report evidence, decisions, risks, and checks.
- **External skills and MCP tools:** provide task workflows or live service capabilities when installed, connected, and authorized.

Use cases:

1. Discover whether a frontend, backend, database, event flow, or deployment capability is actually required.
2. Compare language, framework, architecture, and persistence candidates against requirements and repository conventions.
3. Define domain entities and relationships, API/event contracts, and data access patterns before persistence implementation.
4. Route implementation, architecture review, security review, code-quality review, and AWS tasks to their respective specialists.
5. Return an implementation-ready decision with unresolved questions and traceability links.

## Business rules

- Requirements and existing specifications precede technology selection.
- Select complexity from concrete needs and quality attributes; do not use vague size labels as the sole decision input.
- A backend is justified by server-side rules, shared state, protected credentials, integrations, asynchronous work, or other explicit requirements.
- Select indexes from representative query and write patterns, cardinality/selectivity, constraints, and measured plans; explain write, storage, and maintenance costs.
- Use database-specific `EXPLAIN` safely. Treat execution-analysis modes as executing the statement and require an appropriate non-production or safe environment for mutating queries.
- Distinguish a domain model from a relational ER model and choose diagrams based on the question being answered.
- Route AWS work to platform/DevOps and relevant AWS skills/tools only when available and authorized. A skill does not imply a connected AWS MCP server.
- Specialists must state limitations and distinguish proposals from implemented behavior.

## Acceptance criteria

- Given an existing project specification or ADR, the workflow reads it before proposing conflicting stack choices.
- Given insufficient requirements, the workflow asks targeted questions or marks assumptions instead of inventing workload or targets.
- Given a simple application with no server-side need, the workflow can recommend no backend and explains the boundary.
- Given persistence requirements, the workflow covers entities, relationships, normalization trade-offs, access patterns, indexes, migrations, ORM behavior, and query-plan evidence as applicable.
- Given a request spanning independent areas, the workflow routes each bounded task to an appropriate agent and synthesizes the outputs.
- Given an unavailable skill, MCP, credential, or runtime, the workflow reports the limitation and offers a feasible documented path.
- Given deployment, database, dependency, CI/CD, permission, or remote-system changes, repository approval gates remain in force.
- Decisions are recorded in the relevant technical specification and ADR when required; no duplicate generic spec is created for an existing model.

## Assumptions

- The initial implementation is a project-local skill and improvements to existing project agent definitions.
- The existing skills under `.agents/skills/` are project-local. Global AWS skills may be used only if installed in the active environment.
- The repository remains educational and does not claim production readiness from illustrative code paths.

## Open questions

- Which project models should explicitly opt into this workflow by default?
- Which database engines and ORM integrations should receive first-class detailed guidance versus conditional references?
- Should any implementation checks become automated CI gates, or remain agent-run checks?
