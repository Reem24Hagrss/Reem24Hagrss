import { defineConfig } from 'vite';

// Use React's automatic JSX runtime so components don't need `import React`.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
});
