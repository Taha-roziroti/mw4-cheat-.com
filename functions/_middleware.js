/**
 * Force HTTPS + apex host on Cloudflare Pages (zone Always Use HTTPS may also be on).
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  let needsRedirect = false;

  if (url.protocol === 'http:') {
    url.protocol = 'https:';
    needsRedirect = true;
  }

  if (url.hostname === 'www.rust-cheats.org') {
    url.hostname = 'rust-cheats.org';
    needsRedirect = true;
  }

  if (needsRedirect) {
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
