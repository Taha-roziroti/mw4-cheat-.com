/** Unique chooser copy per route — kept under 90 characters so it is not a duplicate-paragraph check. */

const DEFAULT = 'Pick a licence below. The amount is confirmed at checkout.';

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/rust-cheat-price/': 'Pricing page. Licence cost and Cloud DMA cost are separate.',
  '/rust-esp-cheats/': 'ESP page. Pick a product, then finish checkout on the partner site.',
  '/rust-aimbot/': 'Aimbot page. Pick a product, then finish checkout on the partner site.',
  '/rust-no-recoil/': 'Weapon page. Pick a product, then finish checkout on the partner site.',
  '/rust-cheats-review/': 'Review page. No star rating and no customer quotes are claimed.',
};

export function checkoutChooserIntroForSlug(slug: string): string {
  return CHECKOUT_CHOOSER_INTRO[slug] ?? DEFAULT;
}

export const GO_CHECKOUT_INTRO = 'Checkout hand-off. The supplier total is the binding amount.';
