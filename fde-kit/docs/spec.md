# fde-kit MVP specification

## Purpose

Help a Forward Deployment Engineer turn a customer engagement into a reviewable project with discovery evidence, explicit scope, bounded agent contracts, linked rules and evaluations, and operational handoff documents. The [FDE lifecycle](../../docs/system-design/framework/forward-deployment-engineering/README.md) remains the methodology; this kit supplies local project artifacts and deterministic checks.

## Users and scope

An FDE creates one project per engagement. The CLI runs locally without customer credentials or a model provider. `init` creates editable templates; `discover` shows the questions to complete; `validate`, `validate-agent`, `check-context`, `run-evals`, and `report` inspect the generated project. The opt-in mock MCP server returns fixed demonstration data and does not read projects or execute these operations.

## Contracts and acceptance

- `node --experimental-strip-types src/cli.ts init <name> [--dir <parent>]` creates a project only when the target does not exist. Names use lowercase letters, digits, and hyphens.
- `discover` displays business and technical discovery prompts from the generated project.
- `validate` checks required files, JSON structure, domain dispositions, unique rule and evaluation IDs, rule-evaluation links, and the optional MCP manifest when present.
- `validate-agent` checks the declared agent's purpose, allowed tools, paths, limits, completion checks, and hook references. It does not enforce permissions at runtime.
- `run-evals` runs deterministic cases for rule links, required files, and forbidden paths, then writes a JSON report. It does not make model quality claims.
- `check-context` identifies duplicate or conflicting instructions, missing priorities, overlaps with forbidden items, sensitive paths, missing required files, stale dated entries, and context above a configured item limit.
- `report` summarizes project and latest evaluation state, including open decisions.
- `mcp:mock` starts an isolated mock server with `demo_inventory_summary` and an `fde://demo/project` resource containing fixed sample data.
- The mock server uses Streamable HTTP at `/mcp` and binds only to loopback. It reads no filesystem data and provides no project write or shell tools.
- Invalid input exits nonzero with actionable messages. Generated documents remain editable and identify unanswered questions rather than inventing customer facts.

## Technical choices and boundaries

Use TypeScript with Node.js file APIs, test runner, and the official MCP TypeScript SDK for the optional mock server. Keep domain validation in `src/core.ts`; CLI parsing and output stay in `src/cli.ts`; MCP registration and HTTP serving stay in `src/mcp-server.ts`; templates are versioned under `templates/base-project/`. No database, model runtime, memory, or subagents are required. Node 22's type stripping runs the source; strict type checking requires a TypeScript compiler and Node types if they become available.

## Verification

Run focused generation and validator tests, execute the documented command sequence against a temporary generated project, exercise MCP tool and resource contracts with an SDK client, check Markdown links, and run `git diff --check`. Never include credentials or personal local paths in generated content.
