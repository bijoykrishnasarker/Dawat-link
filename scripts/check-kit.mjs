import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const LINE_LIMITS = {
  'AGENTS.md': 60,
  '.agents/rules.md': 50,
  '.agents/rules.project.md': 40,
  '.agents/conventions.md': 60,
  'docs/state/current-state.md': 50,
  'docs/architecture/system-design.md': 100,
  'docs/architecture/components.md': 80,
  'docs/design/ui-spec.md': 60,
  'docs/ops/runbook.md': 60,
};
const SKILL_LINE_LIMIT = 40;
const REQUIRED_FILES = Object.keys(LINE_LIMITS).filter((path) => path !== 'docs/design/ui-spec.md');
const NUMBERED_FOLDERS = ['docs/specs/', 'docs/adr/', '.agents/adr/'];
const ADR_FOLDERS = ['docs/adr/', '.agents/adr/'];
const NUMBERED_NAME = /^\d{3}__[a-z0-9]+(-[a-z0-9]+)*\.md$/;
const BANNED_NAMES = ['utils', 'helpers', 'misc', 'common', 'temp', 'new', 'final', 'v2'];
const BANNED_WORDS = ['utils', 'helpers', 'misc'];
const STATUSES = ['not started', 'in progress', 'blocked', 'done'];

const problems = [];
const read = (path) => readFileSync(path, 'utf8');
const linesOf = (path) => read(path).replace(/\r?\n$/, '').split(/\r?\n/);

const files = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0')
  .filter((path) => path !== '' && existsSync(path));
const skillFiles = files.filter((path) => /^\.agents\/skills\/[^/]+\/SKILL\.md$/.test(path));

function checkRequiredFiles() {
  for (const path of REQUIRED_FILES) {
    if (!existsSync(path)) problems.push(`${path}: required file is missing`);
  }
  const kitList = '.agents/kit-files.txt';
  if (!existsSync(kitList)) return problems.push(`${kitList}: required file is missing`);
  for (const path of linesOf(kitList).filter((line) => line && !line.startsWith('#'))) {
    if (!existsSync(path)) problems.push(`${kitList}: listed path does not exist: ${path}`);
  }
}

function checkLineLimits() {
  const limits = { ...LINE_LIMITS };
  for (const path of skillFiles) limits[path] = SKILL_LINE_LIMIT;
  for (const [path, limit] of Object.entries(limits)) {
    if (!existsSync(path)) continue;
    const count = linesOf(path).length;
    if (count > limit) problems.push(`${path}: ${count} lines, limit is ${limit}. Compact it`);
  }
}

function numberedFilesIn(folder) {
  return files
    .filter((path) => path.startsWith(folder))
    .map((path) => path.slice(folder.length))
    .filter((name) => name.endsWith('.md') && !['README.md', 'template.md'].includes(name));
}

function checkNumbers() {
  for (const folder of NUMBERED_FOLDERS) {
    const seen = new Map();
    for (const name of numberedFilesIn(folder)) {
      if (!NUMBERED_NAME.test(name)) problems.push(`${folder}${name}: name must match NNN__name.md`);
      const number = name.slice(0, 3);
      if (seen.has(number)) problems.push(`${folder}: number ${number} used by ${seen.get(number)} and ${name}`);
      seen.set(number, name);
    }
  }
}

function checkAdrIndexes() {
  for (const folder of ADR_FOLDERS) {
    const indexPath = `${folder}README.md`;
    const index = existsSync(indexPath) ? read(indexPath) : '';
    for (const name of numberedFilesIn(folder)) {
      if (!index.includes(name)) problems.push(`${folder}${name}: missing from ${indexPath}`);
    }
  }
}

function checkStateRows() {
  const path = 'docs/state/current-state.md';
  if (!existsSync(path)) return;
  const seen = new Set();
  const rows = linesOf(path).filter((line) => /^\|\s*\d{3}__/.test(line));
  for (const row of rows) {
    const [feature, , status, owner, branch] = row.split('|').slice(1).map((cell) => cell.trim());
    const number = feature.slice(0, 3);
    if (seen.has(number)) problems.push(`${path}: number ${number} has two rows`);
    seen.add(number);
    if (!existsSync(`docs/specs/${feature}.md`)) problems.push(`${path}: row ${feature} has no spec`);
    if (!STATUSES.includes(status)) problems.push(`${path}: row ${feature} status must be one of: ${STATUSES.join(', ')}`);
    if (!owner || !branch) problems.push(`${path}: row ${feature} needs an owner and a branch`);
  }
}

function checkSkillNames() {
  for (const path of skillFiles) {
    const folder = path.split('/')[2];
    const frontmatter = read(path).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const name = frontmatter.match(/^name:\s*(.+?)\s*$/m)?.[1];
    if (name !== folder) problems.push(`${path}: name "${name ?? ''}" must equal the folder "${folder}"`);
    if (!/^description:\s*\S/m.test(frontmatter)) problems.push(`${path}: description is missing`);
  }
}

function isBanned(segment) {
  const stem = segment.split('.')[0].replace(/^.*__/, '').toLowerCase();
  return BANNED_NAMES.includes(stem) || stem.split(/[-_]/).some((word) => BANNED_WORDS.includes(word));
}

function checkBannedNames() {
  for (const path of files) {
    const banned = path.split('/').find(isBanned);
    if (banned) problems.push(`${path}: "${banned}" is a banned name. Name its purpose`);
  }
}

checkRequiredFiles();
checkLineLimits();
checkNumbers();
checkAdrIndexes();
checkStateRows();
checkSkillNames();
checkBannedNames();

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`check-kit: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`check-kit: passed (${files.length} files)`);
