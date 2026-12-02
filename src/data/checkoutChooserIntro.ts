/** Unique chooser copy per route — avoids duplicate paragraphs across money pages in verify-unique-copy. */

const DEFAULT =
  'Pick a license below. Checkout opens on the next step after you confirm the product.';

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/deadlock-cheats-price/':
    'The prices above are the Deadlock license and the separate Cloud DMA license. Pick which checkout to open. You choose 31 days or lifetime there.',
  '/system-requirements/':
    'You checked Windows and Hyper-V. Now pick the Deadlock license or the Cloud DMA license. The spoofer listing does not name Deadlock, so confirm that one on its own checkout page.',
  '/features/':
    'Placeholder chooser copy for the features route. Replace with guidance that matches your SKU list.',
  '/fragpunk-cheats-pricing/':
    'Placeholder chooser copy for the pricing route. Confirm figures on the vendor cart before launch.',
  '/faq/':
    'Placeholder chooser copy for the FAQ route. Keep support answers separate from checkout buttons.',
};

export function checkoutChooserIntroForSlug(slug: string): string {
  return CHECKOUT_CHOOSER_INTRO[slug] ?? DEFAULT;
}

export const GO_CHECKOUT_INTRO =
  'Placeholder checkout hub copy. Wire deep links per SKU and explain the vendor hand-off.';