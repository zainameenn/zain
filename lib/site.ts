// The single source of truth for the site's canonical host. Every canonical, og:url, JSON-LD id, sitemap <loc>,
// robots Sitemap line, RSS link and IndexNow call is built from this. Change the host here and nowhere else.
// Node scripts (scripts/*.mjs) read SITE_HOST out of this file with a regex, so keep it a plain string literal.
export const SITE_HOST = "www.zainameen.com";
export const SITE_URL = `https://${SITE_HOST}`;
