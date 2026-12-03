#!/usr/bin/env -S node --experimental-strip-types
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { checkContext, generateProject, report, runEvals, validateAgent, validateProject } from './core.ts';

const usage = `fde-kit <command> [options]

Commands: init <name>, discover, validate, validate-agent, run-evals, check-context, report
Options: --project <path> (default: current directory), --dir <parent> (init only)`;

function option(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index < 0) return undefined;
  if (!args[index + 1] || args[index + 1].startsWith('--')) throw new Error(`${name} needs a value`);
  return args[index + 1];
}
function showErrors(errors: string[]): void {
  if (errors.length) {
    for (const error of errors) console.error(`FAIL ${error}`);
    process.exitCode = 1;
  } else console.log('PASS');
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];
  if (!command || command === '--help' || command === 'help') { console.log(usage); return; }
  if (command === 'init') {
    const name = args[1];
    if (!name || name.startsWith('--')) throw new Error('init needs a project name');
    console.log(await generateProject(name, option(args, '--dir') ?? '.'));
    return;
  }
  const root = resolve(option(args, '--project') ?? '.');
  if (command === 'discover') {
    for (const path of ['docs/business/discovery.md', 'docs/business/technical-discovery.md']) {
      console.log(`\n${path}\n${await readFile(join(root, path), 'utf8')}`);
    }
  } else if (command === 'validate') showErrors(await validateProject(root));
  else if (command === 'validate-agent') showErrors(await validateAgent(root));
  else if (command === 'check-context') showErrors(await checkContext(root));
  else if (command === 'run-evals') {
    const result = await runEvals(root);
    for (const item of result.results) console.log(`${item.passed ? 'PASS' : 'FAIL'} ${item.id}: ${item.detail}`);
    console.log(`${result.passed} passed, ${result.failed} failed`);
    if (result.failed) process.exitCode = 1;
  } else if (command === 'report') console.log(JSON.stringify(await report(root), null, 2));
  else throw new Error(`Unknown command: ${command}\n${usage}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
