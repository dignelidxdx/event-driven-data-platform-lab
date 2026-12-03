# fde-kit

Local, dependency-free TypeScript CLI for the [Forward Deployment Engineering framework](../docs/system-design/framework/forward-deployment-engineering/README.md). It creates reviewable engagement artifacts and runs deterministic contract checks. It does not run agents or connect to customer systems.

## Requirements and commands

Node.js 22.18 or newer. From `fde-kit/`:

```text
npm test
npm run start -- init demo-inventory
npm run start -- discover --project demo-inventory
npm run start -- validate --project demo-inventory
npm run start -- validate-agent --project demo-inventory
npm run start -- check-context --project demo-inventory
npm run start -- run-evals --project demo-inventory
npm run start -- report --project demo-inventory
npm run mcp:mock
```

`mcp:mock` serves fixed sample data at `http://127.0.0.1:3000/mcp`. Set `FDE_MCP_PORT` to select another local port. Connect from another local project using an MCP client configured for Streamable HTTP at that URL. The mock exposes `demo_inventory_summary` and resource `fde://demo/project`; it does not read project files or accept remote connections. Keep the server running while the client uses it.

`init` accepts `--dir <parent>` and refuses to overwrite an existing target. Other commands default to the current directory; run `node --experimental-strip-types <path-to-kit>/src/cli.ts validate` inside a generated project. The `bin` declaration supports `fde-kit` when installed or linked locally, with the same Node requirement.

The generated inventory project is illustrative. Its agent, hook, and optional MCP JSON files are declarations for review; the CLI does not enforce runtime permissions or connect to customer MCP servers. The optional MCP mock exposes fixed demonstration data. See [specification](docs/spec.md), [plan](docs/plan.md), and [ADR](../docs/adr/0002-fde-kit-local-declarative-mvp.md).
