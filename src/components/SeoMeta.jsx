import React, { useEffect, useContext, createContext } from 'react';
import { SITE_URL, SITE_NAME } from '../config/site';
import { canonicalUrl as toCanonical } from '../seo/meta';

/**
 * Prerender (SSR) ke time entry-server.jsx is context me ek collector deta hai,
 * jisme SeoMeta apna title/description/canonical/og/twitter likh deta hai, taaki wo
 * static HTML ke <head> me jaye (seo/headTags.js -> renderHeadTags()).
 * Browser me ye useEffect se head update karta hai.
 */
export const HeadCollectorContext = createContext(null);

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// '/img/a b.webp' -> 'https://domain/img/a%20b.webp' (og/twitter image hamesha absolute + encoded)
function absoluteImage(src) {
  const raw = (src || '').trim();
  if (!raw) return DEFAULT_OG_IMAGE;
  const abs = /^https?:\/\//i.test(raw) ? raw : `${SITE_URL}${raw.startsWith('/') ? '' : '/'}${raw}`;
  try { return encodeURI(decodeURI(abs)); } catch { return abs; }
}

export default function SeoMeta({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage,
  robots = null, // jaise 'noindex, follow' (search results jaise pages ke liye)
  schemaJson = null
}) {
  const collector = useContext(HeadCollectorContext);

  // Canonical hamesha us page ka apna absolute URL (slash policy ke saath) - query/hash nahi.
  const canonical = canonicalUrl ? toCanonical(canonicalUrl) : null;
  const image = absoluteImage(ogImage);

  // Server-side render: head data collect karo
  if (collector) {
    collector.current = { title, description, canonical, ogType, ogImage: image, robots, schemaJson };
  }

  useEffect(() => {
    if (title) document.title = title;

    const setNamed = (attr, key, val) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (val === null || val === undefined || val === '') {
        if (el && key === 'robots') el.remove();
        return;
      }
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setNamed('name', 'description', description);

    if (canonical) {
      let linkCan = document.querySelector('link[rel="canonical"]');
      if (!linkCan) {
        linkCan = document.createElement('link');
        linkCan.rel = 'canonical';
        document.head.appendChild(linkCan);
      }
      linkCan.href = canonical;
    }

    // Robots: har navigation par reset (pichle page ka noindex agle page par na chipke)
    setNamed('name', 'robots', robots);

    // Open Graph
    setNamed('property', 'og:site_name', SITE_NAME);
    setNamed('property', 'og:locale', 'en_IN');
    setNamed('property', 'og:title', title);
    setNamed('property', 'og:description', description);
    setNamed('property', 'og:type', ogType);
    setNamed('property', 'og:image', image);
    setNamed('property', 'og:url', canonical || window.location.href);

    // X (Twitter) card
    setNamed('name', 'twitter:card', 'summary_large_image');
    setNamed('name', 'twitter:title', title);
    setNamed('name', 'twitter:description', description);
    setNamed('name', 'twitter:image', image);

    let scriptTag = document.getElementById('route-schema-json');
    if (schemaJson) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'route-schema-json';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(schemaJson);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, canonical, ogType, image, robots, schemaJson]);

  return null;
}
