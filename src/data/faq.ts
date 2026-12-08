import type { IconName } from '../components/icons/types';
import { SITE_DOMAIN } from '../config/site';
import { normalizeInternalPath } from '../utils/path';
import { MW4_ROUTES } from './placeholders';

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
    id: 'features-meaning',
    topic: 'products',
    icon: 'faqStatus',
    q: 'What do aimbot and ESP mean on an MW4 listing?',
    a: a(
      `They are general labels for aim assistance and player visuals. Read ${link('MW4 cheat features explained', MW4_ROUTES.blogFeatures)} before you compare checkout pages.`,
    ),
  },
  {
    id: 'requirements',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'Where should I check MW4 PC requirements?',
    a: a(
      `Use the seller checklist, our ${link('MW4 PC setup requirements guide', MW4_ROUTES.blogSetup)}, and the ${link('compatibility forum', MW4_ROUTES.forumCompatibility)}.`,
    ),
  },
  {
    id: 'detection',
    topic: 'safety',
    icon: 'faqComparePlans',
    q: 'Are MW4 cheats detected or ban-proof?',
    a: a(
      `No third-party tool is ban-proof. Read ${link('how RICOCHET detects cheats', MW4_ROUTES.blogRicochet)} and discuss experiences in the ${link('detection forum', MW4_ROUTES.forumDetection)}.`,
    ),
  },
  {
    id: 'support',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'How do I contact support about this website?',
    a: a(`Email support@${SITE_DOMAIN} for site corrections. Order issues belong to the inbox on your checkout receipt.`),
  },
];

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'MW4 cheats frequently asked questions',
  subtitle: 'Short answers with links to guides, product pages, and community threads.',
} as const;

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions on this page',
  subtitle: 'Filtered to topics that match the guide you are reading.',
} as const;

export const SITE_FAQ_FILTER_TOPICS = ['all', 'setup', 'products', 'safety'] as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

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

export function getContentPageFaqs(route: string): SiteFaqItem[] {
  return siteFaqs.filter((item) => item.scopes?.includes(route));
}

export function getBlogFaqs(_tag: string, _slug: string): SiteFaqItem[] {
  return [];
}