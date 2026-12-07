/**
 * SERVER ENTRY - build ke time prerender script (scripts/prerender.mjs) isse use karti hai.
 * Browser me ye file load nahi hoti.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import * as RouterDom from 'react-router-dom';
import App from './App';
import { HeadCollectorContext } from './components/SeoMeta';
import posts, { getTaxonomies } from './blog/registry';
import services from './services/registry';
import { SITE_URL, SITE_LASTMOD } from './config/site';
import { renderHeadTags } from './seo/headTags';

// react-router v6 me StaticRouter 'react-router-dom/server' me hai, v7 me main package me.
// (variable specifier: v7 me ye path exist nahi karta, isliye bundler isse resolve na kare)
let StaticRouter = RouterDom.StaticRouter;
export async function init() {
  if (!StaticRouter) {
    const serverEntry = 'react-router-dom/server.mjs'; // v6: exports map nahi hai, isliye extension ke saath
    const mod = await import(/* @vite-ignore */ serverEntry);
    StaticRouter = mod.StaticRouter || mod.default?.StaticRouter;
  }
}

export { SITE_URL, renderHeadTags };

export function render(url) {
  const head = { current: null };
  const html = renderToString(
    <HeadCollectorContext.Provider value={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadCollectorContext.Provider>
  );
  return { html, head: head.current };
}

// Jin pages ka static HTML banana hai (aur jo sitemap.xml me jayenge) unki list.
// Rule: yahan sirf wahi URL aate hain jinka canonical = unka apna URL (seo/meta.js, trailing slash ke saath).
// Blog posts aur services apne aap judte hain; category/tag pages sirf tab jab wo "indexable" ho
// (2+ posts, duplicate nahi - blog/registry.js getTaxonomies) - warna wo /blog/ par consolidate hote hain
// aur sitemap me aate hi nahi (Ahrefs "Non-canonical page in sitemap" error yahin se band hota hai).
export function getRoutes() {
  const { categories, tags } = getTaxonomies();
  const latestPost = posts.reduce((m, p) => {
    const d = p.updated_at || p.published_at || '';
    return d > m ? d : m;
  }, '');

  const pages = [
    { url: '/', lastmod: SITE_LASTMOD },
    { url: '/about-us/', lastmod: SITE_LASTMOD },
    { url: '/services/', lastmod: SITE_LASTMOD },
    // Pricing page temporarily hidden (file pages/PricingPage.jsx kept). To restore: re-add { url: '/pricing/' } here + routes in App.jsx.
    { url: '/portfolio/', lastmod: SITE_LASTMOD },
    { url: '/mohit-rahangdale/', lastmod: SITE_LASTMOD },
    { url: '/contact-us/', lastmod: SITE_LASTMOD },
    { url: '/blog/', lastmod: latestPost || SITE_LASTMOD },
    { url: '/privacy-policy/', lastmod: SITE_LASTMOD },
    { url: '/terms-and-conditions/', lastmod: SITE_LASTMOD },
    { url: '/refund-cancellation-policy/', lastmod: SITE_LASTMOD }
  ];

  return [
    ...pages,
    // Har service ka alag page (src/services/items/*.jsx se auto)
    ...services.map(s => ({ url: `/services/${s.slug}/`, lastmod: s.updated_at || SITE_LASTMOD })),
    ...posts.map(p => ({ url: `/blog/${p.slug}/`, lastmod: p.updated_at || p.published_at || SITE_LASTMOD })),
    ...categories.filter(c => c.indexable).map(c => ({ url: `/blog/category/${c.slug}/`, lastmod: c.lastmod || SITE_LASTMOD })),
    ...tags.filter(t => t.indexable).map(t => ({ url: `/blog/tag/${t.slug}/`, lastmod: t.lastmod || SITE_LASTMOD }))
  ];
}
