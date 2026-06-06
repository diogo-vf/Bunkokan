import adapter from '@sveltejs/adapter-node';
import path from 'path';
import { readFileSync } from 'node:fs';

const json = readFileSync(path.resolve('./package.json'), 'utf8');
const pkg = JSON.parse(json);

/** @type {import('@sveltejs/kit').Config} */
const config = {
  compilerOptions: {
    // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
    runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
  },
  kit: {
    version: { name: `Bunkokan v${pkg.version}` },
    adapter: adapter(),
    alias: {
      $enums: path.resolve('./src/lib/enums')
    }
  }
};

export default config;
