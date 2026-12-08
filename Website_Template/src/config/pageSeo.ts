/**
 * Central titles/descriptions (mirrors content/pages frontmatter).
 * Length targets: title ≤60 chars, description ≤155 chars (verify-seo.mjs).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: '[Page title] Home overview | [Site name] placeholder',
    description:
      '[Page description] Homepage summary placeholder for this website. Replace with verified copy before launch.',
  },
  '/feature-a/': {
    title: '[Page title] Feature A overview | [Site name] placeholder',
    description:
      '[Page description] Feature A summary placeholder for this route. Replace with verified module copy before launch.',
  },
  '/feature-b/': {
    title: '[Page title] Feature B overview | [Site name] placeholder',
    description:
      '[Page description] Feature B summary placeholder for this route. Replace with verified module copy before launch.',
  },
  '/pricing/': {
    title: '[Page title] Pricing overview | [Site name] placeholder',
    description:
      '[Page description] Pricing summary placeholder for this route. Replace with verified plan copy before launch.',
  },
  '/addon/': {
    title: '[Page title] Add-on overview | [Site name] placeholder',
    description:
      '[Page description] Cloud DMA summary placeholder for this route. Replace with verified setup copy before launch.',
  },
  '/utility/': {
    title: '[Page title] Utility overview | [Site name] placeholder',
    description:
      '[Page description] HWID utility summary placeholder for this route. Replace with verified utility copy before launch.',
  },
  '/requirements/': {
    title: '[Page title] Requirements overview | [Site name] placeholder',
    description:
      '[Page description] Requirements summary placeholder for this route. Replace with verified PC notes before launch.',
  },
  '/faq/': {
    title: '[Page title] FAQ | [Site name]',
    description: '[Page description] FAQ summary placeholder for this route.',
  },
  '/support/': {
    title: '[Page title] Support | [Site name]',
    description: '[Page description] Support summary placeholder for this route.',
  },
  '/about/': {
    title: '[Page title] About | [Site name]',
    description: '[Page description] About summary placeholder for this route.',
  },
  '/privacy/': {
    title: '[Page title] Privacy | [Site name]',
    description: '[Page description] Privacy policy summary placeholder for this route.',
  },
  '/terms/': {
    title: '[Page title] Terms | [Site name]',
    description: '[Page description] Terms summary placeholder for this route.',
  },
  '/forum/': {
    title: '[Page title] Forum | [Site name]',
    description: '[Page description] Forum summary placeholder for this route.',
  },
  '/trainer-alternatives/': {
    title: '[Page title] Alternatives | [Site name]',
    description: '[Page description] Alternatives summary placeholder for this route.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}