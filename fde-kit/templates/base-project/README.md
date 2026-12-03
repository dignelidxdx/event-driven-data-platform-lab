# {{PROJECT_NAME}}

Illustrative FDE inventory engagement. Replace every example and open question with customer evidence before delivery. The scaffold is not a deployed application.

## Start here

1. Complete [business discovery](docs/business/discovery.md) and [technical discovery](docs/business/technical-discovery.md).
2. Agree on [scope](docs/specs/scope.md) and select a solution type in [solution decision](docs/specs/solution-decision.md).
3. Review domain dispositions in [project configuration](project.json), [rules](docs/specs/rules/rules.json), [agent](.agents/agents/inventory-developer.json), [hooks](hooks/hooks.json), [evaluations](evals/cases.json), and optional [MCP declarations](mcp/README.md).
4. Fill the [deployment handoff](docs/deployment/README.md) before any production work.
5. Run `npm test` for the illustrative inventory domain rule.

Run the kit from its own directory with `node --experimental-strip-types src/cli.ts <command> --project <this-directory>`.

## Contracts

`project.json` contains `schemaVersion`, `name`, `domains`, and an MCP opt-in flag. Each domain has a disposition: `required`, `recommended`, `optional`, or `not-applicable`. Rules have unique `id` values. Each evaluation has a unique `id`, `type`, and `relatedRules`. An agent declares allowed and forbidden paths, tools, context, limits, and required checks. MCP and hook files are declarations for a future runtime; these files do not connect to servers or enforce permissions.
