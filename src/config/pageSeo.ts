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
    title: 'Rainbow Six Siege Cheats for PC | R6 Features',
    description:
      "Review Zadeyo's Rainbow Six Siege cheats for PC, including listed player ESP, gadget ESP, aimbot, and access plans.",
  },
  '/r6-esp/': {
    title: 'R6 ESP Cheat | Player & Gadget ESP Options',
    description:
      'Explore the listed R6 ESP cheat options, including player details, skeleton styles, boxes, snaplines, and gadget indicators.',
  },
  '/r6-aimbot/': {
    title: 'R6 Aimbot | FOV, Smoothness & Hitbox Settings',
    description:
      'Review the listed R6 aimbot controls, including FOV, smoothness, hitbox selection, and target-line settings for Rainbow Six Siege.',
  },
  '/r6-cheat-pricing/': {
    title: 'Rainbow Six Siege Cheat Price | Plans & Add-ons',
    description:
      "Compare the Rainbow Six Siege cheat price with Zadeyo's listed HWID spoofer and Cloud DMA prices, including separate purchases.",
  },
  '/cloud-dma/': {
    title: 'Cloud DMA Software | Single-PC Setup & Price',
    description:
      "Review Zadeyo's Cloud DMA software, including the $50 lifetime listing, the single-PC Hyper-V setup, and stated Windows requirements.",
  },
  '/hwid-spoofer/': {
    title: 'R6 HWID Spoofer | BattlEye Support Listing',
    description:
      'Review the R6 HWID spoofer listing, including BattlEye support names, the cleaner-included hardware spoofer, and access plans from Zadeyo.',
  },
  '/r6-cheat-requirements/': {
    title: 'R6 Cheat Setup Requirements | Windows & Hyper-V',
    description:
      'Check the R6 cheat setup requirements, including listed Windows, security, virtualization, and memory needs for Siege and Cloud DMA.',
  },
  '/faq/': {
    title: '[FAQ page title] for common questions',
    description:
      '[FAQ meta description] Placeholder summary for the FAQ page. Replace this sentence with the real page summary before launch.',
  },
  '/support/': {
    title: '[Support page title] for visitor help',
    description:
      '[Support meta description] Placeholder summary for the Support page. Replace this sentence with the real summary before launch.',
  },
  '/about/': {
    title: '[About page title] for this website',
    description:
      '[About meta description] Placeholder summary for the About page. Replace this sentence with the real page summary before launch.',
  },
  '/privacy/': {
    title: '[Privacy page title] for this website',
    description:
      '[Privacy meta description] Placeholder summary for the Privacy page. Replace this sentence with the real summary before launch.',
  },
  '/terms/': {
    title: '[Terms page title] for this website',
    description:
      '[Terms meta description] Placeholder summary for the Terms page. Replace this sentence with the real summary before launch.',
  },
  '/forum/': {
    title: '[Forum page title] for discussions',
    description:
      '[Forum meta description] Placeholder summary for the Forum page. Replace this sentence with the real page summary before launch.',
  },
  '/trainer-alternatives/': {
    title: '[Alternatives page title] placeholder',
    description:
      '[Alternatives meta description] Placeholder summary for the Alternatives page. Replace this sentence with the real page summary before launch.',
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
