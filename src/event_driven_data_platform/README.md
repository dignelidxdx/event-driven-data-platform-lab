# Package Scaffold

This dependency-free package establishes module boundaries for the event-driven data platform model. It does not yet accept requests, publish events, process batches, or persist results.

## Local import

From the repository root, set `PYTHONPATH=src` and import `event_driven_data_platform`. No third-party packages are required for this scaffold.

## Module boundaries

- `domain`: business types and invariants; may not import application or adapter modules.
- `application`: use cases; may import domain and ports, but not concrete adapters.
- `ports`: boundary interfaces; must not depend on concrete adapters.
- `adapters`: future HTTP, queue, persistence, and telemetry integrations; may depend inward on ports and application contracts.

See the [scaffolding plan](../../docs/models/event-driven-data-platform/scaffolding-plan.md) and [technical specification](../../docs/models/event-driven-data-platform/specs/technical.md) for scope and deferred decisions.
