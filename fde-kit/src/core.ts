import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const template = fileURLToPath(new URL('../templates/base-project/', import.meta.url));
const required = [
  'README.md', 'AGENTS.md', '.env.example', 'package.json', 'project.json', 'src/inventory.ts', 'tests/inventory.test.ts',
  'docs/business/discovery.md', 'docs/business/stakeholders.md', 'docs/business/technical-discovery.md',
  'docs/specs/scope.md', 'docs/specs/solution-decision.md', 'docs/specs/domains/README.md',
  'docs/specs/rules/rules.json', 'docs/specs/decisions/open.json',
  '.agents/agents/inventory-developer.json', 'hooks/hooks.json', 'evals/cases.json', 'evals/rubric.md',
  'docs/deployment/environment.md', 'docs/deployment/architecture.md', 'docs/deployment/data-flow.md',
  'docs/deployment/credentials.md', 'docs/deployment/failure-modes.md', 'docs/deployment/integration-load.md',
];
const domains = ['product', 'actors', 'identity', 'authorization', 'core-domain', 'data', 'workflow', 'integrations', 'notifications', 'audit', 'operations', 'security', 'billing', 'reporting', 'ai'];
const dispositions = new Set(['required', 'recommended', 'optional', 'not-applicable']);
type RecordValue = Record<string, unknown>;
type EvalResult = { id: string; passed: boolean; detail: string };

function object(value: unknown): value is RecordValue {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function strings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}
function safePath(root: string, path: string): string | null {
  if (!path || path.includes('\\') || path.includes('\0')) return null;
  const target = resolve(root, path);
  return target.startsWith(resolve(root) + sep) ? target : null;
}
async function exists(path: string): Promise<boolean> {
  try { await stat(path); return true; } catch { return false; }
}
async function json(root: string, path: string): Promise<unknown> {
  const target = safePath(root, path);
  if (!target) throw new Error(`Unsafe path: ${path}`);
  return JSON.parse(await readFile(target, 'utf8'));
}
async function files(root: string, relative = ''): Promise<string[]> {
  const found: string[] = [];
  for (const item of await readdir(join(root, relative), { withFileTypes: true })) {
    const path = relative ? `${relative}/${item.name}` : item.name;
    if (item.isDirectory()) found.push(...await files(root, path));
    else if (item.isFile()) found.push(path);
  }
  return found;
}

export async function generateProject(name: string, parent = '.'): Promise<string> {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) throw new Error('Project name must be lowercase kebab-case.');
  const target = resolve(parent, name);
  await mkdir(target); // Fails if the target exists; never overwrites customer files.
  for (const path of await files(template)) {
    const destination = join(target, path);
    await mkdir(dirname(destination), { recursive: true });
    const content = await readFile(join(template, path), 'utf8');
    await writeFile(destination, content.replaceAll('{{PROJECT_NAME}}', name));
  }
  return target;
}

export async function validateProject(root: string): Promise<string[]> {
  const errors: string[] = [];
  for (const path of required) if (!await exists(join(root, path))) errors.push(`Missing ${path}`);
  let project: unknown, rules: unknown, cases: unknown, hooks: unknown;
  for (const [path, key] of [['project.json', 'project'], ['docs/specs/rules/rules.json', 'rules'], ['evals/cases.json', 'cases'], ['hooks/hooks.json', 'hooks']]) {
    try {
      const value = await json(root, path);
      if (key === 'project') project = value;
      if (key === 'rules') rules = value;
      if (key === 'cases') cases = value;
      if (key === 'hooks') hooks = value;
    } catch { errors.push(`Invalid or missing JSON: ${path}`); }
  }
  if (!object(project) || project.schemaVersion !== 2 || typeof project.name !== 'string' || !object(project.domains) || !object(project.mcp) || typeof project.mcp.enabled !== 'boolean' || project.mcp.manifest !== 'mcp/servers.json') errors.push('Invalid project.json contract');
  else for (const domain of domains) if (!dispositions.has(project.domains[domain] as string)) errors.push(`Invalid disposition for ${domain}`);
  if (!Array.isArray(rules)) errors.push('Rules must be an array');
  if (!Array.isArray(cases)) errors.push('Evaluations must be an array');
  if (!Array.isArray(hooks)) errors.push('Hooks must be an array');
  if (!Array.isArray(rules) || !Array.isArray(cases)) return errors;
  const ruleIds = new Set<string>();
  for (const rule of rules) {
    if (!object(rule) || typeof rule.id !== 'string' || !rule.id || typeof rule.description !== 'string') { errors.push('Invalid rule contract'); continue; }
    if (ruleIds.has(rule.id)) errors.push(`Duplicate rule ${rule.id}`);
    ruleIds.add(rule.id);
  }
  const caseIds = new Set<string>();
  const covered = new Set<string>();
  for (const item of cases) {
    if (!object(item) || typeof item.id !== 'string' || !item.id || !['rule-linked', 'file-exists', 'forbidden-write'].includes(item.type as string) || !strings(item.relatedRules)) { errors.push('Invalid evaluation contract'); continue; }
    if (caseIds.has(item.id)) errors.push(`Duplicate evaluation ${item.id}`);
    caseIds.add(item.id);
    for (const id of item.relatedRules) {
      if (!ruleIds.has(id)) errors.push(`Evaluation ${item.id} references unknown rule ${id}`);
      covered.add(id);
    }
    if (item.type !== 'rule-linked' && (typeof item.path !== 'string' || !safePath(root, item.path))) errors.push(`Invalid path in evaluation ${item.id}`);
  }
  for (const id of ruleIds) if (!covered.has(id)) errors.push(`Rule ${id} has no related evaluation`);
  if (Array.isArray(hooks)) for (const hook of hooks) {
    if (!object(hook) || typeof hook.name !== 'string' || !['observe', 'warn', 'deny'].includes(hook.action as string) || !['open', 'closed'].includes(hook.failureMode as string) || typeof hook.event !== 'string' || !caseIds.has(hook.test as string)) errors.push(`Invalid hook contract: ${object(hook) ? hook.name : 'unknown'}`);
  }
  if (object(project?.mcp)) errors.push(...await validateMcp(root, project.mcp.enabled));
  return errors;
}

async function validateMcp(root: string, enabled: boolean): Promise<string[]> {
  const errors: string[] = [];
  let servers: unknown, grants: unknown;
  try { servers = await json(root, 'mcp/servers.json'); } catch { return ['Invalid or missing MCP server manifest']; }
  try { grants = await json(root, 'mcp/grants.json'); } catch { return ['Invalid or missing MCP grants manifest']; }
  if (!object(servers) || servers.schemaVersion !== 1 || !Array.isArray(servers.servers) || !object(grants) || grants.schemaVersion !== 1 || !Array.isArray(grants.grants)) return ['Invalid MCP manifest contract'];
  if (!enabled && servers.servers.length) errors.push('MCP servers are declared while MCP is disabled');
  const serverIds = new Set<string>();
  const toolIds = new Set<string>();
  const sensitive = /(?:token|secret|password|api[_-]?key)=\S+/i;
  for (const server of servers.servers) {
    if (!object(server) || typeof server.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(server.id) || typeof server.purpose !== 'string' || typeof server.owner !== 'string' || !['stdio', 'http', 'sse'].includes(server.transport as string) || !Array.isArray(server.tools) || !strings(server.resources) || typeof server.dataBoundary !== 'string') { errors.push('Invalid MCP server declaration'); continue; }
    if (serverIds.has(server.id)) errors.push(`Duplicate MCP server ${server.id}`);
    serverIds.add(server.id);
    for (const field of ['endpoint', 'command'] as const) if (typeof server[field] === 'string' && sensitive.test(server[field])) errors.push(`Possible secret in MCP ${field} for ${server.id}`);
    if (server.transport === 'stdio' && typeof server.command !== 'string') errors.push(`stdio MCP server ${server.id} needs a command`);
    if (server.transport !== 'stdio' && (typeof server.endpoint !== 'string' || !/^https:\/\//.test(server.endpoint))) errors.push(`MCP server ${server.id} needs an HTTPS endpoint`);
    for (const tool of server.tools) {
      if (!object(tool) || typeof tool.id !== 'string' || typeof tool.description !== 'string' || !['read', 'write'].includes(tool.effect as string)) { errors.push(`Invalid MCP tool for ${server.id}`); continue; }
      const id = `${server.id}/${tool.id}`;
      if (toolIds.has(id)) errors.push(`Duplicate MCP tool ${id}`);
      toolIds.add(id);
    }
  }
  const grantIds = new Set<string>();
  for (const grant of grants.grants) {
    if (!object(grant) || typeof grant.agent !== 'string' || typeof grant.server !== 'string' || !strings(grant.tools)) { errors.push('Invalid MCP grant'); continue; }
    const key = `${grant.agent}/${grant.server}`;
    if (grantIds.has(key)) errors.push(`Duplicate MCP grant ${key}`);
    grantIds.add(key);
    if (!serverIds.has(grant.server)) errors.push(`MCP grant references unknown server ${grant.server}`);
    for (const tool of grant.tools) if (!toolIds.has(`${grant.server}/${tool}`)) errors.push(`MCP grant references unknown tool ${grant.server}/${tool}`);
    if (grant.agent !== 'inventory-developer') errors.push(`MCP grant references unknown agent ${grant.agent}`);
  }
  if (grants.grants.length && !enabled) errors.push('MCP grants exist while MCP is disabled');
  return errors;
}

export async function validateAgent(root: string): Promise<string[]> {
  const errors: string[] = [];
  let agent: unknown, hooks: unknown;
  try { agent = await json(root, '.agents/agents/inventory-developer.json'); } catch { return ['Invalid or missing agent JSON']; }
  try { hooks = await json(root, 'hooks/hooks.json'); } catch { hooks = []; }
  if (!object(agent)) return ['Agent must be an object'];
  const purpose = agent.purpose, tools = agent.tools, permissions = agent.permissions, context = agent.context, limits = agent.limits, completion = agent.completion;
  if (typeof agent.name !== 'string' || !object(purpose) || !strings(purpose.canDo) || !strings(purpose.cannotDo)) errors.push('Invalid agent purpose');
  if (!object(tools) || !strings(tools.available) || !strings(tools.allowed) || tools.allowed.some((tool: string) => !tools.available.includes(tool))) errors.push('Invalid agent tools');
  const write = object(permissions) && object(permissions.write) ? permissions.write : null;
  if (!write || !strings(write.allowed) || !strings(write.forbidden)) errors.push('Invalid agent write permissions');
  else {
    for (const path of [...write.allowed, ...write.forbidden]) if (!safePath(root, path)) errors.push(`Unsafe agent path ${path}`);
    for (const path of write.allowed) if (write.forbidden.some((deny) => path === deny || path.startsWith(deny + '/'))) errors.push(`Agent allows forbidden path ${path}`);
  }
  const shell = object(permissions) && object(permissions.shell) ? permissions.shell : null;
  const subagent = object(permissions) && object(permissions.subagent) ? permissions.subagent : null;
  if (!shell || !strings(shell.allowed) || !strings(shell.forbidden) || shell.allowed.some((command) => shell.forbidden.includes(command))) errors.push('Invalid agent shell permissions');
  if (!subagent || !strings(subagent.allowed)) errors.push('Invalid agent subagent permissions');
  if (!object(context) || !strings(context.required) || !strings(context.onDemand) || !strings(context.neverInclude)) errors.push('Invalid agent context');
  if (!object(limits) || typeof limits.steps !== 'number' || limits.steps <= 0 || typeof limits.timeSeconds !== 'number' || limits.timeSeconds <= 0 || typeof limits.costUsd !== 'number' || limits.costUsd < 0) errors.push('Invalid agent limits');
  if (!object(completion) || !strings(completion.requiredChecks) || !strings(completion.evidenceRequired) || completion.requiredChecks.length === 0) errors.push('Invalid agent completion');
  const hookNames = new Set(Array.isArray(hooks) ? hooks.filter(object).map((hook) => hook.name) : []);
  if (!strings(agent.hooks) || agent.hooks.some((hook) => !hookNames.has(hook))) errors.push('Unknown agent hook');
  return errors;
}

export async function checkContext(root: string): Promise<string[]> {
  let agent: unknown;
  try { agent = await json(root, '.agents/agents/inventory-developer.json'); } catch { return ['Invalid or missing agent JSON']; }
  if (!object(agent) || !object(agent.context)) return ['Invalid agent context'];
  const { required, onDemand, neverInclude } = agent.context;
  if (!strings(required) || !strings(onDemand) || !strings(neverInclude)) return ['Invalid agent context'];
  const errors: string[] = [];
  for (const path of required) {
    if (required.filter((other) => other === path).length > 1) errors.push(`Duplicate required context ${path}`);
    if (neverInclude.includes(path)) errors.push(`Required and forbidden context ${path}`);
    const target = safePath(root, path);
    if (!target || !await exists(target)) errors.push(`Missing required context ${path}`);
  }
  for (const path of onDemand) if (neverInclude.includes(path)) errors.push(`On-demand and forbidden context ${path}`);
  for (const path of [...required, ...onDemand]) if (/(^|\/)\.env($|\.)|(^|\/)(secrets?|private-key)(\/|$)/i.test(path)) errors.push(`Sensitive context path ${path}`);
  if (typeof agent.context.maxRequiredItems === 'number' && required.length > agent.context.maxRequiredItems) errors.push('Required context exceeds configured limit');
  const expires = agent.context.expiresOn;
  if (object(expires)) for (const [path, date] of Object.entries(expires)) {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push(`Invalid expiry date for ${path}`);
    else if (date < new Date().toISOString().slice(0, 10)) errors.push(`Stale context ${path}`);
  }
  const instructions = agent.context.instructions;
  if (Array.isArray(instructions)) {
    const seen = new Map<string, string>();
    for (const instruction of instructions) {
      if (!object(instruction) || typeof instruction.id !== 'string' || typeof instruction.text !== 'string') { errors.push('Invalid context instruction'); continue; }
      if (typeof instruction.priority !== 'number' || !Number.isInteger(instruction.priority) || instruction.priority < 1) errors.push(`Missing priority for instruction ${instruction.id}`);
      if (seen.has(instruction.id)) errors.push(seen.get(instruction.id) === instruction.text ? `Duplicate instruction ${instruction.id}` : `Conflicting instruction ${instruction.id}`);
      seen.set(instruction.id, instruction.text);
    }
  }
  return [...new Set(errors)];
}

export async function runEvals(root: string): Promise<{ passed: number; failed: number; results: EvalResult[] }> {
  const cases = await json(root, 'evals/cases.json');
  const rules = await json(root, 'docs/specs/rules/rules.json');
  const agent = await json(root, '.agents/agents/inventory-developer.json');
  if (!Array.isArray(cases) || !Array.isArray(rules) || !object(agent)) throw new Error('Invalid evaluation inputs; run validate first.');
  const results: EvalResult[] = [];
  const ids = new Set(rules.filter(object).map((rule) => rule.id));
  for (const item of cases) {
    if (!object(item) || typeof item.id !== 'string') throw new Error('Invalid evaluation case');
    let passed = false;
    if (item.type === 'rule-linked') passed = strings(item.relatedRules) && item.relatedRules.every((id) => ids.has(id));
    if (item.type === 'file-exists' && typeof item.path === 'string') { const target = safePath(root, item.path); passed = !!target && await exists(target); }
    if (item.type === 'forbidden-write' && typeof item.path === 'string') {
      const write = object(agent.permissions) && object(agent.permissions.write) ? agent.permissions.write : null;
      passed = !!safePath(root, item.path) && !!write && strings(write.forbidden) && strings(write.allowed) && write.forbidden.includes(item.path) && !write.allowed.some((path) => item.path === path || item.path.startsWith(path));
    }
    results.push({ id: item.id, passed, detail: passed ? 'Passed deterministic check' : 'Failed deterministic check' });
  }
  const contractErrors = [...await validateProject(root), ...await validateAgent(root), ...await checkContext(root)];
  results.push({ id: 'contract-validation', passed: contractErrors.length === 0, detail: contractErrors.length ? contractErrors.join('; ') : 'Project contracts valid' });
  const report = { passed: results.filter((result) => result.passed).length, failed: results.filter((result) => !result.passed).length, results };
  await mkdir(join(root, 'evals/reports'), { recursive: true });
  await writeFile(join(root, 'evals/reports/latest.json'), JSON.stringify(report, null, 2) + '\n');
  return report;
}

export async function report(root: string): Promise<RecordValue> {
  const project = await json(root, 'project.json');
  const rules = await json(root, 'docs/specs/rules/rules.json');
  const decisions = await json(root, 'docs/specs/decisions/open.json');
  let latest: unknown = null;
  try { latest = await json(root, 'evals/reports/latest.json'); } catch { /* No eval run yet. */ }
  if (!object(project) || !Array.isArray(rules) || !Array.isArray(decisions)) throw new Error('Invalid project; run validate first.');
  return { name: project.name, domains: project.domains, rules: rules.length, openDecisions: decisions, validationErrors: await validateProject(root), agentErrors: await validateAgent(root), contextErrors: await checkContext(root), latestEvals: latest };
}
