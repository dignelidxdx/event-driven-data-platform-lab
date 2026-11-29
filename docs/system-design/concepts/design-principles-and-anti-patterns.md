# Design Principles and Anti-Patterns

Use principles to evaluate whether a design remains understandable and changeable. They are heuristics whose value depends on context, not a checklist that justifies adding abstractions.

## SOLID

- **Single Responsibility:** group behavior around a cohesive reason to change.
- **Open/Closed:** make likely variation possible without editing stable policy everywhere.
- **Liskov Substitution:** implementations should honor the behavior callers rely on.
- **Interface Segregation:** keep interfaces focused on what their clients need.
- **Dependency Inversion:** make high-level policy independent of low-level details through deliberate boundaries.

## Modularity, cohesion, and coupling

**Modularity** is the logical grouping of related code. A module can be a set of functions, classes, or packages; it does not have to be a separate repository, process, or deployment. A [modular monolith](architecture-patterns.md) can have clear internal modules while shipping as one application.

**Cohesion** describes how closely the responsibilities inside a module belong together. A cohesive module groups behavior and data that serve one clear capability and are likely to change for related reasons. Putting unrelated behavior in the same module makes its purpose harder to understand; splitting closely related behavior can force callers to coordinate across more boundaries.

**Coupling** describes how much one module depends on the details or behavior of another. Some coupling is necessary for collaboration between modules. The goal is to keep cross-boundary dependencies explicit and stable, reduce unnecessary knowledge of internals, and make ownership and contracts clear.

One useful way to spot coupling is **connascence**: two parts are connascent when changing one requires changing the other to preserve correctness. Ask how strong that dependency is, how many parts it affects, and how far apart those parts are. A shared, named contract is usually easier to understand and change than hidden assumptions about a value, call order, or timing. Strong dependencies are easier to manage when they stay within a cohesive module; across module boundaries they can make changes fragile.

When reviewing a module boundary, ask:

- What capability or responsibility does this module own?
- Do its parts serve that responsibility, or are unrelated concerns grouped together?
- Which other modules must change when this behavior changes, and why?
- Does this split reduce coordination, or create more cross-module calls and shared assumptions?
- Are dependencies and contracts explicit, with a clear owner?

Dependency graphs and code metrics can help locate possible cycles, highly connected modules, or classes with unrelated responsibilities. Treat those results as signals for investigation, not universal quality scores; confirm them against actual change patterns and domain responsibilities. Use [fitness functions](evolutionary-architecture.md) when an important dependency rule should be checked automatically.

## Common anti-patterns

- **Big Ball of Mud:** boundaries and responsibilities have eroded until changes create unpredictable effects.
- **Spaghetti code:** control flow and dependencies are tangled, making behavior hard to trace.
- **Premature abstraction:** generality is added before repeated needs or useful variation are understood.
- **Distributed monolith:** components are deployed separately but remain tightly coordinated and fail together operationally.

Look for evidence: repeated changes across unrelated modules, cyclic dependencies, unclear ownership, or slow and risky changes. Refactor toward a clear boundary that addresses an observed problem; do not split code solely to match a pattern name.
