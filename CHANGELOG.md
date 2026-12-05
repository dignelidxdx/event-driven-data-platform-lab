# Changelog

Notable project changes are recorded here in reverse chronological order. Entries summarize user-visible capabilities and architectural or operational changes; they do not replace commit history.

## Unreleased

### Changed

- Clarified the roles of the AWS architecture guide, services catalog, and `platform_devops` project agent.
- Added an Impact vs. Effort matrix to the technology decision template for prioritizing architecture options.

### Changed

- Grouped the Delivery Framework and System Design Process under `docs/system-design/framework/` and clarified their complementary purposes.

### Added

- Expanded `platform_devops` to teach AWS architecture and assess application deployment options; expanded `architecture_sre` to assess software architecture before and after implementation.
- AWS service learning catalog and CLI/MCP deployment pathways for containers, EKS, ECR, and EC2 images.
- Deployment decision guide with evidence-based questions, low-cost and scalable paths, container/IaC/Kubernetes/secret-handling practices, and a Kubernetes Task API example.
- Adaptable transversal inquiry guide for evidence-first, AI-aware system design, linked to the system design interviewer skill.
- Expanded the data and storage concept reference with workloads, sources of truth, derived data, and architecture trade-offs.
- Local `fde-kit` MVP with project scaffolding, declarative agent and hook contracts, deterministic validation and evaluations, and an executable inventory example.
- Read-only code quality reviewer agent for evidence-backed findings on unused code, duplication, complexity, and maintainability.
- Dependency-free Python package scaffold for the event-driven data platform model, with documented layer boundaries and deferred adapter scope.
- Expanded the SRE system assessment working draft into a six-step, source-informed framework for new and operating systems, with a reusable assessment worksheet and explicit SRE/stakeholder review.
- Working drafts for Forward Deployment Engineering and SRE system assessment, linked from the system design guide.
- Circuit Breaker guidance for dependency protection in the event-driven data platform, including failure handling and proposed validation scenarios.
- Guidance on Registry, fire-and-forget delivery trade-offs, and optimistic concurrency with version checks and compare-and-swap.
- Guide to evolutionary architecture, engineering practices, and architectural fitness functions, with examples relevant to the lab.
- Original editable SVG diagram connecting architecture decisions, fitness functions, and continuous verification.
- Guidance distinguishing design principles from system-specific decisions and handling justified exceptions.
- RFC template and engineering workflow guidance for framing work, checking prerequisites early, and keeping status in the existing tracker.
- Guidance connecting high-level architecture decisions to iterative implementation feedback, with optional dependency-check tool examples.
- Expanded design principles guidance on modularity, cohesion, coupling, and connascence.
- Optional architectural fitness function verification section in the ADR template.
- GitHub pull request template at `.github/pull_request_template.md`.
- Engineering workflow documentation covering team ownership, repository strategy, Git workflows, GitHub/GitLab, and pull request review, including AI-assisted changes.
- Reusable MVP Web Studio skill for product discovery, platform and stack selection, visual direction, and frontend-only MVP delivery.

## 2026-11-26

### Added

- System design learning documentation with a Delivery Framework, System Design Process, concepts, technology comparisons and onboarding guides, artifacts and templates, and illustrative case studies.
- Design pattern reference covering creational, structural, and behavioral patterns with business examples.

# Documentation

- Clarified the roles of the AWS architecture guide, services catalog, and `platform_devops` project agent.
