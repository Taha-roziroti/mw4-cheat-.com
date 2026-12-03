export declare const AFFILIATE_LINK_PLACEHOLDER: string;

export declare const CHECKOUT_URLS: {
  readonly mainProduct: string;
  readonly cloudDma: string;
  readonly hwidSpoofer: string;
  readonly skinChanger: string;
  readonly ugc: string;
};

export declare const CHECKOUT_BRIDGE_SLUGS: readonly string[];

export declare const CHECKOUT_PATH_REDIRECTS: ReadonlyMap<string, string>;

export declare function checkoutDestinationForSlug(slug: string): string | null;

export declare function isCheckoutBridgePath(pathname: string): boolean;

export declare function resolveCheckoutPathRedirect(
  pathname: string,
  search?: string,
): string | null;

export declare function checkoutRedirectLines(): string[];
