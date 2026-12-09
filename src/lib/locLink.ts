// Links from the main site to the location sites.
// Until the new location sites are live, those domains still run WordPress,
// so new paths (/groepen/, /kinderen/, …) would 404. We link to the WordPress
// URL instead. After go-live, redirects/<site>.json sends every one of these
// old URLs to the new page, so the links keep working.
// Build with LOCATIONS_LIVE=1 to link to the new paths directly.
// Only the main site rewrites: the location sites go live together.

const LIVE = process.env.LOCATIONS_LIVE === '1' || (process.env.SITE ?? 'pannekoekenhuisje') !== 'pannekoekenhuisje';

const legacy: Record<string, Record<string, string>> = {
  'hetpannekoekenhuisjescheveningen.nl': {
    '/ontbijt/': '/ontbijten-scheveningen/',
    '/kinderen/': '/pannenkoeken-eten-met-kinderen/',
    '/groepen/': '/feesten-en-partijen/',
    '/terras/': '/restaurant-met-hond/',
    '/theater-en-bioscoop/': '/uit-eten-en-bioscoop-scheveningen/',
    '/menu/#poffertjes': '/poffertjes-scheveningen/',
  },
  'hetpannekoekenhuisjenoordwijk.nl': {
    '/ontbijt/': '/ontbijt-noordwijk/',
    '/kinderen/': '/pannenkoeken-eten-met-kinderen/',
    '/groepen/': '/feesten-en-partijen/',
    '/terras/': '/restaurant-met-terras/',
    '/menu/#poffertjes': '/poffertjes-eten-noordwijk/',
  },
};

export function locLink(href: string): string {
  if (LIVE) return href;
  let u: URL;
  try { u = new URL(href); } catch { return href; }
  const map = legacy[u.hostname];
  if (!map) return href;
  const to = map[u.pathname + u.hash] ?? map[u.pathname];
  return to ? `${u.origin}${to}` : href;
}

// rehype plugin: rewrites location links in Markdown content.
export function rehypeLocLinks() {
  const walk = (n: any) => {
    if (n.type === 'element' && n.tagName === 'a' && typeof n.properties?.href === 'string') {
      n.properties.href = locLink(n.properties.href);
    }
    n.children?.forEach(walk);
  };
  return (tree: any) => walk(tree);
}
