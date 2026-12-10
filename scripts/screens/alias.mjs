import { registerHooks } from 'node:module';
import { existsSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const SRC = '/Users/mac/sandipani/src/';
function resolveFile(base) {
  for (const c of [base, base + '.ts', base + '.tsx', base + '/index.ts', base + '/index.tsx']) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
}
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith('@/')) {
      const f = resolveFile(SRC + spec.slice(2));
      if (f) return { url: pathToFileURL(f).href, shortCircuit: true };
    }
    if ((spec.startsWith('./') || spec.startsWith('../')) && ctx.parentURL?.startsWith('file://')) {
      const base = new URL(spec, ctx.parentURL).pathname;
      const f = resolveFile(base);
      if (f && !spec.match(/\.(ts|tsx|js|mjs)$/)) return { url: pathToFileURL(f).href, shortCircuit: true };
    }
    return next(spec, ctx);
  },
});
