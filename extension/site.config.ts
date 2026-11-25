/** The web player's production origin (app.vibramusic.store). */
export const PRODUCTION_ORIGIN = 'https://app.vibramusic.store';

/** The marketing/landing website address. */
export const LANDING_ORIGIN = 'https://vibramusic.store';

/** The Cloudflare Pages address. */
const PAGES_ORIGIN = 'https://web.vibramusic.store';

/** The Vite dev server (web/app/vite.config.ts pins the port). */
const DEV_ORIGIN = 'http://localhost:5173';

/**
 * The web app origins this extension serves. Every message is checked against
 * this list, and it becomes externally_connectable (Chromium), the relay's
 * content-script matches (Firefox) and the DNR rules' initiatorDomains.
 */
export const SITE_ORIGINS: string[] = (
  process.env.VIBRA_SITE_ORIGINS ??
  [PRODUCTION_ORIGIN, LANDING_ORIGIN, PAGES_ORIGIN, ...(process.env.VIBRA_STORE_BUILD === '1' ? [] : [DEV_ORIGIN])].join(',')
)
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

/**
 * Match patterns can't carry a port, so `http://localhost:5173` becomes
 * `http://localhost/*`. The exact origin, port included, is still enforced at
 * runtime against SITE_ORIGINS.
 */
export function matchPatternsFor(origins: string[]): string[] {
  return [...new Set(origins.map((o) => {
    const url = new URL(o);
    return `${url.protocol}//${url.hostname}/*`;
  }))];
}
