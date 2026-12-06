import type { IconName } from '../components/icons/types';
import { SITE_DOMAIN } from '../config/site';
import { normalizeInternalPath } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'scripts'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'updates',
    topic: 'products',
    icon: 'faqStatus',
    q: '[FAQ question]',
    a: a('[FAQ answer] Replace this answer before launch.'),
  },
  {
    id: 'pricing-listed',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: '[FAQ question two]',
    a: a(`Published figures are on the ${link('published Siege prices', '/r6-cheat-pricing/')}.`),
  },
  {
    id: 'support',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: '[FAQ question three]',
    a: a(`[FAQ answer] Email ${SITE_DOMAIN} for questions about this website.`),
  },
];

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Placeholder questions',
  subtitle: 'Replace with verified answers about updates, compatibility, checkout, and support.',
} as const;

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions on this page',
  subtitle: 'Filtered to topics that match the guide you are reading.',
} as const;

export const SITE_FAQ_FILTER_TOPICS = ['all', 'plans', 'setup', 'products', 'safety'] as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

/** Shared site FAQ items omit copy duplicated on the dedicated /faq/ page. */
const PRODUCT_EMBED_FAQ_SKIP = new Set(['risk-disclaimer', 'windows-reqs', 'feature-pages']);

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const general = siteFaqs.filter((f) => !f.scopes && !PRODUCT_EMBED_FAQ_SKIP.has(f.id));
  const combined = kind === 'tier' ? [...scoped, ...general] : [...scoped, ...general.slice(0, 4)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {};

export function faqItemsForBlogTag(tag: string): SiteFaqItem[] {
  return blogTopicFaqs[tag] ?? [];
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs;
}

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.slice(0, 4);
}

/** Only FAQs scoped to this exact route. A shared slice repeated the same Q&A on every page. */
export function getContentPageFaqs(route: string): SiteFaqItem[] {
  return siteFaqs.filter((item) => item.scopes?.includes(route));
}

export function getBlogFaqs(_tag: string, _slug: string): SiteFaqItem[] {
  return [];
}