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
    title: 'Rust Cheats for PC | ESP, Aimbot & Features',
    description:
      'Explore rust cheats for PC with ESP, aimbot, weapon options, configuration controls, and available access plans.',
  },
  '/rust-esp-cheats/': {
    title: 'Rust ESP Cheats | Player, Loot & World ESP',
    description:
      'Explore Rust ESP cheats for players, animals, resources, collectables, traps, stashes, and vehicles listed in the product.',
  },
  '/rust-aimbot/': {
    title: 'Rust Aimbot | FOV, Smoothing & Aim Options',
    description:
      'Review the listed Rust aimbot settings, including FOV, smoothing, custom aim-bone selection and activation keys.',
  },
  '/rust-no-recoil/': {
    title: 'Rust No Recoil Cheat | Weapon Control Options',
    description:
      'Explore the Rust no recoil cheat weapon settings for yaw, pitch, sway, spread, rapid fire and other listed options.',
  },
  '/rust-cheat-price/': {
    title: 'Rust Cheat Price | Monthly & Lifetime Plans',
    description:
      'Compare Rust cheat price options for monthly and lifetime plans, plus listed Cloud DMA and HWID spoofer plan prices.',
  },
  '/cloud-dma-for-rust/': {
    title: 'Cloud DMA for Rust | Setup & PC Requirements',
    description:
      'Read about Cloud DMA for Rust, its Hyper-V setup, Windows requirements, virtualization settings and listed components.',
  },
  '/rust-hwid-spoofer/': {
    title: 'Rust HWID Spoofer | EAC Compatibility Details',
    description:
      'Check the Rust HWID spoofer compatibility entry, included cleaner, supported Windows versions, and access plans.',
  },
  '/rust-cheats-review/': {
    title: 'Rust Cheats Review | Features & Pricing',
    description:
      'Rust cheats review of listed configuration options, miscellaneous settings, product updates, and support information.',
  },
  '/faq/': {
    title: 'Rust Product FAQ | Features & Setup',
    description:
      'Find answers about Rust product features, system requirements, access plans, updates and support.',
  },
  '/support/': {
    title: 'Support | Orders and product setup help',
    description:
      'Support pages for Rust product checkout links, Cloud DMA setup articles, and email routing for order questions.',
  },
  '/about/': {
    title: 'About | Publisher disclosure',
    description:
      'Who publishes rust-cheats.org, which pages are affiliate product notes, and where product screenshots appear.',
  },
  '/privacy/': {
    title: 'Privacy policy | Site data use rules',
    description:
      'Privacy policy covering analytics, support email, affiliate cookies, and visitor data handling on rust-cheats.org.',
  },
  '/terms/': {
    title: 'Terms of service | Purchase and refund rules',
    description:
      'Terms for visitors using the guides and checkout bridges. The vendor license and refund rules govern payment after checkout.',
  },
  '/forum/': {
    title: 'Rust Community Forum | Discussions',
    description: 'Rust discussion area for product-related topics and community conversations.',
  },
  '/trainer-alternatives/': {
    title: 'Trainer alternatives | Paid vs free tools',
    description:
      'Compare the paid Rust product listing with free trainer-style tools and what each path typically covers.',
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
