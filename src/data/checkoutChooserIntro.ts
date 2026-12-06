/** Short chooser copy keyed by page slug. */

export const GO_CHECKOUT_INTRO =
  'The vendor page asks for 31 days or lifetime. This page only asks which product.';

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/r6-cheat-pricing/': 'Choose Siege access, Cloud DMA, or the HWID spoofer. Duration is chosen on the vendor page.',
  '/r6-esp/': 'The ESP listing is part of Siege access. Cloud DMA and the spoofer are separate products.',
  '/r6-aimbot/': 'The aimbot rows are part of Siege access. Cloud DMA and the spoofer are separate products.',
  '/r6-cheat-requirements/': 'These notes are requirements only. Pick a product here if you continue to checkout.',
};

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  const key = slug.endsWith('/') ? slug : `${slug}/`;
  return CHECKOUT_CHOOSER_INTRO[key];
}
