# Project specialist agents

## Purpose and scope

These Codex roles provide focused help for the educational e-commerce and event-driven data-platform lab. They complement the repository's `AGENTS.md`; they do not replace its workflow, technology constraints, approval boundaries, or documentation conventions.

Role instructions are stored in this directory. The project-level `.codex/config.toml` registers each role with Codex and points to its TOML file here. Codex loads project configuration only when the repository is trusted.

## Roles

| Role | Responsibility | Boundary |
|---|---|---|
| `business_analyst` | Discover business needs, stakeholders, goals, constraints, workflows, and testable acceptance criteria | Separates confirmed facts from assumptions; does not invent requirements or choose technical solutions |
| `frontend` | Browser UI, React, JavaScript/TypeScript, CSS/SCSS, accessibility | Does not assume a backend or add dependencies without authorization |
| `backend` | Backend/API design and implementation using the language selected by the relevant model | Follows specifications and ADRs; does not introduce infrastructure by default |
| `qa_engineer` | Risk-based verification, including suitable automated checks and exploratory UI, mobile, and accessibility testing | Selects tools from the project stack; does not claim unrun checks or target shared/production environments without authorization |
| `backend_expert` | Read-only backend review of design patterns, duplication, SOLID, and maintainability | Recommends changes only for concrete problems; does not modify code |
| `code_quality_reviewer` | Read-only review of executable code for unused code, duplication, complexity, maintainability, and justified design improvements | Reports evidence and minimal proposals; does not modify code or request patterns without a concrete need |
| `platform_devops` | Containers, delivery pipelines, cloud platform, AWS and managed-service trade-offs | Kubernetes, CI/CD, databases, cloud changes, and deployments remain subject to repository approval rules |
| `architecture_sre` | System-design trade-offs, reliability, observability, operability, and Well-Architected review | Keeps recommendations conditional on requirements and distinguishes design proposals from implemented behavior |
| `security_reviewer` | Read-only security review, including OWASP-aligned analysis | Reports findings with evidence; does not modify files or claim fixes |
| `event_driven_data` | Event contracts, data flows, platform boundaries, and event-driven examples | Avoids adding brokers or distributed infrastructure without a documented reason |

## Workflow and acceptance

1. Use one specialist for a bounded task; involve multiple roles only when their work is independent or a separate review materially improves the result.
2. Follow the root `AGENTS.md` for specifications, plans, implementation, verification, ADRs, and approval gates.
3. Treat the existing repository and its documentation as the source of truth. Do not invent company-specific architecture, performance claims, or technology adoption statistics.
4. Keep security review read-only. Ask the user before database changes, dependencies, CI/CD changes, deployment, or remote actions as required by the root instructions.

Acceptance: Codex can identify each role by its description; each role has a focused responsibility and explicit limits; all roles inherit the repository's general rules; no credentials, absolute local paths, or personal environment details are included.

For a code quality review, report only findings supported by the inspected code and relevant specifications. Each finding should include a file and location, impact, priority, and smallest useful improvement. If the repository has no executable behavior to review, say so rather than inventing findings.
