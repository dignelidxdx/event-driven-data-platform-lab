# fde-kit MVP plan

1. Add the approved MCP SDK dependency and lockfile. Acceptance: SDK imports resolve locally.
2. Implement opt-in mock Streamable HTTP server with fixed `demo_inventory_summary` tool and `fde://demo/project` resource. Acceptance: no project or filesystem access; bind loopback only.
3. Test MCP tool and resource contracts with the SDK in-memory transport. Acceptance: protocol-level checks pass without requiring loopback network access in the test sandbox.
4. Document startup URL and consuming it from a separate MCP client. Acceptance: README instructions match the tested server. Real kit-operation tools remain future work.

Risks: Node's type stripping runs TypeScript but does not type-check it. A future dependency decision can add a compiler and Vitest after approval. Declarative agent and hook contracts describe intended controls; a future runtime must enforce them before any agent can act.
