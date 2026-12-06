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
    { href: '/r6-esp/', label: 'ESP' },
    { href: '/r6-aimbot/', label: 'Aimbot' },
    { href: '/r6-cheat-pricing/', label: 'Pricing' },
    { href: '/cloud-dma/', label: 'Cloud DMA' },
    { href: '/r6-cheat-requirements/', label: 'Requirements' },
  ],
  hero: {
    status: 'PC listing',
    eyebrow: 'Rainbow Six Siege',
    titleLine1: 'Rainbow Six Siege Cheats',
    titleLine2: 'for PC',
    subtitle:
      'Listed player ESP, gadget markers, and aimbot controls, with Siege access prices and the separate Cloud DMA purchase kept apart.',
    ctaPrimary: 'Choose a product',
    ctaDiscord: '[Secondary button]',
    modesLabel: '[Modes label]',
    modes: ['[Mode one]', '[Mode two]'],
    metrics: [
      { label: 'Main plan', strong: 'From $35' },
      { label: 'Lifetime', strong: '$150' },
      { label: 'Cloud DMA', strong: '$50' },
      { label: 'Spoofer', strong: 'From $50' },
    ],
  },
  features: {
    eyebrow: 'Listed options',
    title: 'R6 cheat features at a glance',
    subtitle: 'Menu rows and in-match views from the provided images. Each card matches the picture on it.',
    items: [
      featureShot(
        0,
        'Listed groups',
        'ESP, aimbot, and a separate layer',
        'The Siege listing groups player markers, gadget markers, and aimbot controls. Cloud DMA is described as a separate purchase.',
        ['Player markers', 'Gadget markers', 'Aimbot controls'],
        ['Siege listing', 'Separate layer'],
      ),
      featureShot(
        1,
        'Player boxes',
        'Boxes beyond a dark wall',
        'Several red skeleton boxes, names, and distances are drawn on operators past a dark wall in the front-yard view.',
        ['Red skeleton boxes', 'Names and distances', 'Front-yard view'],
        ['Boxes', 'Names'],
      ),
      featureShot(
        2,
        'Skeleton display',
        'Five operators in a lineup',
        'Green skeletons and circles sit on Fuze, Thermite, Ash, Solid Snake, and Finka in an end-of-round lineup.',
        ['Green skeletons', 'Head circles', 'Five operators'],
        ['Lineup', 'Skeletons'],
      ),
      featureShot(
        3,
        'ESP menu',
        'Player, gadget, and radar rows',
        'The visuals menu shows Player ESP, a Corner box, Skeleton On, gadget toggles, and a 2D radar set to 40 meters.',
        ['Player ESP', 'Gadget toggles', 'Radar at 40m'],
        ['Menu', 'Radar'],
      ),
      featureShot(
        4,
        'In-round markers',
        'Media-center skeletons',
        'Green skeleton boxes and distance labels are drawn on operators during a media-center round.',
        ['Green boxes', 'Distance labels', 'Media center'],
        ['Round', 'Distances'],
      ),
      featureShot(
        5,
        'Aimbot rows',
        'FOV, smoothness, and a hitbox',
        'The aimbot listing includes smoothness, a field of view, and a hitbox. The captured menu, on the aimbot page, shows smoothness at 54, FOV at 8 degrees, and Bone set to Head.',
        ['Smoothness 54', 'FOV 8 degrees', 'Bone set to Head'],
        ['FOV', 'Hitbox'],
      ),
      featureShot(
        6,
        'Cloud status',
        'DMA and AWS marked connected',
        'Cloud DMA is a separate product. Its page shows a status panel with Cloud DMA and AWS marked connected, which is not a Hyper-V diagram.',
        ['Cloud DMA connected', 'AWS connected', 'Misc key rows'],
        ['Status', 'Connected'],
      ),
      featureShot(
        7,
        'Access lines',
        'Two Siege prices, one DMA price',
        'Siege access is listed at $35 for 31 days or $150 lifetime. Cloud DMA is listed at $50 lifetime on its own page.',
        ['31 days at $35', 'Lifetime at $150', 'DMA at $50'],
        ['$35', '$150'],
      ),
    ],
  },
  whyUs: {
    eyebrow: 'Listed apart',
    title: 'What stays a separate purchase',
    subtitle: 'Siege access, Cloud DMA, and the named add-ons are different vendor listings. This table does not add them into one price.',
    usLabel: 'Shown here',
    otherLabel: 'On the vendor page',
    rows: [
      {
        title: 'Siege duration',
        desc: '31 days at $35 and lifetime at $150 are both printed here. The choice between them is on the vendor checkout.',
      },
      {
        title: 'Cloud DMA',
        desc: 'Lifetime Cloud DMA is printed here at $50. It is not included in either Siege access price.',
      },
      {
        title: 'Named add-ons',
        desc: 'GREENWARD, Static Server, and AWS are named as extra. Their prices are not printed on the pages reviewed here.',
      },
      {
        title: 'HWID spoofer',
        desc: 'The spoofer is its own listing, at $50 for 31 days or $150 lifetime, separate from Siege access.',
      },
    ],
    metrics: [
      { value: '$35', title: '31 days', desc: 'Shorter Siege access line on the vendor page.' },
      { value: '$150', title: 'Lifetime', desc: 'Longer Siege access line on the vendor page.' },
      { value: '$50', title: 'Cloud DMA', desc: 'Lifetime price on the Cloud DMA page only.' },
    ],
  },
  setup: {
    eyebrow: 'Before checkout',
    titleLead: 'Check the listing',
    titleHighlight: 'before you pay',
    intro: 'Three checks from the vendor pages. These are not install steps.',
    ctaPrimary: 'See Siege access prices',
    ctaSecondary: 'See the DMA price',
    ctaPrimaryHref: '/r6-cheat-pricing/',
    ctaSecondaryHref: '/cloud-dma/',
    steps: [
      {
        step: 'Step 1',
        title: 'Read the feature list',
        desc: 'Player markers, gadget markers, and aimbot rows are on the Siege listing.',
      },
      {
        step: 'Step 2',
        title: 'Keep Cloud DMA separate',
        desc: 'The Siege page says Cloud DMA is needed, and its own page prices lifetime access at $50.',
      },
      {
        step: 'Step 3',
        title: 'Match the PC notes',
        desc: 'Windows 10 or 11, with HVCI, Core Isolation, TPM, and Secure Boot shown as on.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'PC notes',
    title: 'Listed PC checks',
    subtitle: 'Lines printed on the Siege and Cloud DMA pages. The full write-up is on the requirements guide.',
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
    eyebrow: 'Products',
    title: 'Two separate products',
    subtitle: 'Siege access and Cloud DMA are listed apart. Each card opens that product on the vendor site.',
    viewAll: 'View utilities',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: '[Card subtitle]',
        desc: '[Card paragraph]',
        features: [
          '[Feature one]',
          '[Feature two]',
          '[Feature three]',
          '[Feature four]',
        ],
        more: 0,
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        category: 'Add-on',
        title: '[Setup product name]',
        subtitle: '[Card subtitle]',
        desc: '[Card paragraph two]',
        features: [
          '[Feature one]',
          '[Feature two]',
          '[Feature three]',
          '[Add-on name]',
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
    ctaLabel: 'Compare the two Siege lines',
    ctaHref: '/r6-cheat-pricing/',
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
        title: 'Compare $35 and $150',
        desc: 'Those are the two Siege access lines. Cloud DMA is not inside either figure.',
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
        linkLabel: 'Open the requirements page',
        href: '/r6-cheat-requirements/',
      },
    ],
    ticketTitle: 'Include in tickets',
    ticketItems: [
      { title: 'Order email', desc: 'The address used at checkout and any receipt ID you received.' },
      { title: 'Product name', desc: 'Siege access, Cloud DMA, or the HWID spoofer, matching the receipt.' },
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
        q: 'What are the Siege access prices?',
        a: 'The Siege product lists 31 days at $35 and lifetime access at $150. Those figures do not include Cloud DMA or the HWID spoofer.',
      },
      {
        num: '02',
        q: 'What does Cloud DMA cost?',
        a: 'Cloud DMA is a separate lifetime listing at $50. GREENWARD, Static Server, and AWS are named as further purchases, and their prices were not on the page reviewed here.',
      },
      {
        num: '03',
        q: 'Which Windows notes are listed?',
        a: 'The listings name Windows 10 and Windows 11, with HVCI, Core Isolation, TPM, and Secure Boot shown as on. Cloud DMA also asks for Hyper-V on one PC.',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: "Feature and price listings for Zadeyo's Rainbow Six Siege products.",
    exploreLinks: [
      { href: '/r6-esp/', label: 'ESP notes', ariaLabel: 'ESP notes' },
      { href: '/r6-aimbot/', label: 'Aimbot notes', ariaLabel: 'Aimbot notes' },
      { href: '/r6-cheat-pricing/', label: 'Pricing notes', ariaLabel: 'Pricing notes' },
      { href: '/cloud-dma/', label: 'Cloud DMA notes', ariaLabel: 'Cloud DMA notes' },
      { href: '/hwid-spoofer/', label: 'Spoofer notes', ariaLabel: 'Spoofer notes' },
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
            '[Publisher paragraph]',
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
    browseCheats: 'Open checkout',
    browseCheatsMobile: 'Open checkout',
    homeAria: `${PLACEHOLDER_COPY.siteName} site header`,
    checkoutAria: 'Open checkout',
    discordAria: 'Community link',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};