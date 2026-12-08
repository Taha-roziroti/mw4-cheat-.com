/** Short copy above the product picker on pages without a single default checkout SKU. */

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/': '[Section paragraph] Choose a product placeholder for the home route.',
  '/pricing/': '[Section paragraph] Choose a product placeholder for the pricing route.',
  '/feature-a/': '[Section paragraph] Choose a product placeholder for feature A.',
  '/feature-b/': '[Section paragraph] Choose a product placeholder for feature B.',
  '/requirements/': '[Section paragraph] Choose a product placeholder for the requirements route.',
  '/faq/': '[Section paragraph] Choose a product placeholder for the FAQ route.',
  '/support/': '[Section paragraph] Choose a product placeholder for the support route.',
};

export const GO_CHECKOUT_INTRO =
  '[Section paragraph] Choose a product placeholder for the checkout hub route.';

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  return CHECKOUT_CHOOSER_INTRO[slug];
}