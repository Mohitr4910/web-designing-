/**
 * Prerender ke liye: SeoMeta ka collected head object -> poora <head> tags ka HTML string.
 * scripts/prerender.mjs me bas yahi string <head> me daalni hai (README_SEO_FIX.md dekho).
 */
const esc = (v = '') =>
  String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderHeadTags(head) {
  if (!head) return '';
  const { title, description, canonical, ogType, ogImage, robots, schemaJson } = head;
  const t = [];
  if (title) t.push(`<title>${esc(title)}</title>`);
  if (description) t.push(`<meta name="description" content="${esc(description)}" />`);
  if (canonical) t.push(`<link rel="canonical" href="${esc(canonical)}" />`);
  if (robots) t.push(`<meta name="robots" content="${esc(robots)}" />`);
  t.push(`<meta property="og:site_name" content="WebLaunch-Pro" />`);
  t.push(`<meta property="og:locale" content="en_IN" />`);
  if (ogType) t.push(`<meta property="og:type" content="${esc(ogType)}" />`);
  if (title) t.push(`<meta property="og:title" content="${esc(title)}" />`);
  if (description) t.push(`<meta property="og:description" content="${esc(description)}" />`);
  if (canonical) t.push(`<meta property="og:url" content="${esc(canonical)}" />`);
  if (ogImage) t.push(`<meta property="og:image" content="${esc(ogImage)}" />`);
  t.push(`<meta name="twitter:card" content="summary_large_image" />`);
  if (title) t.push(`<meta name="twitter:title" content="${esc(title)}" />`);
  if (description) t.push(`<meta name="twitter:description" content="${esc(description)}" />`);
  if (ogImage) t.push(`<meta name="twitter:image" content="${esc(ogImage)}" />`);
  if (schemaJson) {
    const json = JSON.stringify(schemaJson).replace(/</g, '\\u003c');
    t.push(`<script type="application/ld+json" id="route-schema-json">${json}</script>`);
  }
  return t.join('\n    ');
}
