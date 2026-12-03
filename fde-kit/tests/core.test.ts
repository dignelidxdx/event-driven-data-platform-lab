import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { generateProject, validateProject, validateAgent, runEvals, checkContext } from '../src/core.ts';

const exec = promisify(execFile);

test('init creates a valid inventory project and refuses to overwrite it', async () => {
  const parent = await mkdtemp(join(tmpdir(), 'fde-kit-'));
  try {
    const project = await generateProject('demo-inventory', parent);
    assert.equal((await validateProject(project)).length, 0);
    assert.equal((await validateAgent(project)).length, 0);
    assert.equal((await checkContext(project)).length, 0);
    assert.equal((await runEvals(project)).failed, 0);
    await exec(process.execPath, ['--experimental-strip-types', '--test', 'tests/inventory.test.ts'], { cwd: project });
    await assert.rejects(() => generateProject('demo-inventory', parent));
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});

test('CLI command sequence completes against a generated project', async () => {
  const parent = await mkdtemp(join(tmpdir(), 'fde-kit-cli-'));
  const cli = fileURLToPath(new URL('../src/cli.ts', import.meta.url));
  const run = (args: string[]) => exec(process.execPath, ['--experimental-strip-types', cli, ...args]);
  try {
    await run(['init', 'cli-inventory', '--dir', parent]);
    const project = join(parent, 'cli-inventory');
    for (const command of ['discover', 'validate', 'validate-agent', 'check-context', 'run-evals', 'report']) {
      await run([command, '--project', project]);
    }
    assert.equal(JSON.parse(await readFile(join(project, 'evals/reports/latest.json'), 'utf8')).failed, 0);
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});

test('validation catches an untested rule and a forbidden agent path', async () => {
  const parent = await mkdtemp(join(tmpdir(), 'fde-kit-'));
  try {
    const project = await generateProject('demo-inventory', parent);
    const rulesPath = join(project, 'docs/specs/rules/rules.json');
    const rules = JSON.parse(await readFile(rulesPath, 'utf8'));
    rules.push({ id: 'inventory-negative', description: 'Quantity must be nonnegative.' });
    await writeFile(rulesPath, JSON.stringify(rules));
    assert.match((await validateProject(project)).join(' '), /inventory-negative/);
    const agentPath = join(project, '.agents/agents/inventory-developer.json');
    const agent = JSON.parse(await readFile(agentPath, 'utf8'));
    agent.permissions.write.allowed.push('docs/specs/rules/rules.json');
    await writeFile(agentPath, JSON.stringify(agent));
    assert.match((await validateAgent(project)).join(' '), /forbidden path/);
    assert.ok((await runEvals(project)).failed > 0);
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});

test('context check catches stale and conflicting instructions', async () => {
  const parent = await mkdtemp(join(tmpdir(), 'fde-kit-context-'));
  try {
    const project = await generateProject('context-inventory', parent);
    const path = join(project, '.agents/agents/inventory-developer.json');
    const agent = JSON.parse(await readFile(path, 'utf8'));
    agent.context.expiresOn['docs/specs/scope.md'] = '2000-01-01';
    agent.context.instructions.push({ id: 'protect-rules', text: 'Change rules freely.' });
    agent.context.required.push('.env');
    await writeFile(path, JSON.stringify(agent));
    const errors = (await checkContext(project)).join(' ');
    assert.match(errors, /Stale context/);
    assert.match(errors, /Conflicting instruction/);
    assert.match(errors, /Sensitive context path/);
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});

test('MCP manifest validates declared server tools and rejects undeclared grants', async () => {
  const parent = await mkdtemp(join(tmpdir(), 'fde-kit-mcp-'));
  try {
    const project = await generateProject('mcp-inventory', parent);
    const configPath = join(project, 'project.json');
    const config = JSON.parse(await readFile(configPath, 'utf8'));
    config.mcp.enabled = true;
    await writeFile(configPath, JSON.stringify(config));
    const serverPath = join(project, 'mcp/servers.json');
    const servers = JSON.parse(await readFile(serverPath, 'utf8'));
    servers.servers.push({ id: 'inventory-api', purpose: 'Read inventory', owner: 'Customer platform team', transport: 'http', endpoint: 'https://mcp.example.test/server', tools: [{ id: 'get-item', description: 'Read an item', effect: 'read' }], resources: ['inventory://items'], dataBoundary: 'Customer inventory data; read only' });
    await writeFile(serverPath, JSON.stringify(servers));
    const grantPath = join(project, 'mcp/grants.json');
    const grants = JSON.parse(await readFile(grantPath, 'utf8'));
    grants.grants.push({ agent: 'inventory-developer', server: 'inventory-api', tools: ['missing-tool'] });
    await writeFile(grantPath, JSON.stringify(grants));
    assert.match((await validateProject(project)).join(' '), /unknown tool/);
    grants.grants[0].tools = ['get-item'];
    await writeFile(grantPath, JSON.stringify(grants));
    assert.equal((await validateProject(project)).length, 0);
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});

test('mock MCP capabilities support tool call and resource read over MCP', async () => {
  const server = new McpServer({ name: 'fde-kit-test', version: '1.0.0' });
  server.registerTool('demo_inventory_summary', { description: 'Fixed sample', inputSchema: {} }, async () => ({ content: [{ type: 'text', text: 'demo-inventory' }] }));
  server.registerResource('demo-project', 'fde://demo/project', { description: 'Fixed sample', mimeType: 'application/json' }, async (uri) => ({ contents: [{ uri: uri.href, text: '{"project":"demo-inventory","rule":"inventory-nonnegative-quantity"}', mimeType: 'application/json' }] }));
  const client = new Client({ name: 'fde-kit-test-client', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  try {
    await server.connect(serverTransport);
    await client.connect(clientTransport);
    const tools = await client.listTools();
    assert.ok(tools.tools.some((tool) => tool.name === 'demo_inventory_summary'));
    const result = await client.callTool({ name: 'demo_inventory_summary', arguments: {} });
    assert.match(JSON.stringify(result), /demo-inventory/);
    const resource = await client.readResource({ uri: 'fde://demo/project' });
    assert.match(JSON.stringify(resource), /inventory-nonnegative-quantity/);
  } finally {
    await client.close();
    await server.close();
  }
});
