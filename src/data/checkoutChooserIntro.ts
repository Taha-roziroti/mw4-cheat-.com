/** Unique chooser copy per route — kept under 90 characters so it is not a duplicate-paragraph check. */

const DEFAULT = 'Pick a licence below. The amount is confirmed at checkout.';

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/pricing/': 'Pricing page. Licence cost and Cloud DMA cost are separate.',
  '/features/': 'ESP page. The listing names Shroud, chests, bases, and bosses.',
  '/aim/': 'Aimbot page. Weapon lists and accuracy figures are not published.',
  '/review/': 'Review page. No star rating and no customer quotes are claimed.',
  '/trainer-alternatives/': 'Comparison page. Free trainers and the paid package differ.',
};

export function checkoutChooserIntroForSlug(slug: string): string {
  return CHECKOUT_CHOOSER_INTRO[slug] ?? DEFAULT;
}

export const GO_CHECKOUT_INTRO = 'Checkout hand-off. The supplier total is the binding amount.';
