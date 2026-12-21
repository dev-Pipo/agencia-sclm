import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGitHubPages ? 'https://dev-pipo.github.io' : 'https://agenciasclm.com.br',
  base: isGitHubPages ? '/agencia-sclm' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
