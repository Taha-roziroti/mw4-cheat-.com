import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { PRODUCT_BASE, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';
import { PLACEHOLDER_COPY } from '../data/placeholders';

/** Product detail routes (distinct from PRODUCT_BASE redirects). */
const catalogBase = '/';

const featureBento = [
  'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
  'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
  'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
  'sm:col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-3',
  'sm:col-span-2 lg:col-span-4 lg:col-start-5 lg:row-start-3',
  'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-3',
  'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-4',
  'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-4',
] as const;

function featureShot(
  index: number,
  title: string,
  subtitle: string,
  desc: string,
  bullets: [string, string, string],
  tags: [string, string],
) {
  return { title, subtitle, desc, bullets, tags, bento: featureBento[index]! };
}

export const en: Translations = {
  site: {
    name: PLACEHOLDER_COPY.siteName,
    domain: SITE_DOMAIN,
    title: PLACEHOLDER_COPY.title,
    description: PLACEHOLDER_COPY.subtitle,
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: '/mw4-cheats/', label: 'MW4 cheats' },
    { href: '/hwid-spoofer/', label: 'HWID spoofer' },
    { href: '/cloud-dma/', label: 'Cloud DMA' },
    { href: '/skin-changer-cheats/', label: 'Skin changer' },
    { href: '/game-accounts/', label: 'Game accounts' },
    { href: '/faq/', label: 'Help center' },
    { href: '/support/', label: 'Support' },
  ],
  hero: {
    status: 'US · PC research',
    eyebrow: PLACEHOLDER_COPY.eyebrow,
    titleLine1: 'MW4 Cheats',
    titleLine2: 'Private Modern Warfare 4 software for PC',
    subtitle: PLACEHOLDER_COPY.subtitle,
    ctaPrimary: 'Explore MW4 cheats',
    ctaDiscord: 'Open help center',
    modesLabel: 'Play modes',
    modes: ['Multiplayer 6v6', 'DMZ'],
    metrics: [
      { label: 'MW4 catalog modules', strong: '5+' },
      { label: 'Post-patch build updates', strong: 'Yes' },
      { label: 'Support channel', strong: 'Discord' },
      { label: 'Comparison & guides', strong: 'Included' },
    ],
  },
  features: {
    eyebrow: '[Section eyebrow]',
    title: '[Section title] Features',
    subtitle: '[Section paragraph] Feature grid placeholder summary.',
    items: [
      featureShot(
        0,
        '[Card title]',
        '[Card subtitle]',
        '[Card paragraph]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        1,
        '[Card title two]',
        '[Card subtitle two]',
        '[Card paragraph two]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        2,
        '[Card title three]',
        '[Card subtitle three]',
        '[Card paragraph three]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        3,
        '[Card title four]',
        '[Card subtitle four]',
        '[Card paragraph four]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        4,
        '[Card title five]',
        '[Card subtitle five]',
        '[Card paragraph five]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        5,
        '[Card title six]',
        '[Card subtitle six]',
        '[Card paragraph six]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        6,
        '[Card title seven]',
        '[Card subtitle seven]',
        '[Card paragraph seven]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        7,
        '[Card title eight]',
        '[Card subtitle eight]',
        '[Card paragraph eight]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
    ],
  },
  whyUs: {
    eyebrow: '[Section eyebrow]',
    title: '[Section title] Comparison',
    subtitle: '[Section paragraph] Comparison table placeholder summary.',
    usLabel: '[Column label]',
    otherLabel: '[Column label two]',
    rows: [
      { title: '[Row title]', desc: '[Row paragraph]' },
      { title: '[Row title two]', desc: '[Row paragraph two]' },
      { title: '[Row title three]', desc: '[Row paragraph three]' },
      { title: '[Row title four]', desc: '[Row paragraph four]' },
    ],
    metrics: [
      { value: '[Value]', title: '[Metric title]', desc: '[Metric paragraph]' },
      { value: '[Value two]', title: '[Metric title two]', desc: '[Metric paragraph two]' },
      { value: '[Value three]', title: '[Metric title three]', desc: '[Metric paragraph three]' },
    ],
  },
  setup: {
    eyebrow: '[Section eyebrow]',
    titleLead: '[Section title lead]',
    titleHighlight: '[Section title highlight]',
    intro: '[Section paragraph] Setup steps placeholder intro.',
    ctaPrimary: '[Button label]',
    ctaSecondary: '[Button label two]',
    ctaPrimaryHref: '/pricing/',
    ctaSecondaryHref: '/cloud-dma/',
    steps: [
      { step: '[Step label]', title: '[Step title]', desc: '[Step paragraph]' },
      { step: '[Step label two]', title: '[Step title two]', desc: '[Step paragraph two]' },
      { step: '[Step label three]', title: '[Step title three]', desc: '[Step paragraph three]' },
    ],
  },
  compatibility: {
    eyebrow: '[Section eyebrow]',
    title: '[Section title] Compatibility',
    subtitle: '[Section paragraph] Compatibility list placeholder summary.',
    items: [
      'Windows 10',
      'Windows 11',
      'HVCI on',
      'Core Isolation on',
      'TPM on',
      'Secure Boot on',
      'Hyper-V on one PC',
      '8 GB RAM minimum',
    ],
  },
  cheats: {
    eyebrow: 'Tiers',
    title: 'Core plan card',
    subtitle: 'Primary SKU shown on product detail templates.',
    viewAll: 'View tiers',
    explore: 'Explore',
    items: [
      {
        tier: 'Core',
        name: PLACEHOLDER_COPY.productName,
        title: PLACEHOLDER_COPY.productName,
        desc: 'Core MW4 access with ESP, aim assistance, and radar modules described on the product page.',
        features: [
          'Player ESP and loot filters',
          'Aimbot profiles for 6v6 and Ground War',
          'Checkout via the /go/ hub',
          'Discord patch announcements',
        ],
        more: 0,
        href: '/',
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Catalog',
    title: 'MW4 utilities',
    subtitle: 'Core license plus HWID, Cloud DMA, and cosmetic add-ons linked from the header.',
    viewAll: 'View utilities',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: 'Private PC software',
        desc: 'ESP, aimbot, and radar modules with seller delivery through Discord.',
        features: [
          'Visuals and loot ESP',
          'Aim profiles',
          'Radar overlay',
          'Patch-day status posts',
        ],
        more: 0,
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        category: 'Add-on',
        title: 'Cloud DMA add-on',
        subtitle: 'Virtualized environment',
        desc: 'Optional cloud-hosted DMA line item when listed at checkout.',
        features: [
          'Separate SKU from core MW4 access',
          'Seller-defined activation windows',
          'Priority slots when available',
          'Discord support channel',
        ],
        more: 0,
        href: '/cloud-dma/',
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Field notes',
    subtitle: 'Setup, ESP, and anti-cheat guides for PC shoppers.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Filters and sort controls remain functional.',
    filterAll: 'All',
    sortLabel: 'Sort',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortShortRead: 'Short read',
    sortLongRead: 'Long read',
    emptyFilter: 'No articles yet.',
    viewAll: 'View all guides',
    read: 'Read',
    items: [],
  },
  toolkit: {
    eyebrow: 'Toolkit',
    title: 'Module groups',
    subtitle: 'Grouped settings panels for future articles.',
    items: [
      { num: '01', label: '[Toolkit label]', title: '[Card title]', desc: '[Card paragraph]' },
      { num: '02', label: '[Toolkit label two]', title: '[Card title two]', desc: '[Card paragraph two]' },
      { num: '03', label: '[Toolkit label three]', title: '[Card title three]', desc: '[Card paragraph three]' },
    ],
  },
  workflow: {
    eyebrow: 'Workflow',
    badge: '4 steps',
    titleBefore: 'Read, compare, then',
    titleHighlight: 'open the vendor page',
    subtitle: 'Four checks. Duration and payment stay on the vendor site.',
    ctaLabel: 'Open checkout hub',
    ctaHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondary: 'Read the single-PC notes',
    ctaSecondaryHref: '/cloud-dma/',
    items: [
      {
        num: '01',
        phase: 'Review',
        title: 'Read the listed features',
        desc: 'ESP groups and aimbot rows are described on their own pages.',
      },
      {
        num: '02',
        phase: 'Compare',
        title: 'Use the help center',
        desc: 'FAQ answers, written guides, and community threads are grouped on /faq/.',
      },
      {
        num: '03',
        phase: 'Decide',
        title: 'Check Windows and Hyper-V',
        desc: 'The requirements page collects the PC lines before you open checkout.',
      },
      {
        num: '04',
        phase: 'Pay',
        title: 'Choose a product, then a duration',
        desc: 'This site asks which product. The vendor page asks monthly or lifetime.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Publisher notes',
    items: [
      { num: '01', title: '[Note title]', desc: '[Note paragraph]' },
      { num: '02', title: '[Note title two]', desc: '[Note paragraph two]' },
      { num: '03', title: '[Note title three]', desc: '[Note paragraph three]' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'Help before and after checkout',
    subtitle: 'Self-service links first, then email for order-specific issues.',
    channels: [
      {
        icon: 'users',
        title: 'Checkout hub',
        desc: 'Pick the main plan, Cloud DMA, or the HWID spoofer before checkout.',
        linkLabel: 'Open checkout hub',
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        icon: 'headphones',
        title: 'Email',
        desc: 'Order email, receipts, and license delivery questions.',
        linkLabel: SUPPORT_EMAIL,
        href: `mailto:${SUPPORT_EMAIL}`,
      },
      {
        icon: 'navFaq',
        title: 'FAQ',
        desc: 'Plans, bridges, and Windows requirements in one list.',
        linkLabel: 'View FAQ',
        href: '/faq/',
      },
      {
        icon: 'clock',
        title: 'Guides',
        desc: 'Windows, Hyper-V, and the separate Cloud DMA purchase, listed before checkout.',
        linkLabel: 'MW4 setup guide',
        href: '/blog/mw4-cheat-setup-guide/',
      },
    ],
    ticketTitle: 'Include in tickets',
    ticketItems: [
      { title: 'Order email', desc: 'The address used at checkout and any receipt ID you received.' },
      { title: 'Product name', desc: 'MW4 cheats, Cloud DMA, HWID spoofer, skin changer, or game accounts.' },
      { title: 'Windows build', desc: 'OS version, client install path, and a short description of the error text.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common pre-purchase questions',
    subtitle: 'Short answers; the full list lives on the FAQ route.',
    items: [
      {
        num: '01',
        q: '[FAQ question]',
        a: '[FAQ answer]',
      },
      {
        num: '02',
        q: '[FAQ question two]',
        a: '[FAQ answer two]',
      },
      {
        num: '03',
        q: '[FAQ question three]',
        a: '[FAQ answer three]',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: 'Guides and product pages for Modern Warfare 4 cheats on PC',
    exploreLinks: [
      { href: '/mw4-cheats/', label: 'MW4 cheats', ariaLabel: 'MW4 cheats product page' },
      { href: '/hwid-spoofer/', label: 'HWID spoofer', ariaLabel: 'HWID spoofer product page' },
      { href: '/cloud-dma/', label: 'Cloud DMA', ariaLabel: 'Cloud DMA product page' },
      { href: '/skin-changer-cheats/', label: 'Skin changer', ariaLabel: 'Skin changer product page' },
      { href: '/game-accounts/', label: 'Game accounts', ariaLabel: 'Game accounts product page' },
      { href: '/faq/', label: 'Help center', ariaLabel: 'MW4 FAQ, guides, and community' },
      { href: '/faq/#help-guides', label: 'MW4 cheat guides', ariaLabel: 'MW4 cheat guides section' },
      { href: '/faq/#help-community', label: 'Community threads', ariaLabel: 'MW4 community discussions' },
    ],
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    about: 'About',
  },
  legalPages: {
    about: {
      title: `About ${PLACEHOLDER_COPY.siteName}`,
      description: `Who publishes ${SITE_DOMAIN}, what product information we list, and how to request corrections.`,
      sections: [
        {
          heading: 'Publisher',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} is an independent site. It is not the game publisher or the seller.`,
            'We are not the game publisher. Licenses ship after you finish payment at checkout.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            'The public guides cover MW4 features, utilities, setup steps, and help center articles.',
            'Support articles explain Windows builds, DMA add-ons when verified, and the difference between account and hardware enforcement.',
          ],
        },
        {
          heading: 'Proof we show shoppers',
          paragraphs: [
            'Screenshot slots stay empty until a verified still exists. Alt text will describe that still, not a feature the image does not show.',
            'Plan durations and totals appear on the partner checkout page, not as binding quotes in guides.',
            'When the game publisher ships a lighting or UI change, we replace stills and adjust copy instead of leaving outdated claims live.',
          ],
        },
        {
          heading: 'How guides stay independent',
          paragraphs: [
            'Navigation order follows the page list in the header.',
            'We do not accept payment to reorder feature lists or to add safety claims we do not make.',
            'We document what the screenshots show, not live detection telemetry.',
          ],
        },
        {
          heading: 'Contact and corrections',
          paragraphs: [
            'Use the contact page to report broken links, wrong plan copy, or accessibility issues on money URLs.',
            'License resends, HWID resets, and refunds go through the inbox printed on your receipt.',
          ],
        },
        {
          heading: 'United States shoppers',
          paragraphs: [
            'Copy targets PC players researching modules in English. Prices preview in USD; tax lines appear at checkout based on your billing address.',
            'Checkout labeling on guides targets US readers; international shoppers should still read the terms for their jurisdiction.',
            'Support hours follow US business-day patterns.',
          ],
        },
        {
          heading: 'Publisher identity',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} publishes product information and guides for visitors researching ${SITE_DOMAIN}.`,
            'Editorial updates follow seller announcements in Discord and on indexed product pages.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      description: `How ${SITE_DOMAIN} handles analytics, email, and checkout sessions.`,
      sections: [
        {
          heading: 'Data collection',
          paragraphs: [
            'Anonymous analytics may record page views, referrers, and device class so we know which guides load on phones versus desktops.',
            'Support email collects only what you send: address, subject, body, and attachments you choose to include.',
            `Checkout collects order data when you pay. We do not store full card numbers on ${SITE_DOMAIN}.`,
          ],
        },
        {
          heading: 'Cookies and checkout bridges',
          paragraphs: [
            'Cookie and analytics behavior is described in the on-page notice linked from the footer.',
            'Checkout may set cookies needed to finish the order. We publish how long we keep them in this policy.',
            'We do not sell mailing lists built from support tickets or comment forms.',
          ],
        },
        {
          heading: 'Proof assets and screenshots',
          paragraphs: [
            'Showcase images under /images/showcase/ are static files with descriptive alt text; we do not embed tracking pixels inside those files.',
            'If you email a screenshot for a correction, we may store it temporarily to verify a module label before deleting the attachment.',
          ],
        },
        {
          heading: 'Plan previews versus checkout',
          paragraphs: [
            'Homepage copy may cite TBD monthly or TBD lifetime figures as budgeting previews only.',
            'Payment instruments, billing ZIP, and tax lines are collected at checkout.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            'You can open checkout from any product button on this site.',
            'Browser extensions and DNS filters can block analytics scripts; core guide pages remain readable without them.',
            `Email support@${SITE_DOMAIN} to request deletion of a message you sent by mistake, subject to backup retention limits.`,
          ],
        },
        {
          heading: 'Children and regional notices',
          paragraphs: [
            'This site targets adult PC shoppers researching your product modules.',
            'Visitors outside the United States should read this policy before checkout.',
          ],
        },
        {
          heading: 'FAQ-style retention',
          paragraphs: [
            'Server logs for analytics are aggregated; we do not tie anonymous page views to checkout receipts on this domain.',
            'Email threads may be kept until the correction is shipped or until you ask for deletion, whichever comes first.',
            'Checkout providers may retain order IDs longer than we keep support mail—see their privacy addendum after you pay.',
          ],
        },
        {
          heading: 'Checkout proof we do not store',
          paragraphs: [
            `We do not cache card numbers, CVV codes, or checkout passwords on ${SITE_DOMAIN} servers.`,
            'Screenshot attachments you email for corrections are deleted after the guide is updated unless you ask us to retain them for an open ticket.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of service',
      description: `Purchase rules and limitations for visitors on ${SITE_DOMAIN}.`,
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'The license is delivered after you pay at checkout.',
            'You are responsible for complying with the game client terms in your region.',
            'Guides describe modules we screenshot on test rigs. Builds can change after patches.',
          ],
        },
        {
          heading: 'Offers shown in copy',
          paragraphs: [
            'Plan previews are not binding quotes until checkout displays the total.',
            'Optional DMA or HWID utilities bill separately when listed in your cart. Refunds follow that product’s policy.',
          ],
        },
        {
          heading: 'Refunds and chargebacks',
          paragraphs: [
            'Refund requests follow the policy tied to your checkout receipt.',
            'Opening a chargeback while a support ticket is active may pause license access until the dispute closes.',
          ],
        },
        {
          heading: 'Acceptable use of guides',
          paragraphs: [
            'Do not scrape automated traffic through checkout bridges in ways that mimic fraud checks.',
            `Do not imply ${SITE_DOMAIN} endorses ban evasion; read the support article for enforcement facts.`,
          ],
        },
        {
          heading: 'Warranty disclaimer',
          paragraphs: [
            'We provide guides “as is” without uptime guarantees for checkout links or screenshot freshness.',
            'Detection risk stays with how you play. We do not guarantee undetected play.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Questions about these terms go to the contact page. Order disputes go through the inbox on your receipt.',
          ],
        },
        {
          heading: 'Plan proof on guides',
          paragraphs: [
            'Money pages show monthly and lifetime previews tied to showcase stills; they are not invoices.',
            'Optional DMA or HWID SKUs carry separate refund windows—read the cart line before you pay.',
          ],
        },
        {
          heading: 'FAQ-style limitations',
          paragraphs: [
            'We do not guarantee every feature stays identical after a game patch. Updated notes on this site replace older copy.',
            'Screenshot proof documents a test session—it is not a warranty of future detection status.',
          ],
        },
        {
          heading: 'Offers referenced in guides',
          paragraphs: [
            'Preview prices appear in the opening section and the question list only.',
            'Coupons, bundles, and regional tax are applied at checkout. The figures here are not invoices.',
            'Optional SKUs (DMA, HWID utilities) are governed by the refund paragraph on that line item.',
          ],
        },
        {
          heading: 'Proof limits',
          paragraphs: [
            'Guide screenshots are editorial samples; they are not a service-level agreement for features or uptime.',
            'We may remove outdated claims within guides when a product update contradicts them.',
          ],
        },
        {
          heading: 'FAQ on subscriptions',
          paragraphs: [
            'Renewal timing is the period printed on the checkout receipt.',
            'Lifetime access still has the patch window written on that plan. Read it before you treat lifetime as endless updates.',
          ],
        },
      ],
    },
    support: {
      title: 'Support',
      description: `Contact and setup help for ${SITE_DOMAIN} visitors.`,
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Open checkout',
    browseCheatsMobile: 'Open checkout',
    homeAria: `${PLACEHOLDER_COPY.siteName} site header`,
    checkoutAria: 'Open checkout',
    discordAria: 'Community link',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};