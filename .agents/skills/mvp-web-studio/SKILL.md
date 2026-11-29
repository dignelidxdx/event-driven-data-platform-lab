---
name: mvp-web-studio
description: "Trigger: web MVP, build an app, React prototype, landing page, evaluate web or mobile. Discover requirements and create a usable, product-aligned frontend MVP."
license: Apache-2.0
metadata:
  author: "project-maintainers"
  version: "1.0"
---

# MVP Web Studio

## Activation Contract

Use when the user wants to shape or implement a browser-first MVP, prototype, or product website. Converse in the user's language; write project artifacts and public identifiers in English unless the product specifies otherwise. This skill governs discovery and delivery; it does not assume a backend.

## Hard Rules

- Inspect the target repository, existing application, `AGENTS.md`, and supplied references before recommending a stack or editing files. Preserve user changes and project conventions.
- Follow the workflow and stages in [the MVP playbook](references/mvp-playbook.md), grounded in this repository's Delivery Framework and System Design Process.
- Start with the business, audience, problem, primary journey, outcome, scope, constraints, and success evidence. Ask concise, prioritized questions only for decisions that materially affect the solution; batch related questions and accept unknowns as explicit assumptions.
- Decide web, mobile, or responsive web from user context and capabilities needed. Explain the recommendation and trade-offs before implementation when the choice changes the project direction.
- Recommend a minimal stack from repository evidence and requirements. Prefer the existing stack. For a new client-only React app, consider Vite + React + TypeScript; use a larger framework only when rendering, routing, SEO, or server needs justify it. Do not add dependencies without authorization.
- Request two example URLs/screenshots when available, and palette/brand assets if they exist. If absent, propose a product-appropriate visual direction and ask the user to choose or delegate it before locking the design. Treat references as inspiration, not assets to copy.
- Keep an MVP frontend honest: use local/sample data and local state as appropriate; label simulated behavior. Basic navigation and external redirects are allowed. Do not imply authentication, persistence across devices, payments, integrations, or backend behavior that does not exist.
- Make interfaces responsive, accessible, and complete for loading/empty/error/success states where relevant. Avoid filler sections, dead controls, invented business claims, and placeholder copy in the finished experience.
- Do not publish, deploy, push, merge, or modify remote services. Do not change databases, CI/CD, permissions, or install dependencies without required authorization.

## Decision Gates

| Situation | Action |
|---|---|
| Core user, problem, or primary action is unclear | Ask the smallest useful discovery batch; keep independent analysis moving |
| Web versus mobile is uncertain | Compare access context, device capabilities, distribution, and user workflow; recommend one with rationale |
| Existing app/stack is present | Inspect and extend it; do not replace it for preference |
| No palette or visual examples are provided | Offer a concise proposed direction or ask the user to supply assets; do not block on optional inputs |
| Request needs real accounts, shared data, payments, or integrations | Mark the backend boundary and propose a later phase; keep this MVP demonstrably frontend-only |
| Scope spans multiple files or changes architecture | Specify, plan, define acceptance evidence, implement in slices, verify, and update relevant docs/ADR |

## Execution Steps

1. Inspect repository instructions, app structure, available scripts, and supplied visual/product references. Summarize what already exists.
2. Discover product context with focused questions. Separate facts, assumptions, unknowns, goals, and non-goals; identify personas, top journey, and success measure.
3. Recommend platform and smallest suitable stack, explain trade-offs, then write a concise approved scope/spec before substantial implementation. Use the playbook's interview and artifact templates.
4. Define MVP screens, navigation, data shape, interaction states, visual direction, and acceptance criteria. Map only useful Delivery Framework artifacts; do not force distributed architecture onto a frontend prototype.
5. Implement the approved slice using existing conventions and dependencies. Use semantic HTML, keyboard-accessible controls, responsive layouts, and realistic content. Keep mock behavior explicit and isolate replaceable data/adapters.
6. Run focused checks supported by the project (lint, typecheck/build, and relevant tests); inspect the resulting diff and verify links/privacy when docs changed. Never claim checks that were not run.
7. Report the delivered experience, key decisions, files, checks and outcomes, known frontend-only limits, and the next useful increment.

## Output Contract

For discovery, return a compact product brief, open questions/assumptions, platform and stack recommendation, and proposed MVP boundary. For implementation, deliver the runnable frontend plus the specification, plan, and documentation required by the project workflow. State what is real, simulated, and deferred.

## References

- [MVP playbook](references/mvp-playbook.md)
- [Delivery Framework](../../../docs/system-design/delivery-framework/README.md)
- [System Design Process](../../../docs/system-design/system-design-process/README.md)
- [Frontend framework selection](../../../docs/system-design/technology/frontend-frameworks.md)
- [Requirements brief template](../../../docs/system-design/artifacts-and-templates/requirements-brief.md)
