import type { IconName } from '../components/icons/types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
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
    q: 'Where will product updates be documented?',
    a: a(
      'Placeholder answer. Point shoppers to your vendor changelog or status page once the listing is live.',
    ),
  },
  {
    id: 'compatibility',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'Which operating systems will you list?',
    a: a(
      `The listing names Windows 10 and 11. Read the ${link('Cloud DMA for Rust page', '/cloud-dma-for-rust/')}.`,
    ),
  },
  {
    id: 'pricing-listed',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'How should shoppers read prices on this shell?',
    a: a(
      `Published figures are on the ${link('Rust cheat price page', '/rust-cheat-price/')}.`,
    ),
  },
  {
    id: 'cloud-dma-separate',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Is Cloud DMA bundled with the core SKU?',
    a: a(
      `No. Cloud DMA is separate at $50, with GREENWARD, Static Server, and AWS also billed separately. See ${link('Cloud DMA for Rust', '/cloud-dma-for-rust/')}.`,
    ),
  },
  {
    id: 'checkout-flow',
    topic: 'plans',
    icon: 'faqAfterBuy',
    q: 'How does checkout work on this template?',
    a: a(
      `The ${link('checkout hub', PRIMARY_CHECKOUT_PATH)} lets you choose Rust, Cloud DMA, or HWID, then continues to the partner site.`,
    ),
  },
  {
    id: 'features-together',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where will module groups be explained?',
    a: a(
      `ESP details are on the ${link('Rust ESP cheats page', '/rust-esp-cheats/')}.`,
    ),
  },
  {
    id: 'hwid',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Will you list HWID utilities here?',
    a: a(
      `Rust under Easy Anti-Cheat is named on the ${link('Rust HWID spoofer page', '/rust-hwid-spoofer/')}.`,
    ),
  },
  {
    id: 'support',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Who handles order support?',
    a: a(
      `Placeholder answer. License delivery stays with the payment vendor. Email ${SITE_DOMAIN} only for broken links on this site.`,
    ),
  },
  {
    id: 'risk-disclaimer',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can this site guarantee undetected play?',
    a: a(
      'Placeholder answer. Third-party tools may violate game terms. Replace with your risk disclaimer before taking traffic.',
    ),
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