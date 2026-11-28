import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  ...(process.env.ASTRO_SITE ? { site: process.env.ASTRO_SITE } : {}),
  ...(process.env.ASTRO_BASE ? { base: process.env.ASTRO_BASE } : {}),
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
