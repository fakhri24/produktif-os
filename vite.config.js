import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './', // Ensure relative paths for GitHub Pages subpath hosting
  plugins: [
    tailwindcss(),
  ],
});
