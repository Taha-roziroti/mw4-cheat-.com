/**
 * Central titles/descriptions (mirrors content/pages frontmatter).
 * Length targets: title ≤60 chars, description ≤155 chars (verify-seo.mjs).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

const money = {
  home: {
    title: 'Product guides shell | Layout placeholder site',
    description:
      'Placeholder homepage for layout, navigation, and checkout bridges. Add verified product copy, pricing, and screenshots before you index or run paid traffic.',
  },
  pricing: {
    title: 'Pricing placeholder page | Plans and access shell',
    description:
      'Placeholder pricing route for plan tables, renewal cadence, and add-on fees. Wire checkout bridges and bind figures to the vendor cart before traffic.',
  },
  features: {
    title: 'Feature modules placeholder | Site shell page',
    description:
      'Placeholder features route for module cards and image slots. Add settings lists, vendor disclaimers, and unique stills before you treat this URL as money content.',
  },
  cloudDma: {
    title: 'Cloud DMA placeholder guide | Infrastructure shell',
    description:
      'Placeholder Cloud DMA guide for setup notes, virtualization requirements, and add-on billing. Add diagrams once SKU terms are confirmed on the vendor cart.',
  },
  requirements: {
    title: 'PC requirements placeholder | Checklist shell',
    description:
      'Placeholder Windows and hardware checklist for shoppers comparing specs before checkout. Replace with verified CPU, RAM, GPU, and security notes from the vendor.',
  },
  faq: {
    title: 'FAQ placeholder hub | Pre-purchase answers',
    description:
      'Placeholder FAQ shell for updates, compatibility, checkout routing, and support policy. Replace answers with verified text after you confirm the vendor listing.',
  },
} as const;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': money.home,
  '/fragpunk-cheats-pricing/': money.pricing,
  '/features/': money.features,
  '/cloud-dma/': money.cloudDma,
  '/system-requirements/': money.requirements,
  '/fragpunk-aimbot/': {
    title: 'Aim module placeholder | Feature shell route',
    description:
      'Placeholder aim-related landing page for sliders, settings bullets, and checkout context. Swap in vendor-accurate toggles and screenshots before you run ads.',
  },
  '/fragpunk-esp/': {
    title: 'ESP module placeholder | Overlay shell route',
    description:
      'Placeholder ESP route for box styles, distance caps, and team filters. Keep copy unique from the features hub and attach stills that match each toggle name.',
  },
  '/fragpunk-triggerbot/': {
    title: 'Trigger module placeholder | Feature shell route',
    description:
      'Placeholder trigger route for timing modules and safety notes. Replace with vendor-listed keys, delays, and risk language once the build is verified.',
  },
  '/fragpunk-competitive/': {
    title: 'Competitive tier placeholder | Variant shell',
    description:
      'Placeholder variant page for higher-pressure lobbies or ranked modes. Document differences from the core SKU and add unique stills before publishing comparisons.',
  },
  '/best-fragpunk-cheats/': {
    title: 'Compare plans placeholder | Ranking shell page',
    description:
      'Placeholder comparison page for shoppers who want a table before checkout. Add real rows and screenshots before you rank this URL in search.',
  },
  '/cloud-dma-fragpunk/': money.cloudDma,
  '/faq/': money.faq,
  '/support/': {
    title: 'Support placeholder | Orders and setup shell',
    description:
      'Placeholder support route for checkout links, setup articles, and email routing. Replace with vendor-specific delivery notes before you publish support hours.',
  },
  '/about/': {
    title: 'About placeholder | Publisher disclosure shell',
    description:
      'Who publishes this domain, what the Deadlock pages cover, and how the screenshots on those pages are checked now.',
  },
  '/guides/system-requirements/': money.requirements,
  '/guides/cloud-dma-setup/': {
    title: 'Cloud DMA setup placeholder | Legacy guide shell',
    description:
      'Legacy setup route placeholder that points to your primary Cloud DMA guide when it is live. Keep URLs stable while you draft Hyper-V steps and firmware notes.',
  },
  '/privacy/': {
    title: 'Privacy policy placeholder | Site data use shell',
    description:
      'Placeholder privacy policy for analytics, support email, and affiliate cookies. Replace with counsel-reviewed language before collecting identifiable support mail.',
  },
  '/terms/': {
    title: 'Terms of service placeholder | Site guide rules',
    description:
      'Placeholder terms page for visitors using guides and checkout bridges. Vendor license and refund rules still govern payment after you configure partner URLs.',
  },
  '/contact/': {
    title: 'Contact placeholder | Support routing shell',
    description:
      'Placeholder contact page for order questions and accessibility reports. Wire the vendor inbox and SLA copy before you advertise response times.',
  },
  '/blog/': {
    title: 'Blog placeholder index | Editorial shell',
    description:
      'Blog shell for dated notes and patch summaries. Posts appear when you add entries in src/data/blog/posts.ts and attach unique placeholder stills.',
  },
  '/forum/': {
    title: 'Forum placeholder index | Community shell',
    description:
      'Forum shell with placeholder threads and moderation rules. Replace topics with real community discussion once you launch support or Discord bridges.',
  },
  '/products/fragpunk-cheats/': {
    title: 'Product catalog placeholder | Tier shell index',
    description:
      'Placeholder catalog for tier and utility SKUs. Wire checkout bridges, carousel images, and requirement blocks before you list products in search.',
  },
  '/products/fragpunk-cheats/utilities/': {
    title: 'Utilities placeholder | Add-on compare shell',
    description:
      'Placeholder utility comparison for HWID and infrastructure SKUs. Document scope, billing, and screenshots before you link utilities from the homepage.',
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