import { execFileSync, spawnSync } from 'node:child_process';
import { basename } from 'node:path';

const NO_PACKAGES_EXIT_CODE = 128;
const DEPENDENCY_FILES = [
  /^package(-lock)?\.json$/, /^(yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|deno\.(json|lock))$/,
  /^requirements.*\.txt$/, /^(pyproject\.toml|Pipfile(\.lock)?|poetry\.lock|uv\.lock)$/,
  /^(go\.mod|Cargo\.(toml|lock)|composer\.(json|lock)|Gemfile(\.lock)?)$/,
  /^(pom\.xml|build\.gradle(\.kts)?|gradle\.lockfile|packages\.lock\.json)$/,
  /\.csproj$/, /^(pubspec\.(yaml|lock)|mix\.(exs|lock)|Package\.(swift|resolved))$/,
];

const files = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0')
  .filter((path) => DEPENDENCY_FILES.some((pattern) => pattern.test(basename(path))));

if (files.length === 0) {
  console.log('audit-dependencies: skipped, the project has no dependency files');
  process.exit(0);
}

const result = spawnSync('osv-scanner', ['scan', 'source', '-r', '.'], { stdio: 'inherit' });
if (result.error) {
  console.error(`audit-dependencies: could not run osv-scanner (${result.error.message}). Is it on PATH?`);
  process.exit(1);
}
if (result.status === NO_PACKAGES_EXIT_CODE) {
  console.error(`audit-dependencies: no packages found, but these dependency files exist: ${files.join(', ')}. Commit a lockfile.`);
}
process.exit(result.status ?? 1);
