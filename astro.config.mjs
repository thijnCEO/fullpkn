// One codebase, three sites. SITE=pannekoekenhuisje|scheveningen|noordwijk picks the domain,
// the route set (src/routes/<site>) and the output folder (dist/<site>).
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { readdirSync, statSync, readFileSync, copyFileSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { rehypeLocLinks } from './src/lib/locLink.ts';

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

/** lastmod for blog posts in the sitemap: `updated` or `published` from the frontmatter (accurate dates only). */
function postDates() {
  const dir = new URL('./src/content/verhalen/', import.meta.url).pathname;
  const dates = {};
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const fm = readFileSync(join(dir, f), 'utf8').split('---')[1] || '';
    const d = /^updated:\s*(\S+)/m.exec(fm)?.[1] || /^published:\s*(\S+)/m.exec(fm)?.[1];
    if (d) dates[f.replace(/\.md$/, '')] = new Date(d).toISOString();
  }
  return dates;
}
const POST_DATES = postDates();

/** Location sites: root icons (/favicon.ico, /favicon-32.png, /apple-touch-icon.png) are the round brand badge
 * from public/loc/. Done at build time, because on Hostinger LiteSpeed serves static files before Node. */
function locationIcons() {
  return {
    name: 'location-icons',
    hooks: {
      'astro:build:done': () => {
        if (SITE === 'pannekoekenhuisje') return;
        const client = new URL(`./dist/${SITE}/client/`, import.meta.url).pathname;
        for (const f of ['favicon.ico', 'favicon-32.png', 'apple-touch-icon.png']) copyFileSync(join(client, 'loc', f), join(client, f));
        rmSync(join(client, 'favicon.svg'), { force: true });
      },
    },
  };
}

export default defineConfig({
  markdown: { rehypePlugins: [rehypeLocLinks] },
  site: SITES[SITE].url,
  outDir: `./dist/${SITE}`,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  adapter: node({ mode: 'middleware' }),
  integrations: [
    siteRoutes(),
    locationIcons(),
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      serialize(item) {
        const slug = /\/(?:verhalen|tips)\/([^/]+)\/$/.exec(item.url)?.[1];
        if (slug && POST_DATES[slug]) item.lastmod = POST_DATES[slug];
        return item;
      },
    }),
  ],
  image: { responsiveStyles: false },
  vite: { define: { 'import.meta.env.SITE_KEY': JSON.stringify(SITE) } },
});
