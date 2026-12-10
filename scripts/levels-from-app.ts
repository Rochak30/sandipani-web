// Prints, for every level, which papers have practice questions in the app
// today, so src/data/levels.ts can be checked against it.
// Run from this folder: npm run levels (needs bun and ~/sandipani next to it).
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { writeFileSync, rmSync } from 'node:fs';

const app = process.env.SANDIPANI_APP ?? join(homedir(), 'sandipani');
const probe = join(app, '.levels-probe.ts');
writeFileSync(
  probe,
  `import { CAP_LEVELS, PAPERS } from '@/data/curriculum';
import { TOPICS } from '@/data/topics';
import { QUESTIONS } from '@/data/questions';
const count = new Map<string, number>();
for (const q of QUESTIONS) count.set(q.topicId, (count.get(q.topicId) ?? 0) + 1);
for (const level of CAP_LEVELS) {
  console.log(level.short);
  for (const paper of PAPERS.filter((x) => x.level === level.id)) {
    const n = TOPICS.filter((t) => t.paperIds.includes(paper.id) && !t.mock).reduce((s, t) => s + (count.get(t.id) ?? 0), 0);
    console.log('  P' + paper.number + ' ' + paper.name + ': ' + (n > 0 ? 'ready (' + n + ' questions)' : 'coming soon'));
  }
}
`,
);
try {
  const run = spawnSync('bun', ['run', probe], { cwd: app, stdio: 'inherit' });
  process.exitCode = run.status ?? 1;
} finally {
  rmSync(probe, { force: true });
}
