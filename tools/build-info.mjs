// Údaje o sestavení na jednom místě: verze z package.json, datum a commit. Čte je sestavení i vývojový server.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url);

/** Krátký otisk commitu; mimo git (rozbalený zip) prázdný řetězec. */
function commit() {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
}

export function buildInfo(now = new Date()) {
  const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  return { version: pkg.version, built: now.toISOString().slice(0, 10), commit: commit() };
}
