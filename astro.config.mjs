import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nirvair.abstra.in',
  vite: {
    plugins: [tailwindcss()],
  },
});
