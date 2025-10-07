// @ts-check
import { defineConfig } from 'astro/config';

import sanity from '@sanity/astro';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
    integrations: [
        sanity({
            projectId: 'u6v3vuk2',
            dataset: 'production',
            // Set useCdn to false if you're building statically.
            useCdn: false,
            studioBasePath: '/admin',
        }),
        react(),
    ],
});

