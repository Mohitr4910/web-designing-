/**
 * SEO helpers - canonical, title aur description ek hi jagah se bante hain.
 * Ahrefs rules: title <= 60 chars, meta description 110-160 chars.
 *
 * Trailing-slash policy: sab URL slash ke saath (/blog/, /services/...).
 * Sitemap (entry-server.jsx getRoutes) aur canonical dono isi policy par chalte hain.
 */
import { SITE_URL, SITE_NAME } from '../config/site';

export const TITLE_MAX = 60;
export const DESC_MIN = 110;
export const DESC_MAX = 160;

/** Kisi bhi path/URL ko canonical absolute URL me badalta hai (query/hash hata kar, slash ke saath). */
export function canonicalUrl(input = '/') {
  let path = String(input || '/');
  if (/^https?:\/\//i.test(path)) {
    try { path = new URL(path).pathname; } catch { path = '/'; }
  }
  path = path.split('#')[0].split('?')[0];
  if (!path.startsWith('/')) path = '/' + path;
  path = path.replace(/\/{2,}/g, '/');
  // file extension wale URL (sitemap.xml, og-image.jpg) par slash nahi lagana
  if (!path.endsWith('/') && !/\.[a-z0-9]{2,5}$/i.test(path)) path += '/';
  return SITE_URL + path;
}

const clean = (s = '') => String(s).replace(/\s+/g, ' ').trim();

/** Word boundary par kaat-ta hai, beech me kabhi word nahi todta. */
function cutAtWord(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(' ');
  let out = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut.slice(0, max)).trim();
  return out.replace(/[\s,;:\-–—|]+$/, '');
}

/**
 * "Title | WebLaunch-Pro" - agar suffix lagane se 60 se upar jaye to suffix hata deta hai,
 * aur phir bhi lamba ho to word boundary par chhota karta hai.
 */
export function seoTitle(base, suffix = ` | ${SITE_NAME}`) {
  const b = clean(base);
  const withSuffix = b + suffix;
  if (withSuffix.length <= TITLE_MAX) return withSuffix;
  if (b.length <= TITLE_MAX) return b;
  return cutAtWord(b, TITLE_MAX);
}

/**
 * Description ko 110-160 chars me rakhta hai.
 * Chhota ho to `fillers` me se sentences jod deta hai, lamba ho to word boundary par kaat deta hai.
 */
export function seoDescription(text, fillers = []) {
  let d = clean(text);
  const list = Array.isArray(fillers) ? fillers : [fillers];
  for (const f of list) {
    if (d.length >= DESC_MIN) break;
    const add = clean(f);
    if (add) d = `${d.replace(/[\s]+$/, '')}${/[.!?]$/.test(d) ? '' : '.'} ${add}`;
  }
  if (d.length > DESC_MAX) {
    d = cutAtWord(d, DESC_MAX - 1);
    if (!/[.!?]$/.test(d)) d += '.';
    if (d.length > DESC_MAX) d = cutAtWord(d, DESC_MAX - 1);
  }
  return d;
}

/** Standard closing line jo chhote descriptions ko 110+ tak pahunchati hai. */
export const DESC_FILLERS = [
  `${SITE_NAME} builds fast, SEO-ready websites for businesses across India.`,
  'Get a free quote today.'
];
