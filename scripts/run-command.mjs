import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const RULES_PATH = '.agents/rules.project.md';
const STATE_PATH = 'docs/state/current-state.md';
const NAMES = ['install', 'run', 'test', 'lint', 'type-check', 'build'];

function fail(message) {
  console.error(`run-command: ${message}`);
  process.exit(1);
}

function readCommand(name) {
  const block = readFileSync(RULES_PATH, 'utf8').match(/```commands\r?\n([\s\S]*?)```/);
  if (!block) fail(`no \`\`\`commands block in ${RULES_PATH}`);
  const line = block[1].split(/\r?\n/).find((entry) => entry.startsWith(`${name}:`));
  if (line === undefined) fail(`no "${name}:" line in ${RULES_PATH}`);
  return line.slice(name.length + 1).trim();
}

function hasStarted() {
  return !/^Project status: not started\s*$/m.test(readFileSync(STATE_PATH, 'utf8'));
}

const name = process.argv[2];
if (!NAMES.includes(name)) fail(`use one of: ${NAMES.join(', ')}`);

const command = readCommand(name);
if (command === '') {
  if (hasStarted()) fail(`"${name}" is empty. Add a command or "none: <reason>" in ${RULES_PATH}`);
  console.log(`run-command: skipped "${name}", the project has not started`);
  process.exit(0);
}
if (command.startsWith('none:')) {
  const reason = command.slice('none:'.length).trim();
  if (reason === '') fail(`"${name}" says none without a reason`);
  console.log(`run-command: skipped "${name}": ${reason}`);
  process.exit(0);
}
const result = spawnSync(command, { shell: true, stdio: 'inherit' });
process.exit(result.status ?? 1);
