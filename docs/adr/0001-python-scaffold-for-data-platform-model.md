# ADR 0001: Python Scaffold for the Data Platform Model

- **Status:** Accepted
- **Date:** 2026-11-29
- **Context:** The event-driven data platform technical specification and its worked code path select Python for this separate learning model. The repository also has a general TypeScript convention, so the model-specific technology choice and its boundary must remain explicit.
- **Decision:** Scaffold this model as an importable Python package under `src/event_driven_data_platform/`, with `domain`, `application`, `ports`, and `adapters` module boundaries. Keep the initial scaffold dependency-free and do not implement HTTP, queue, persistence, or telemetry behavior in this slice.
- **Consequences:** Learners can establish the package and layer layout without installing tools or mistaking placeholders for a working event pipeline. The unresolved measurement contract and adapter guarantees must be specified before implementing those behaviors. Other repository modules continue to follow their applicable conventions.
- **Alternatives considered:** Use TypeScript to follow the repository-wide convention; defer all source structure until the measurement contract is settled. The first was rejected to preserve the model's existing, specific Python learning path; the second would not provide the requested initial scaffold.
