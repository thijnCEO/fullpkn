// One codebase, three sites. SITE=pannekoekenhuisje|scheveningen|noordwijk picks the domain,
// the route set (src/routes/<site>) and the output folder (dist/<site>).
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = process.env.SITE || 'pannekoekenhuisje';
const SITES = JSON.parse(readFileSync(new URL('./src/config/sites.json', import.meta.url)));
if (!SITES[SITE]) throw new Error(`Unknown SITE "${SITE}". Use one of: ${Object.keys(SITES).join(', ')}`);

/** Map every .astro/.ts file in src/routes/<site> to a route, like src/pages would. */
function siteRoutes() {
  return {
    name: 'site-routes',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        const root = new URL(`./src/routes/${SITE}/`, import.meta.url).pathname;
        const walk = (dir) => readdirSync(dir).flatMap((f) => {
          const p = join(dir, f);
          return statSync(p).isDirectory() ? walk(p) : [p];
        });
        for (const file of walk(root)) {
          if (!/\.(astro|ts)$/.test(file)) continue;
          let pattern = '/' + relative(root, file).replace(/\.(astro|ts)$/, '');
          pattern = pattern.replace(/\/index$/, '') || '/';
          injectRoute({ pattern, entrypoint: file });
        }
      },
    },
  };
}

export default defineConfig({
  site: SITES[SITE].url,
  outDir: `./dist/${SITE}`,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  adapter: node({ mode: 'middleware' }),
  integrations: [
    siteRoutes(),
    sitemap({ filter: (page) => !/\/404\/?$/.test(page) }),
  ],
  image: { responsiveStyles: false },
  vite: { define: { 'import.meta.env.SITE_KEY': JSON.stringify(SITE) } },
});
