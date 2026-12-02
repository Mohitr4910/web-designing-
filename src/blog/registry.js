/**
 * BLOG REGISTRY (auto)
 *
 * src/blog/posts/ folder me jo bhi .jsx file hogi, wo apne aap blog ban jayegi.
 * Koi list/array/database update karne ki zarurat nahi.
 *
 * Har post file me:
 *   export const meta = { title, excerpt, date, category, tags, image, readingTime, slug?, related? ... }
 *   related: ['slug-1', 'slug-2']  -> is post ke neeche "Related Articles" me yahi posts dikhenge (apni choice)
 *   export default function Post() { return (<>...article JSX...</>) }
 */
import { DEFAULT_AUTHOR } from '../config/site';

const modules = import.meta.glob('./posts/*.jsx', { eager: true });

export const slugify = (s = '') =>
  String(s)
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const posts = Object.entries(modules)
  .map(([path, mod]) => {
    const meta = mod.meta || {};
    const fileSlug = path.split('/').pop().replace(/\.jsx$/, '');
    const slug = meta.slug || fileSlug;

    if (!mod.default) {
      console.warn(`[blog] ${path}: default export (component) missing`);
      return null;
    }
    if (!meta.title) {
      console.warn(`[blog] ${path}: meta.title missing`);
    }

    const author = { ...DEFAULT_AUTHOR, ...(meta.author || {}) };
    const category = meta.category || 'General';
    const tags = (meta.tags || []).map(name => ({ name, slug: slugify(name) }));

    return {
      id: slug,
      slug,
      title: meta.title || slug,
      excerpt: meta.excerpt || '',
      featured_image: meta.image || '',
      reading_time_minutes: meta.readingTime || 5,
      published_at: meta.date || '',
      updated_at: meta.updated || meta.date || '',
      meta_title: meta.metaTitle || '',
      meta_description: meta.metaDescription || '',
      author_name: author.name,
      author_role: author.role,
      author_bio: author.bio,
      author_avatar: author.avatar,
      author_slug: slugify(author.name),
      category_name: category,
      category_slug: slugify(category),
      tags,
      related_slugs: Array.isArray(meta.related) ? meta.related : [],
      draft: !!meta.draft,
      Component: mod.default
    };
  })
  .filter(Boolean)
  .filter(p => !p.draft) // meta me draft: true likhoge to blog hide ho jayega
  .sort((a, b) => new Date(b.published_at || 0) - new Date(a.published_at || 0));

export function listPosts({ category, tag, author, search, page = 1, limit, perPage = 9 } = {}) {
  let filtered = posts;
  if (category) filtered = filtered.filter(p => p.category_slug === category);
  if (tag) filtered = filtered.filter(p => p.tags.some(t => t.slug === tag));
  if (author) filtered = filtered.filter(p => p.author_slug === author);
  if (search) {
    const s = String(search).toLowerCase();
    filtered = filtered.filter(
      p => p.title.toLowerCase().includes(s) || p.excerpt.toLowerCase().includes(s)
    );
  }

  // limit => sirf pehle N posts (homepage ke liye)
  if (limit) {
    return {
      posts: filtered.slice(0, Number(limit)),
      pagination: { current_page: 1, per_page: Number(limit), total: filtered.length, total_pages: 1 }
    };
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages);
  return {
    posts: filtered.slice((current - 1) * perPage, current * perPage),
    pagination: { current_page: current, per_page: perPage, total, total_pages: totalPages }
  };
}

export function getPost(slug) {
  const post = posts.find(p => p.slug === slug);
  if (!post) return null;

  // 1) Agar post ke meta me `related: [...]` diya hai to wahi posts (usi order me) dikhte hain
  const seen = new Set();
  const manual = post.related_slugs
    .map(s => posts.find(p => p.slug === s))
    .filter(p => p && p.slug !== slug && !seen.has(p.slug) && seen.add(p.slug))
    .slice(0, 6);

  // 2) Nahi diya to automatic: sirf same category ke latest 3 posts
  const related = manual.length
    ? manual
    : posts.filter(p => p.slug !== slug && p.category_slug === post.category_slug).slice(0, 3);

  return { ...post, related_posts: related, related_is_manual: manual.length > 0 };
}

/**
 * Category/tag pages ka data.
 *
 * INDEXABLE RULE (SEO): sirf wahi category/tag page Google ke liye "apna canonical + sitemap" paata hai
 *  - jisme kam se kam 2 posts hon (patla/thin page nahi), aur
 *  - jiske posts ka set kisi dusre category/tag page jaisa na ho (duplicate page nahi).
 * Baaki pages /blog/ par consolidate hote hain (canonical = /blog/) aur sitemap me nahi aate.
 * Isse "Non-canonical page in sitemap" error kabhi nahi banta - naye posts add hone par rule apne aap chalta hai.
 */
export function getTaxonomies() {
  const cats = new Map();
  const tags = new Map();
  const touch = (map, key, base, p) => {
    const e = map.get(key) || { ...base, post_count: 0, post_slugs: [], lastmod: '' };
    e.post_count += 1;
    e.post_slugs.push(p.slug);
    const d = p.updated_at || p.published_at || '';
    if (d && d > e.lastmod) e.lastmod = d;
    map.set(key, e);
  };
  posts.forEach(p => {
    touch(cats, p.category_slug, { id: p.category_slug, name: p.category_name, slug: p.category_slug }, p);
    p.tags.forEach(t => touch(tags, t.slug, { id: t.slug, name: t.name, slug: t.slug }, p));
  });

  const categories = [...cats.values()];
  const tagList = [...tags.values()];

  const seen = new Set();
  const mark = e => {
    const sig = [...e.post_slugs].sort().join('|');
    e.indexable = e.post_count >= 2 && !seen.has(sig);
    if (e.indexable) seen.add(sig);
  };
  categories.forEach(mark);
  tagList.forEach(mark);

  return { categories, tags: tagList };
}

export default posts;
