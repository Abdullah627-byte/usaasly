import raw from '../data/alternative-pages.json';

/** Editorial content for hand-written alternatives pages. Prices live in tools.json (`plans`). */
export interface AlternativePick {
  slug: string;
  /** Name of the plan in tools.json that the table and card price. */
  plan: string;
  sites: string;
  keywords: string;
  free: string;
  best: string;
  choose: string[];
  watch: string;
}

export interface AlternativePageData {
  title: string;
  description: string;
  h1: string;
  answer: string[];
  /** The tool the page is about, as the first table row. */
  base: { plan: string; sites: string; keywords: string; free: string };
  picks: AlternativePick[];
  stay: string[];
  faqs: { q: string; a: string }[];
}

const pages = raw as unknown as Record<string, AlternativePageData>;

export function getAlternativePage(slug: string): AlternativePageData | undefined {
  return pages[slug];
}
