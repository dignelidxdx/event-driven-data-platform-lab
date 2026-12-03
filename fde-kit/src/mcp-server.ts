import { createServer, type IncomingMessage } from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';

const host = '127.0.0.1';
const port = Number(process.env.FDE_MCP_PORT ?? 3000);
const demo = {
  project: 'demo-inventory',
  status: 'illustrative',
  domains: { product: 'required', inventory: 'required', ai: 'not-applicable' },
  rule: { id: 'inventory-nonnegative-quantity', description: 'Inventory quantity cannot be negative.' },
  evaluations: { passed: 3, failed: 0 },
  note: 'Fixed mock data. No project files were read.'
};

const server = new McpServer({ name: 'fde-kit-mock', version: '0.1.0' });
server.registerTool('demo_inventory_summary', {
  description: 'Return fixed illustrative FDE inventory project data. This mock does not read or modify project files.',
  inputSchema: {}
}, async () => ({
  content: [{ type: 'text', text: JSON.stringify(demo, null, 2) }],
  structuredContent: demo
}));
server.registerResource('demo-project', 'fde://demo/project', {
  description: 'Fixed illustrative inventory project summary; contains no customer data.',
  mimeType: 'application/json'
}, async (uri) => ({ contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(demo, null, 2) }] }));

const http = createServer((request, response) => {
  if (request.url !== '/mcp') {
    response.writeHead(404).end('Not found');
    return;
  }
  if (request.method === 'GET' || request.method === 'DELETE') {
    response.writeHead(405).end('Method not allowed');
    return;
  }
  void (async () => {
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    await server.connect(transport);
    await transport.handleRequest(request as IncomingMessage & { auth?: unknown }, response);
    await transport.close();
  })().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    if (!response.headersSent) response.writeHead(500).end('MCP request failed');
  });
});
http.listen(port, host, () => console.log(`fde-kit mock MCP listening at http://${host}:${port}/mcp`));
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => {
  http.close();
  void server.close();
});
