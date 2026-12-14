/**
 * SERVICES REGISTRY (auto) - blog registry jaisa hi system.
 *
 * FOLDER = HEADER MENU COLUMN:
 *   src/services/items/technology/*.jsx  -> "Technology" column
 *   src/services/items/industry/*.jsx    -> "Industry" column
 *   Naya folder banao (jaise items/healthcare/) -> menu me apne aap naya column ban jayega.
 *   Column ka naam: folder ke naam se (healthcare -> "Healthcare"), ya folder me _folder.js
 *   banao:  export default { title: 'Healthcare Websites', order: 3 };
 *   Folder ke naam me number prefix bhi chalega (01-technology) order ke liye.
 *   URL folder par depend nahi karta: file ka naam hi slug hai -> /services/<slug>/
 *
 * src/services/items/ ke andar (kisi bhi folder me) jo bhi .jsx file hogi, wo apne aap ek service ban jayegi:
 *   - /services/ listing me card
 *   - /services/<slug>/ ka alag page
 *   - sitemap.xml me entry (entry-server.jsx -> getRoutes())
 *   - Footer me link
 * Koi list/array update karne ki zarurat nahi. Naya service banane ke liye NEW_SERVICE_TEMPLATE.jsx dekho.
 */
const modules = import.meta.glob(['./items/*.jsx', './items/*/*.jsx'], { eager: true });
const folderMeta = import.meta.glob('./items/*/_folder.js', { eager: true });

// "01-web-technology" -> "Web Technology"
function prettify(name) {
  return name
    .replace(/^\d+[-_ ]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());
}

const services = Object.entries(modules)
  .map(([path, mod]) => {
    const meta = mod.meta || {};
    const parts = path.replace('./items/', '').split('/');
    const fileSlug = parts[parts.length - 1].replace(/\.jsx$/, '');
    const folder = parts.length > 1 ? parts[0] : '';
    if (!meta.title) console.warn(`[services] ${path}: meta.title missing`);
    return {
      slug: meta.slug || fileSlug,
      title: meta.title || fileSlug,
      order: Number.isFinite(meta.order) ? meta.order : 999,
      icon_svg: meta.icon || 'globe',
      short_description: meta.shortDescription || '',
      full_description: meta.fullDescription || meta.shortDescription || '',
      deliverables: meta.deliverables || [],
      technologies: meta.technologies || [],
      faqs: Array.isArray(meta.faqs) ? meta.faqs : [],
      meta_title: meta.metaTitle || '',
      meta_description: meta.metaDescription || '',
      updated_at: meta.updated || null,
      draft: !!meta.draft,
      fullPage: !!meta.fullPage,
      Component: mod.default || null,
      HeroImage: mod.HeroImage || null,
      folder,
      _file: fileSlug
    };
  })
  .filter(s => !s.draft)
  .sort((a, b) => a.order - b.order || a._file.localeCompare(b._file))
  .map((s, i) => ({ ...s, id: i + 1 }));

export function listServices() {
  return services;
}

// Folder-wise groups (header menu columns). Khali folder skip hota hai.
// Folder ke bahar (items/ me seedhe) wali files "Other" column me jaati hain.
export function listCategories() {
  const map = new Map();
  for (const sv of services) {
    if (!map.has(sv.folder)) {
      const fm = (folderMeta[`./items/${sv.folder}/_folder.js`] || {}).default || {};
      const numPrefix = sv.folder.match(/^(\d+)/);
      map.set(sv.folder, {
        key: sv.folder || 'other',
        title: fm.title || (sv.folder ? prettify(sv.folder) : 'Other'),
        order: Number.isFinite(fm.order) ? fm.order : numPrefix ? Number(numPrefix[1]) : sv.folder ? 500 : 900,
        services: []
      });
    }
    map.get(sv.folder).services.push(sv);
  }
  return [...map.values()].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getService(slug) {
  const s = services.find(x => x.slug === String(slug || '').replace(/\/+$/, ''));
  if (!s) return null;
  return { ...s, related: services.filter(x => x.slug !== s.slug).slice(0, 3) };
}

export const servicePath = slug => `/services/${slug}/`;

export default services;