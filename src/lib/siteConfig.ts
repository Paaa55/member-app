/**
 * Canonical public site URL resolution for SEO metadata, sitemap, robots, and JSON-LD.
 *
 * Priority:
 * 1. Explicit `NEXT_PUBLIC_SITE_URL` (recommended once custom domain is attached)
 * 2. Vercel production domain (`VERCEL_PROJECT_PRODUCTION_URL`)
 * 3. Current production fallback URL
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, '');
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const normalized = vercelProd.startsWith('http') ? vercelProd : `https://${vercelProd}`;
    return normalized.replace(/\/+$/, '');
  }

  return 'https://member-app-five-pied.vercel.app';
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = 'เตือนใจพาณิชย์ · Tuenjai Panit Group';
