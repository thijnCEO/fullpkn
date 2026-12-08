// Ping IndexNow (Bing, Yandex, Seznam, Naver) with every URL in the live sitemap.
// Bing feeds ChatGPT search and Copilot, so this gets new pages into AI answers faster.
// Run after each deploy: node scripts/indexnow.mjs [site ...]   (default: all 3)
import { readFileSync, readdirSync } from 'node:fs';

const sites = JSON.parse(readFileSync(new URL('../src/config/sites.json', import.meta.url)));
const key = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error('No IndexNow key file in public/');

for (const name of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(sites)) {
  const base = sites[name].url;
  const xml = await (await fetch(`${base}/sitemap-0.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(base).host, key, keyLocation: `${base}/${key}.txt`, urlList }),
  });
  console.log(`${name}: ${urlList.length} URLs -> ${res.status}`);
}
