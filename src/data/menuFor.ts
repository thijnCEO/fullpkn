// The menu per location, as the sites show it. menu.json stays the owner's full menu (do not edit it);
// this decides which sections each site publishes.
import menu from './menu.json';

type Key = 'scheveningen' | 'noordwijk';
export type MenuItem = { name: string; desc?: string | null; prices?: number[]; price?: string | null };
export type MenuGroup = { title: string | null; items: MenuItem[] };
export type MenuSection = { title: string; note?: string | null; groups: MenuGroup[] };

/** The drinks sections of menu.json (Summer Specials = lemonades, iced tea, smoothies). */
export const DRINK_SECTIONS = ['Summer Specials', 'Koffie & meer...', 'Verse thee', 'Frisdrank', 'Wijnen', 'Spritz', 'Sangria', 'Bieren (Fles)', 'Alcoholvrij'];

/** Locations that do not publish their drinks menu online (owner's choice, 2026-12-20). */
const NO_DRINKS: Key[] = ['scheveningen'];

export const hasDrinks = (k: Key) => !NO_DRINKS.includes(k);

export function menuFor(k: Key): MenuSection[] {
  const all = (menu as Record<Key, MenuSection[]>)[k];
  for (const d of DRINK_SECTIONS) if (!all.some((s) => s.title === d)) throw new Error(`Drinks section "${d}" missing in menu.json for ${k}`);
  return hasDrinks(k) ? all : all.filter((s) => !DRINK_SECTIONS.includes(s.title));
}
