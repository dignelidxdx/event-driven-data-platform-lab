# ADR 0002: Local declarative fde-kit MVP

## Status

Accepted for the initial local MVP.

## Context

The FDE framework describes a customer-facing lifecycle but does not provide repeatable project scaffolding or contract checks. The requested kit also names agent runtime, model evaluations, memory, MCP, and integrations. Those capabilities depend on customer-specific authorization and introduce operational complexity.

## Decision

Place `fde-kit/` in this repository as a separate local TypeScript CLI. Generate versioned, editable project templates and validate their structure, links, and declarations with deterministic checks. Use Node.js built-ins, with no new dependencies. Keep the generated inventory project illustrative and independent of the existing business models. MCP is an optional declarative manifest for reviewed server, tool, resource, data boundary, owner, and agent grant metadata; the kit does not connect to servers or handle credentials.

## Consequences

FDEs can create and review a consistent engagement package without a model or customer access. Validation proves declared structure and relationships, not runtime enforcement or business correctness. An opt-in loopback MCP mock exposes fixed demo data; operational customer integrations remain later decisions.
