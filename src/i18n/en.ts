import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { PRODUCT_BASE, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';
import { PLACEHOLDER_COPY } from '../data/placeholders';

/** Product detail routes (distinct from PRODUCT_BASE redirects). */
const catalogBase = '/products/fragpunk-cheats/';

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
    { href: '/deadlock-aimbot/', label: 'Aimbot' },
    { href: '/deadlock-esp/', label: 'ESP' },
    { href: '/deadlock-cheats-price/', label: 'Pricing' },
    { href: '/cloud-dma/', label: 'Cloud DMA' },
    { href: '/system-requirements/', label: 'Setup' },
  ],
  hero: {
    status: 'Windows 10 and 11',
    eyebrow: PLACEHOLDER_COPY.eyebrow,
    titleLine1: 'Deadlock Cheats for Competitive',
    titleLine2: 'Deadlock Gameplay',
    subtitle: PLACEHOLDER_COPY.subtitle,
    ctaPrimary: PLACEHOLDER_COPY.cta,
    ctaDiscord: 'Deadlock cheat pricing',
    modesLabel: 'Listed requirements',
    modes: ['Deadlock on PC', 'Cloud DMA for full use'],
    metrics: [
      { label: '31 days', strong: '$35' },
      { label: 'Lifetime', strong: '$150' },
      { label: 'Cloud DMA', strong: '$50' },
      { label: 'Checked', strong: 'Dec 2' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'Deadlock Cheat Features at a Glance',
    subtitle:
      'If we did not name a toggle, it is not on this card.',
    items: [
      featureShot(
        0,
        'Hero ESP',
        'Roles and abilities',
        'Hero ESP is listed with roles and abilities. There is no secret wallhack switch hiding on this site.',
        ['Roles and abilities', 'Part of the ESP list', 'Ask us for the rest'],
        ['esp', 'heroes'],
      ),
      featureShot(
        1,
        'Lane and jungle info',
        'Creeps and camp timers',
        'Creeps and camp timers are listed on their own. A hero box does not cover them.',
        ['Lane creep ESP', 'Jungle camp timers', 'Separate from hero ESP'],
        ['esp', 'map'],
      ),
      featureShot(
        2,
        'Ultimates and items',
        'Tracking and builds',
        'Ultimate tracking and item-build notes are listed. We did not invent extra build logic on top.',
        ['Ultimate tracker', 'Item build notes', 'Confirm it with us'],
        ['esp', 'items'],
      ),
      featureShot(
        3,
        'Aim-related tools',
        'Last-hit and dodge',
        'Aimbot is listed with last-hit prediction and auto-dodge for skillshots. Keybinds are not written down here.',
        ['Aimbot is listed', 'Last-hit prediction', 'Auto-dodge skillshots'],
        ['aim', 'lane'],
      ),
      featureShot(
        4,
        'Map objects',
        'Ziplines and guardians',
        'Zipline and guardian ESP is a named map read. It is not "every prop, through every wall."',
        ['Zipline ESP', 'Guardian ESP', 'Only what they named'],
        ['esp', 'map'],
      ),
      featureShot(
        5,
        'Souls and shop',
        'Orb and shop reads',
        'Soul orb tracking and shop ESP get their own lines. They are not buried inside hero info.',
        ['Soul orb tracking', 'Shop ESP', 'Split out in the ESP guide'],
        ['esp', 'economy'],
      ),
      featureShot(
        6,
        'Cloud DMA required',
        'Not included in $35',
        'Full use needs Cloud DMA. That license is $50 lifetime, and it is a separate bill.',
        ['Required for full use', 'Lifetime $50', 'One PC in this listing'],
        ['dma', 'required'],
      ),
      featureShot(
        7,
        'Windows security',
        'HVCI through Secure Boot',
        'Windows 10 and 11, with HVCI, Core Isolation, TPM, plus Secure Boot left on.',
        ['Windows 10 and 11', 'Those security features stay on', 'The setup guide has the list'],
        ['windows', 'security'],
      ),
    ],
  },
  whyUs: {
    eyebrow: 'Why us',
    title: 'What you get before you pay',
    subtitle: 'The listing, without the "trust us" fog.',
    usLabel: PLACEHOLDER_COPY.siteName,
    otherLabel: 'Generic listing',
    rows: [
      {
        title: 'Split prices',
        desc: 'The Deadlock license, Cloud DMA, and GREENWARD, Static Server, and AWS are separate costs. We do not mash them into one fake total.',
      },
      {
        title: 'Listed features only',
        desc: 'Aimbot, ESP, last-hit prediction, and auto-dodge are the features we actually list.',
      },
      {
        title: 'Single-PC Cloud DMA',
        desc: 'This listing is Hyper-V on one Windows PC. Not a DMA card and a second computer.',
      },
      {
        title: 'Checkout is ours',
        desc: 'The buttons open checkout. You pick 31 days or lifetime there.',
      },
    ],
    metrics: [
      { value: '$35', title: '31 days', desc: 'Listed Deadlock license price. Last checked December 2, 2026.' },
      { value: '$150', title: 'Lifetime', desc: 'Listed lifetime price. Cloud DMA is not hiding inside it.' },
      { value: '$50', title: 'Cloud DMA', desc: 'Its own lifetime license. The extra services are billed on their own.' },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'Three checks',
    titleHighlight: 'before you buy',
    intro:
      'Check Windows, Hyper-V, and the extra Cloud DMA cost before you open the cart for the license you actually want.',
    ctaPrimary: 'Compare monthly and lifetime prices',
    ctaSecondary: 'Windows and Hyper-V checklist',
    ctaPrimaryHref: '/deadlock-cheats-price/',
    ctaSecondaryHref: '/system-requirements/',
    steps: [
      {
        step: 'Step 1',
        title: 'Check Windows',
        desc: 'Windows 10 or 11, 64-bit, virtualization, Hyper-V, and those security features left on.',
      },
      {
        step: 'Step 2',
        title: 'Separate the costs',
        desc: 'The Deadlock license and the $50 Cloud DMA license are two different checkouts.',
      },
      {
        step: 'Step 3',
        title: 'Open checkout',
        desc: 'Pay at checkout, then follow the installer on this site. Not a random guide.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Compatibility',
    title: 'Listed Windows requirements',
    subtitle: 'What Cloud DMA asks of your PC. Confirm it here before you pay.',
    items: [
      'Windows 10 64-bit',
      'Windows 11 64-bit',
      'CPU virtualization',
      'Hyper-V role',
      '8 GB RAM minimum',
      'HVCI and Core Isolation',
      'TPM and Secure Boot',
      'Stable broadband',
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
        href: `${catalogBase}elite/`,
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Plans',
    title: 'Deadlock Cheat Plans and Pricing',
    subtitle:
      'Two checkouts, then three add-on services whose prices are not on this page.',
    viewAll: 'View utilities',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: '30 days or lifetime',
        desc: 'Placeholder core package description.',
        features: [
          'Plan A price TBD',
          'Plan B price TBD',
          'Module list placeholder',
          'Checkout picker placeholder',
        ],
        more: 0,
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        category: 'Add-on',
        title: 'Cloud DMA',
        subtitle: 'Single-PC Hyper-V',
        desc: 'Placeholder Cloud DMA description.',
        features: [
          'Add-on price TBD',
          'Setup notes placeholder',
          'Hardware notes placeholder',
          'Direct checkout placeholder',
        ],
        more: 0,
        href: '/cloud-dma/',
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
      { num: '01', label: 'ESP', title: 'Visibility filters', desc: 'Distance caps, team colors, and bone toggles in vendor docs.' },
      { num: '02', label: 'Loot', title: 'Category colors', desc: 'Container dots, drones, and small items called out separately.' },
      { num: '03', label: 'Menu', title: 'HUD density', desc: 'Inventory layout captured in the loadout still.' },
    ],
  },
  workflow: {
    eyebrow: 'Workflow',
    badge: '4 steps',
    titleBefore: 'From review to',
    titleHighlight: 'checkout',
    subtitle: 'Read it, price it, then pay. Not the other way around.',
    ctaLabel: 'See listed prices',
    ctaHref: '/deadlock-cheats-price/',
    ctaSecondary: 'Read Cloud DMA requirements',
    ctaSecondaryHref: '/cloud-dma/',
    items: [
      {
        num: '01',
        phase: 'Review',
        title: 'Read the feature set',
        desc: 'Start with hero ESP, the lane reads, aimbot, and whatever else they actually listed.',
      },
      {
        num: '02',
        phase: 'Compare',
        title: 'Open the feature pages',
        desc: 'The aimbot page and the ESP page each take one job and stick to it.',
      },
      {
        num: '03',
        phase: 'Decide',
        title: 'Add the required costs',
        desc: 'Add both licenses, then whatever extra services the cart still wants.',
      },
      {
        num: '04',
        phase: 'Pay',
        title: 'Finish at checkout',
        desc: 'Pick 31 days or lifetime at checkout. We do not choose that for you.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Publisher notes',
    items: [
      { num: '01', title: 'Independence', desc: 'Not affiliated with the game publisher; your product is named descriptively.' },
      { num: '02', title: 'Pricing', desc: 'Hero metrics show list prices—confirm totals on checkout.' },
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
        href: '/cloud-dma/',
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
        a: 'Skim the homepage cards, then the aimbot and ESP pages, before you open checkout.',
      },
      {
        num: '02',
        q: 'How do prices work?',
        a: 'The Deadlock license is listed at $35 for 31 days or $150 lifetime. Cloud DMA is a separate $50 lifetime license. The cart total is the one that counts.',
      },
      {
        num: '03',
        q: 'What PC do I need?',
        a: 'The Cloud DMA listing wants Windows 10 or 11, 64-bit, Hyper-V, virtualization, and at least 8 GB of RAM.',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: `Plain-language Deadlock feature, price, and setup notes on ${SITE_DOMAIN}.`,
    exploreLinks: [
      { href: '/deadlock-aimbot/', label: 'Aimbot', ariaLabel: 'Deadlock aimbot features' },
      { href: '/deadlock-esp/', label: 'ESP', ariaLabel: 'Deadlock ESP features' },
      { href: '/deadlock-cheats-price/', label: 'Pricing', ariaLabel: 'Deadlock cheat pricing' },
      { href: '/cloud-dma/', label: 'Cloud DMA', ariaLabel: 'Cloud DMA requirements' },
      { href: '/system-requirements/', label: 'Setup', ariaLabel: 'Deadlock cheat setup requirements' },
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
      description: `Who publishes ${SITE_DOMAIN}, what the Deadlock pages cover, and how we test screenshots.`,
      sections: [
        {
          heading: 'Publisher',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} is an independent site for the listed Deadlock product. It is not deadlockcheats.org, and it is not the game publisher or the seller.`,
            'We are not the game publisher. Licenses ship after you finish payment at checkout.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            'The six public guides cover the Deadlock feature set, aimbot, ESP, listed prices, Cloud DMA, and Windows setup.',
            'Support articles explain Windows builds, DMA add-ons when verified, and the difference between account and hardware enforcement.',
          ],
        },
        {
          heading: 'Proof we show shoppers',
          paragraphs: [
            'Screenshot slots stay empty until a verified still exists. Alt text will describe that still, not a feature the image does not show.',
            'Listed figures last checked December 2, 2026 are $35 for 31 days, $150 lifetime, and $50 for Cloud DMA lifetime. Checkout shows the binding total.',
            'When the game publisher ships a lighting or UI change, we replace stills and adjust copy instead of leaving outdated claims live.',
          ],
        },
        {
          heading: 'How guides stay independent',
          paragraphs: [
            'Navigation order follows shopper intent—ESP, aim, bans, requirements—not partner payouts.',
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
            `About ${PLACEHOLDER_COPY.siteName} documents who publishes ${SITE_DOMAIN} and which modules we screenshot on test rigs.`,
            'We publish the Deadlock product guides and sell the licenses described on this site.',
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
            'Preview prices such as TBD monthly or TBD lifetime appear in hero and FAQ copy only.',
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
            'Monthly previews bill every 31 days unless your receipt states a different renewal cadence.',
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