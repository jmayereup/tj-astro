// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.teacherjake.com',
  prefetch: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/standalone/')
    })
  ],
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'blog.teacherjake.com' },
      { protocol: 'https', hostname: 'img.youtube.com' }
    ]
  },
  vite: {
    plugins: [tailwindcss()]
  }
});