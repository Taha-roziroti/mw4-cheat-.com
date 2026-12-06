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
    title: 'FAQ for Rainbow Six Siege access',
    description:
      'Answers about the listed Siege access prices, the separate Cloud DMA purchase, and the Windows notes published for this PC setup.',
  },
  '/support/': {
    title: 'Support for Rainbow Six Siege listing questions',
    description:
      'Send questions about the listed Siege prices, Cloud DMA, the HWID spoofer, and the published Windows notes. This site does not run the vendor checkout.',
  },
  '/about/': {
    title: 'About this Rainbow Six Siege listing',
    description:
      "This site lists Zadeyo's Rainbow Six Siege features, access prices, Cloud DMA, and the HWID spoofer. It is not the game publisher.",
  },
  '/privacy/': {
    title: 'Privacy policy for this Rainbow Six Siege site',
    description:
      'How this site handles analytics, support email, and referrals when a shopper opens Zadeyo checkout for Siege, Cloud DMA, or the HWID spoofer.',
  },
  '/terms/': {
    title: 'Terms for purchases from this Siege listing',
    description:
      'Rules for using this Rainbow Six Siege listing, including Zadeyo purchases, refunds, and the split between this site and the vendor.',
  },
  '/forum/': {
    title: 'No forum on this Rainbow Six Siege site',
    description:
      'This site has no discussion forum. Questions about the listed Siege prices, Cloud DMA, and the HWID spoofer go to the support page.',
  },
  '/trainer-alternatives/': {
    title: 'Paid and free tools | Siege listings only',
    description:
      "This site does not compare free trainers. It lists Zadeyo's Rainbow Six Siege access prices, ESP, aimbot, Cloud DMA, and the HWID spoofer.",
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
