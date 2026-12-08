/**
 * Central titles/descriptions (mirrors content/pages frontmatter where applicable).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'MW4 Cheat Provider | Private MW4 Cheats',
    description:
      'Explore MW4 cheats, aiming features, player ESP, radar, HWID spoofing, Cloud DMA, skin customization and game accounts.',
  },
  '/mw4-cheats/': {
    title: 'MW4 Cheats for PC | Aimbot and ESP',
    description:
      'Explore MW4 cheats featuring aimbot, triggerbot, player ESP, 2D radar, Hajin DMZ loot information and additional features.',
  },
  '/hwid-spoofer/': {
    title: 'HWID Spoofer | Hardware Identifier Tool',
    description:
      'Explore the HWID Spoofer, including hardware identifier changes and its included hardware cleaner.',
  },
  '/cloud-dma/': {
    title: 'Cloud DMA | DMA Infrastructure Software',
    description:
      'Explore Cloud DMA, its Hyper-V virtual environment, DMA infrastructure and encrypted activation service.',
  },
  '/skin-changer-cheats/': {
    title: 'Skin Changer Cheats | Weapon and Character Skins',
    description:
      'Explore Skin Changer Cheats for premium weapon skins, character outfits and rare knife variants across major gaming titles.',
  },
  '/game-accounts/': {
    title: 'Game Accounts | Ranked, Leveled and Starter Accounts',
    description:
      'Explore ready-made game accounts in ranked, leveled and starter categories with secure credential handoff after checkout.',
  },
  '/best-mw4-cheats/': {
    title: 'Best MW4 Cheats | Feature Information',
    description:
      'Review the listed MW4 aiming, player ESP, radar and DMZ loot features while researching MW4 cheat products.',
  },
  '/blog/': {
    title: 'MW4 Cheat Guides and Tutorials | Blog',
    description:
      'Read MW4 cheat guides covering product features, player ESP, setup information and RICOCHET-related topics.',
  },
  '/blog/mw4-cheat-features/': {
    title: 'MW4 Cheat Features Explained | Aimbot and ESP',
    description:
      'Learn about MW4 cheat features, including aimbot, triggerbot, player ESP, radar and Hajin DMZ loot information.',
  },
  '/blog/mw4-cheat-setup-guide/': {
    title: 'How to Set Up MW4 Cheats on PC',
    description:
      'Review the MW4 saved configuration information for 6v6 and DMZ and find the official product setup information.',
  },
  '/blog/mw4-esp-explained/': {
    title: 'MW4 ESP Explained | Player Visuals and Radar',
    description:
      'Understand MW4 ESP features, including player boxes, skeletons, health, armor, distance and 2D radar.',
  },
  '/blog/mw4-ricochet-detection/': {
    title: 'How RICOCHET Detects Cheats | MW4 Guide',
    description: 'Read information about RICOCHET anti-cheat and Modern Warfare cheat detection.',
  },
  '/forum/': {
    title: 'MW4 Cheat Community | Discussions',
    description:
      'Explore MW4 cheat community discussions covering features, detection topics, compatibility and troubleshooting.',
  },
  '/forum/mw4-cheat-compatibility/': {
    title: 'MW4 Cheats Compatibility | Community Discussion',
    description:
      'Discuss MW4 cheats compatibility, including the listed 6v6, Ground War and Hajin DMZ game modes.',
  },
  '/forum/mw4-cheat-detection/': {
    title: 'Are MW4 Cheats Detected? Community Discussion',
    description:
      'Discuss RICOCHET, MW4 cheat detection topics and community questions about game security.',
  },
  '/forum/mw4-cheat-troubleshooting/': {
    title: 'MW4 Cheats Not Working | Troubleshooting Forum',
    description:
      'Discuss MW4 cheats not working, software questions, patch updates and product troubleshooting topics.',
  },
  '/faq/': {
    title: 'MW4 Cheats FAQ | Features and Product Support',
    description:
      'Find answers about MW4 cheats, product features, HWID spoofing, Cloud DMA, Skin Changer, game accounts and support.',
  },
  '/support/': {
    title: 'Product Support | Discord Assistance',
    description:
      'Contact product support through Discord for assistance with the products and update-related questions.',
  },
  '/about/': {
    title: 'About MW4 Cheat Provider',
    description:
      'Learn who publishes mw4-cheat.com, how guides are researched, and where to send corrections about MW4 product pages.',
  },
  '/privacy/': {
    title: 'Privacy Policy | MW4 Cheat Provider',
    description: 'How mw4-cheat.com handles analytics, email, and checkout sessions for MW4 shoppers in the United States.',
  },
  '/terms/': {
    title: 'Terms of Service | MW4 Cheat Provider',
    description: 'Terms for using mw4-cheat.com and purchasing third-party MW4 software through linked checkout pages.',
  },
  '/trainer-alternatives/': {
    title: 'MW4 Cheat Resources',
    description: 'This page moved. Compare MW4 cheat providers on the best MW4 cheats comparison guide.',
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