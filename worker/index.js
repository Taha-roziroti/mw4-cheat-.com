/**
 * Cloudflare static assets reject absolute URLs in _redirects.
 * This worker runs first so http and www become a single 301 to https on the apex host.
 * Product checkout paths 302 to Zadeyo. Everything else is a static asset.
 */
import { resolveCheckoutPathRedirect } from '../src/config/checkout-redirects.mjs';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let hostRedirect = false;

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      hostRedirect = true;
    }

    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      hostRedirect = true;
    }

    if (hostRedirect) {
      return Response.redirect(url.toString(), 301);
    }

    const checkout = resolveCheckoutPathRedirect(url.pathname, url.search);
    if (typeof checkout === 'string' && checkout.startsWith('https://')) {
      return Response.redirect(checkout, 302);
    }

    return env.ASSETS.fetch(request);
  },
};
