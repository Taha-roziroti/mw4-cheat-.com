/**
 * Force HTTPS + apex host, then send product checkout paths straight to the affiliate URL.
 */
import { resolveCheckoutPathRedirect } from '../src/config/checkout-redirects.mjs';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  let needsRedirect = false;

  if (url.protocol === 'http:') {
    url.protocol = 'https:';
    needsRedirect = true;
  }

  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.slice(4);
    needsRedirect = true;
  }

  if (needsRedirect) {
    return Response.redirect(url.toString(), 301);
  }

  const checkoutRedirect = resolveCheckoutPathRedirect(url.pathname, url.search);
  if (checkoutRedirect) {
    return Response.redirect(checkoutRedirect, 302);
  }

  return context.next();
}
