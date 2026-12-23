import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths, so the build works under any GitHub Pages URL
  // (https://<user>.github.io/<repo>/) without hardcoding the repo name.
  base: './',
  // Use React's automatic JSX runtime so components don't need `import React`.
  esbuild: { jsx: 'automatic' },
});
