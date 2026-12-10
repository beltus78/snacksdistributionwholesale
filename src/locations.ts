// Long-form local content for /wholesale/<state or city slug> pages (local SEO articles).
// Body format = the guide markdown in src/guides.ts (## / ### headings, - lists, **bold**, [text](/path)).
// Rules: Australian English; never write prices; minimum order is 5 pallets (250 mixed cartons);
// no invented statistics, transit times or reviews; every internal link must exist; never the word "exotic".
// Each page must be genuinely about its place (retail mix, freight lane, climate, seasons) — no spun copies.
import { STATE_CONTENT } from "./locations-states";
import { CITY_CONTENT } from "./locations-cities";
import { TOWN_CONTENT } from "./locations-towns";

export type LocationContent = {
  title?: string; // full <title>, ≤ 65 chars
  description?: string; // meta description, 140–160 chars
  h1?: string;
  intro: string; // plain text, shown in the hero
  body: string; // markdown article
  faq?: [string, string][];
  updated: string; // YYYY-MM-DD
};

export const LOCATION_CONTENT: Record<string, LocationContent> = { ...STATE_CONTENT, ...CITY_CONTENT, ...TOWN_CONTENT };
