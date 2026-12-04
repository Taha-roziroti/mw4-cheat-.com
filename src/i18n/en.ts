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
    { href: '/rust-esp-cheats/', label: 'ESP' },
    { href: '/rust-aimbot/', label: 'Aimbot' },
    { href: '/rust-cheat-price/', label: 'Pricing' },
    { href: '/cloud-dma-for-rust/', label: 'Cloud DMA' },
    { href: '/rust-cheats-review/', label: 'Review' },
  ],
  hero: {
    status: 'Windows 10 and 11',
    eyebrow: PLACEHOLDER_COPY.eyebrow,
    titleLine1: 'Rust Cheats',
    titleLine2: 'for PC',
    subtitle: PLACEHOLDER_COPY.subtitle,
    ctaPrimary: PLACEHOLDER_COPY.cta,
    ctaDiscord: 'Compare plans',
    modesLabel: 'Package',
    modes: ['ESP and aimbot', 'Cloud DMA is separate'],
    metrics: [
      { label: '30 days', strong: '$35' },
      { label: 'Lifetime', strong: '$150' },
      { label: 'Cloud DMA', strong: '$50' },
      { label: 'Windows', strong: '10 and 11' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'ESP, Aimbot and Weapon Features',
    subtitle: 'Only the visibility, aiming, and weapon names published on the supplier listing.',
    items: [
      featureShot(0, 'Player ESP', 'Visibility', 'Box, skeleton, name, and health ESP are listed.', ['Players', 'Skeleton', 'Health'], ['ESP', 'Players']),
      featureShot(1, 'World ESP', 'Loot and ores', 'Ores, collectables, stashes, and tool cupboards are listed.', ['Ores', 'Loot', 'Stashes'], ['ESP', 'World']),
      featureShot(2, 'Traps and vehicles', 'Threat markers', 'Traps, turrets, and vehicles appear in the ESP list.', ['Traps', 'Vehicles', 'Turrets'], ['ESP', 'Threats']),
      featureShot(3, 'Aimbot', 'FOV controls', 'FOV slider, FOV circle, smoothing, and aim bone are listed.', ['FOV', 'Smoothing', 'Aim bone'], ['Aim', 'PC']),
      featureShot(4, 'No recoil', 'Weapon control', 'No recoil, yaw, pitch, sway, spread, and bob are listed.', ['Recoil', 'Yaw', 'Pitch'], ['Weapon', 'PC']),
      featureShot(5, 'Fire helpers', 'Weapon options', 'Always automatic, rapid fire, and instant weapons are listed.', ['Automatic', 'Rapid fire', 'Instant'], ['Weapon', 'Fire']),
      featureShot(6, 'Windows 10 and 11', 'PC only', 'The listing names these two Windows versions.', ['Windows 10', 'Windows 11', 'No console'], ['OS', 'PC']),
      featureShot(7, 'Cloud DMA', 'Separate setup', 'One-PC Hyper-V. Not inside the license price.', ['Hyper-V', 'One PC', 'Separate bill'], ['DMA', 'Setup']),
    ],
  },
  whyUs: {
    eyebrow: 'Why us',
    title: 'License and extra costs',
    subtitle: 'The cheat license is not the full setup bill.',
    usLabel: PLACEHOLDER_COPY.siteName,
    otherLabel: 'License line only',
    rows: [
      {
        title: 'Split prices',
        desc: 'Monthly, lifetime, Cloud DMA, GREENWARD, Static Server, and AWS stay on separate lines.',
      },
      {
        title: 'Listed features only',
        desc: 'ESP, aimbot, and weapon options follow the supplier names. No unverified claims are added.',
      },
      {
        title: 'One-PC Cloud DMA',
        desc: 'The listing uses one PC with Hyper-V, HVCI, Core Isolation, TPM, and Secure Boot.',
      },
      {
        title: 'Checkout total',
        desc: '30 days is $35. Lifetime is $150. Cloud DMA is $50.',
      },
    ],
    metrics: [
      { value: 'Month', title: 'Monthly access', desc: 'Shorter cheat license. Amount at checkout.' },
      { value: 'Life', title: 'Lifetime access', desc: 'Longer cheat license. Amount at checkout.' },
      { value: 'Extra', title: 'Cloud DMA', desc: 'Separate from the cheat license.' },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'Cloud DMA',
    titleHighlight: 'requirements',
    intro: 'Read the one-PC Hyper-V requirements before you open checkout.',
    ctaPrimary: 'Compare plans',
    ctaSecondary: 'Cloud DMA setup',
    ctaPrimaryHref: '/rust-cheat-price/',
    ctaSecondaryHref: '/cloud-dma-for-rust/',
    steps: [
      {
        step: 'Step 1',
        title: 'Check Windows',
        desc: 'Windows 10 or Windows 11, plus Hyper-V and hardware virtualization.',
      },
      {
        step: 'Step 2',
        title: 'Separate the costs',
        desc: 'Cheat license, Cloud DMA, GREENWARD, Static Server, and AWS are separate.',
      },
      {
        step: 'Step 3',
        title: 'Open checkout',
        desc: 'The binding amount is the one shown at checkout, not a number on this page.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Compatibility',
    title: 'Listed Windows requirements',
    subtitle: 'What Cloud DMA asks of your PC. Confirm it here before you pay.',
    items: [
      'Windows 10',
      'Windows 11',
      'One-PC setup',
      'Hyper-V',
      'Hardware virtualization',
      'HVCI and Core Isolation',
      'TPM',
      'Secure Boot',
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
        desc: 'Placeholder tier card — describe access periods and included modules.',
        features: [
          'Image slots on the homepage',
          'Guide routes linked from the nav',
          'Checkout via /go/main-product',
          'Scope placeholder',
        ],
        more: 0,
        href: '/',
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Plans',
    title: 'Monthly and Lifetime Access Plans',
    subtitle: '30 days is $35. Lifetime is $150. Cloud DMA is $50.',
    viewAll: 'View utilities',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: 'Monthly or lifetime',
        desc: 'ESP, aimbot, and weapon options. Price shown at checkout.',
        features: [
          'Monthly access',
          'Lifetime access',
          'ESP and aimbot',
          'Windows 10 and 11',
        ],
        more: 0,
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        category: 'Add-on',
        title: 'Cloud DMA',
        subtitle: 'One-PC Hyper-V',
        desc: 'Separate from the cheat license. Extra products still apply.',
        features: [
          'Hyper-V',
          'HVCI and Core Isolation',
          'TPM and Secure Boot',
          'GREENWARD, Static Server, AWS',
        ],
        more: 0,
        href: '/cloud-dma-for-rust/',
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Field notes',
    subtitle: 'Articles appear here when you add posts in src/data/blog/posts.ts.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Filters and sort controls remain functional.',
    filterAll: 'All',
    sortLabel: 'Sort',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortShortRead: 'Short read',
    sortLongRead: 'Long read',
    emptyFilter: 'No articles yet.',
    viewAll: 'View blog',
    read: 'Read',
    items: [],
  },
  toolkit: {
    eyebrow: 'Toolkit',
    title: 'Module groups',
    subtitle: 'Grouped settings panels for future articles.',
    items: [
      { num: '01', label: 'ESP', title: 'Player and world ESP', desc: 'Player, loot, resource, and threat ESP are listed.' },
      { num: '02', label: 'Aimbot', title: 'Aimbot feature', desc: 'FOV, smoothing, aim bone, and key options are listed.' },
      { num: '03', label: 'Weapons', title: 'No recoil options', desc: 'Yaw, pitch, sway, spread, and fire helpers are listed.' },
    ],
  },
  workflow: {
    eyebrow: 'Workflow',
    badge: '4 steps',
    titleBefore: 'From review to',
    titleHighlight: 'checkout',
    subtitle: 'Read the features, the separate costs, then checkout.',
    ctaLabel: 'See plan types',
    ctaHref: '/rust-cheat-price/',
    ctaSecondary: 'Read Cloud DMA requirements',
    ctaSecondaryHref: '/cloud-dma-for-rust/',
    items: [
      {
        num: '01',
        phase: 'Review',
        title: 'Read the feature set',
        desc: 'Start with the feature cards and the ESP page.',
      },
      {
        num: '02',
        phase: 'Compare',
        title: 'Open the feature pages',
        desc: 'Open the ESP page and the aimbot page from the navigation.',
      },
      {
        num: '03',
        phase: 'Decide',
        title: 'Add the required costs',
        desc: 'Add Cloud DMA, GREENWARD, Static Server, and AWS before you compare the total.',
      },
      {
        num: '04',
        phase: 'Pay',
        title: 'Finish at checkout',
        desc: 'Finish at checkout, where the binding amounts are shown.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Publisher notes',
    items: [
      { num: '01', title: 'Independence', desc: 'Not affiliated with Facepunch Studios; product details follow the supplier listing.' },
      { num: '02', title: 'Pricing', desc: '30 days is $35, lifetime is $150, and Cloud DMA is $50.' },
      { num: '03', title: 'Risk', desc: 'Third-party software may violate client terms; read the review page before paying.' },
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
        desc: 'Pick core, Cloud DMA, or HWID before checkout.',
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
        desc: 'DMA setup and PC requirements before you install.',
        linkLabel: 'Open setup guide',
        href: '/cloud-dma-for-rust/',
      },
    ],
    ticketTitle: 'Include in tickets',
    ticketItems: [
      { title: 'Order email', desc: 'The address used at checkout and any receipt ID you received.' },
      { title: 'Product name', desc: 'Core license, Cloud DMA, or HWID utility as shown on your invoice.' },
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
        q: 'Where do I start?',
        a: 'Start with the product page, then the feature pages, before you open checkout.',
      },
      {
        num: '02',
        q: 'How do prices work?',
        a: 'Monthly and lifetime are license lengths. The amount that counts is the checkout total, plus separate Cloud DMA lines.',
      },
      {
        num: '03',
        q: 'What PC do I need?',
        a: 'The listing names Windows 10 or 11, one PC, Hyper-V, virtualization, HVCI, Core Isolation, TPM, and Secure Boot.',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: `Independent affiliate notes for ${SITE_DOMAIN}. Not affiliated with Facepunch Studios.`,
    exploreLinks: [
      { href: '/rust-esp-cheats/', label: 'ESP feature breakdown', ariaLabel: 'ESP feature page' },
      { href: '/rust-aimbot/', label: 'Aimbot setting list', ariaLabel: 'Aimbot feature page' },
      { href: '/rust-cheat-price/', label: 'Licence pricing page', ariaLabel: 'Pricing page' },
      { href: '/cloud-dma-for-rust/', label: 'Cloud DMA requirements', ariaLabel: 'Cloud DMA page' },
      { href: '/rust-cheats-review/', label: 'Independent product review', ariaLabel: 'Review page' },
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
      description: `Who publishes ${SITE_DOMAIN}, which pages are placeholders, and how screenshots will be checked.`,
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
            'The public guides cover features, prices, add-ons, and setup. Replace this sentence with the real list.',
            'Support articles explain Windows builds, DMA add-ons when verified, and the difference between account and hardware enforcement.',
          ],
        },
        {
          heading: 'Proof we show shoppers',
          paragraphs: [
            'Screenshot slots stay empty until a verified still exists. Alt text will describe that still, not a feature the image does not show.',
            '[Section paragraph] Listed prices are placeholders until you publish real figures.',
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
            `${PLACEHOLDER_COPY.siteName} is an independent affiliate site for ${SITE_DOMAIN}. Checkout links can earn a commission.`,
            'This site is not affiliated with Facepunch Studios, and it does not claim screenshots or playtests that are not on the page.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      description: `How ${SITE_DOMAIN} handles analytics, email, and checkout referrals.`,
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
            'Affiliate partners may retain order IDs longer than we keep support mail—see their privacy addendum after you pay.',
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
    browseCheats: PLACEHOLDER_COPY.cta,
    browseCheatsMobile: PLACEHOLDER_COPY.cta,
    homeAria: `${PLACEHOLDER_COPY.siteName} site header`,
    checkoutAria: PLACEHOLDER_COPY.cta,
    discordAria: 'Community link',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};