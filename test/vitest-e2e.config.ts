import { fileURLToPath } from 'node:url';

import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // swc, not Vite's own transform: Nest's injection and class-validator need decorator metadata.
  plugins: [swc.vite({ module: { type: 'es6' } })],
  test: {
    root: fileURLToPath(new URL('..', import.meta.url)),
    include: ['test/**/*.e2e-spec.ts'],
    globals: true,
    // after* hooks run in the order they are declared, as Jest ran them.
    sequence: { hooks: 'list' },
  },
});
