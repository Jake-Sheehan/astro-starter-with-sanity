// sanity.config.ts
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

export default defineConfig({
    name: 'project-name',
    title: 'Project Name',
    projectId: 'u6v3vuk2',
    dataset: 'production',
    plugins: [structureTool()],
    schema: {
        types: [
            /* your content types here*/
        ],
    },
});
