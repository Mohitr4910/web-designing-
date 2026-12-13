import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ParticleHeading from '../components/ParticleHeading';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Zap,
  Phone,
  Palette,
  Code2,
  ShieldCheck
} from 'lucide-react';
import KeyFeaturesSection from '../components/KeyFeaturesSection';
import ServiceCard from '../components/ServiceCard';
import PortfolioGrid from '../components/PortfolioGrid';
import FaqAccordion from '../components/FaqAccordion';
import ResponsiveShowcase from '../components/ResponsiveShowcase/ResponsiveShowcase';
import heroBg from '../components/ResponsiveShowcase/assets/background.webp';
import tabletImg from '../components/ResponsiveShowcase/assets/tablet.webp';
import CyberMatrix3DMotion from '../components/CyberMatrix3DMotion';
import ParticleWarp3DMotion from '../components/ParticleWarp3DMotion';
import BlogCard from '../components/BlogCard';
import ContactForm from '../components/ContactForm';
import SeoMeta from '../components/SeoMeta';
import { api } from '../services/api';
import { SITE_URL } from '../config/site'; // should be https://weblaunchpro.in (no trailing slash)

// Poppins font (HomePage ke liye). Agar index.html me <link> already laga diya hai,
// to is @import ko hata sakte ho.
const POPPINS_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
.home-poppins, .home-poppins * { font-family: 'Poppins', ui-sans-serif, system-ui, sans-serif; }
.home-poppins .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
`;

// Hero ka tablet scroll karte hi ped se patte ki tarah jhoolta hua About section me aake land hota hai.
const ABOUT_FLIGHT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Sora:wght@600;700;800&display=swap');

/* ---- About content: font (heading Sora, body DM Sans) ---- */
.home-poppins .about-copy, .home-poppins .about-copy * { font-family: 'DM Sans', ui-sans-serif, system-ui, sans-serif; }
.home-poppins .about-copy .about-h, .home-poppins .about-copy .about-h * { font-family: 'Sora', 'DM Sans', ui-sans-serif, system-ui, sans-serif; letter-spacing: -0.02em; }

/* ---- About content: scroll reveal (JS .about-anim lagata hai, bina JS ke sab dikhta rahe) ---- */
.about-anim .about-rise {
  opacity: 0; transform: translateY(26px);
  transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1);
  transition-delay: calc(var(--i, 0) * 90ms);
}
.about-anim .about-rise--card { transform: translate(34px, 18px) scale(.97); }
.about-anim.about-in .about-rise { opacity: 1; transform: none; }

/* heading ke neeche rang bharti line */
.about-h-line { display: block; height: 4px; width: 0; border-radius: 4px; margin-top: 14px;
  background: linear-gradient(90deg, #2563eb, #06b6d4, #8b5cf6); transition: width 1s cubic-bezier(.22,1,.36,1) .5s; }
.about-in .about-h-line, .about-copy:not(.about-anim) .about-h-line { width: 84px; }

/* ---- Cards + prints ---- */
.about-card {
  --c: #2563eb; --c2: #06b6d4;
  position: relative; overflow: hidden; isolation: isolate;
  padding: 12px 14px; border-radius: 14px;
  background: #fff; border: 1px solid rgb(226 232 240);
  box-shadow: 0 1px 2px rgba(8,28,78,.05);
}
.about-card::before {            /* upar ki rangeen patti */
  content: ''; position: absolute; left: 0; right: 0; top: 0; height: 3px;
  background: linear-gradient(90deg, var(--c), var(--c2)); transform-origin: left; transform: scaleX(.35);
  transition: transform .5s cubic-bezier(.22,1,.36,1);
}
.about-card::after {             /* PRINT (pattern) – corner me, fade hota hua */
  content: ''; position: absolute; right: -6px; top: -6px; width: 120px; height: 120px; z-index: -1;
  background-image: var(--print); background-size: var(--print-size, 14px 14px);
  color: var(--c); opacity: .6;
  -webkit-mask-image: radial-gradient(circle at 100% 0%, #000 0%, transparent 70%);
          mask-image: radial-gradient(circle at 100% 0%, #000 0%, transparent 70%);
  transition: opacity .4s, transform .6s cubic-bezier(.22,1,.36,1);
}
.about-card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--c) 40%, white);
  box-shadow: 0 18px 40px -16px color-mix(in srgb, var(--c) 45%, transparent); }
.about-card:hover::before { transform: scaleX(1); }
.about-card:hover::after { opacity: .85; transform: scale(1.08) rotate(3deg); }
.about-card { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s, border-color .35s; }
.about-card__num {               /* bada halka number */
  position: absolute; right: 14px; bottom: -10px; font-family: 'Sora', sans-serif !important;
  font-weight: 800; font-size: 48px; line-height: 1; color: var(--c); opacity: .1; pointer-events: none;
}
.about-card__icon {
  display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 10px; margin-bottom: 8px;
  color: #fff; background: linear-gradient(135deg, var(--c), var(--c2));
  box-shadow: 0 8px 18px -8px var(--c); transition: transform .4s cubic-bezier(.34,1.56,.64,1);
}
.about-card:hover .about-card__icon { transform: rotate(-8deg) scale(1.1); }

.about-anim.about-in .about-card:hover { transform: translateY(-4px); transition-delay: 0ms; transition-duration: .35s; }

/* 4 alag prints */
.about-card--1 { --c: #2563eb; --c2: #38bdf8;
  --print: radial-gradient(currentColor 1.6px, transparent 1.8px); --print-size: 14px 14px; }                      /* dots */
.about-card--2 { --c: #7c3aed; --c2: #ec4899;
  --print: repeating-linear-gradient(135deg, currentColor 0 2px, transparent 2px 11px); --print-size: auto; }      /* tirchhi lines */
.about-card--3 { --c: #0891b2; --c2: #22d3ee;
  --print: repeating-radial-gradient(circle at 100% 0, transparent 0 9px, currentColor 9px 10.5px); --print-size: auto; } /* circles */
.about-card--4 { --c: #059669; --c2: #84cc16;
  --print: linear-gradient(currentColor 1.4px, transparent 1.4px), linear-gradient(90deg, currentColor 1.4px, transparent 1.4px); --print-size: 16px 16px; } /* grid */

/* chips */
.about-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 600;
  color: #0f2a6b; background: #fff; border: 1px solid rgb(219 234 254); box-shadow: 0 2px 8px -4px rgba(37,99,235,.35); }

@media (prefers-reduced-motion: reduce) {
  .about-anim .about-rise { opacity: 1 !important; transform: none !important; transition: none !important; }
  .about-h-line { width: 84px !important; transition: none !important; }
}

/* ---- Hero -> About wavy divider (static): left se neeche, right ki taraf upar uthti hui layered wave ---- */
.hero-wave { position: absolute; left: 0; right: 0; bottom: -2.5vw; height: clamp(110px, 15vw, 260px); z-index: 5; pointer-events: none; line-height: 0; }
.hero-wave svg { display: block; width: 100%; height: 100%; }

.about-flier {
  position: fixed; left: 0; top: 0; z-index: 40;
  pointer-events: none; user-select: none;
  visibility: hidden; will-change: transform; transform-origin: 50% 50%;
  filter: drop-shadow(0 18px 28px rgba(10, 0, 60, 0.35));
}
.about-tablet { filter: drop-shadow(0 24px 34px rgba(10, 0, 60, 0.35)); }
.about-tablet--landed { animation: about-tablet-float 5s ease-in-out infinite; }
@keyframes about-tablet-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
@media (max-width: 1023px) { .about-flier { display: none; } }
@media (prefers-reduced-motion: reduce) { .about-tablet--landed { animation: none; } }
`;

// element ki page-position (transform se unaffected)
function pageBox(el) {
  let x = 0, y = 0, n = el;
  while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));

export default function HomePage() {
  const flierRef = useRef(null);   // fixed "udta hua" tablet
  const slotRef = useRef(null);    // About section me landing jagah
  const slotImgRef = useRef(null); // landing ke baad dikhne wala tablet
  const copyRef = useRef(null);    // About ka text (scroll reveal)

  useEffect(() => {
    const el = copyRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return undefined;
    el.classList.add('about-anim');
    const io = new IntersectionObserver(
      ([en]) => { if (en.isIntersecting) { el.classList.add('about-in'); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const flier = flierRef.current;
    const slot = slotRef.current;
    const slotImg = slotImgRef.current;
    if (!flier || !slot || !slotImg) return undefined;

    const desktop = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let cur = null; // smooth chalne ke liye abhi ka progress

    const setHero = (visible) => {
      const t = document.querySelector('.wls__item--tablet');
      if (t) t.style.visibility = visible ? '' : 'hidden';
      document.querySelectorAll('.wls__label').forEach((g) => {
        if (g.textContent.trim() === 'Tablet') g.style.visibility = visible ? '' : 'hidden';
      });
    };

    const update = () => {
      raf = 0;
      const heroTablet = document.querySelector('.wls__item--tablet');

      // mobile / reduced-motion: koi flight nahi, tablet About me seedha dikhe
      if (!heroTablet || !desktop.matches || reduce.matches) {
        flier.style.visibility = 'hidden';
        setHero(true);
        slotImg.style.opacity = '';
        slotImg.classList.add('about-tablet--landed');
        return;
      }

      const sy = window.scrollY || window.pageYOffset || 0;
      const sx = window.scrollX || window.pageXOffset || 0;
      const vh = window.innerHeight;
      const S = pageBox(heroTablet);
      const T = pageBox(slot);
      if (!S.w || !T.w) return;

      const sCx = S.x + S.w / 2, sCy = S.y + S.h / 2;
      const tCx = T.x + T.w / 2, tCy = T.y + T.h / 2;

      // scroll 24px se shuru; landing jagah screen me neeche se aate hi tablet pahunch jaye
      const a = 24;
      const b = Math.max(a + 250, tCy - vh * 0.75);  // thoda jaldi land ho
      const target = clamp01((sy - a) / (b - a));
      // scroll ke peeche halka inertia: wheel ke jhatkon me bhi tablet smoothly chale
      if (cur === null) cur = target;
      cur += (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.0008) cur = target;
      const p = cur;
      if (cur !== target) raf = requestAnimationFrame(update);

      if (p <= 0) {            // abhi hero me hi hai
        flier.style.visibility = 'hidden';
        setHero(true);
        slotImg.style.opacity = '0';
        slotImg.classList.remove('about-tablet--landed');
        return;
      }
      if (p >= 1) {            // land ho gaya
        flier.style.visibility = 'hidden';
        setHero(false);
        slotImg.style.opacity = '1';
        slotImg.classList.add('about-tablet--landed');
        return;
      }

      // ---- udaan: tablet apni jagah se neeche nikalta hai, table pe rakha hua (screen upar) dikhta hai,
      //      phir bada hote hote seedha khada hoke landing jagah le leta hai ----
      const sm = (t) => { const c = clamp01(t); return c * c * (3 - 2 * c); };
      const u = p * p * p * (p * (p * 6 - 15) + 10);             // bahut smooth (smootherstep)
      // raasta: hero se neeche nikal ke left ki taraf bada arc, aakhir me neeche utar ke landing jagah
      const dx = sCx - tCx, dy = tCy - sCy;
      const c1x = sCx - 0.55 * dx, c1y = sCy + 0.25 * dy;
      const c2x = tCx + 0.05 * dx, c2y = tCy - 0.45 * dy;
      const w0 = (1 - u) * (1 - u) * (1 - u), w1 = 3 * u * (1 - u) * (1 - u), w2 = 3 * u * u * (1 - u), w3 = u * u * u;
      const cx = w0 * sCx + w1 * c1x + w2 * c2x + w3 * tCx;
      const cy = w0 * sCy + w1 * c1y + w2 * c2y + w3 * tCy;
      const s0 = S.w / T.w;                                      // landing size pe render, taki zoom me blur na ho
      const shrink = sm(p / 0.18) * (1 - sm((p - 0.45) / 0.5)); // nikalte hi chhota (0 -> 1 -> 0)
      const scale = (s0 + (1 - s0) * sm((p - 0.2) / 0.8)) * (1 - 0.65 * shrink); // phir screen badhti jaye
      const lie = sm(p / 0.25) * (1 - sm((p - 0.7) / 0.3));      // 0 -> 1 (table pe let gaya) -> 0 (khada)
      const tilt = sm(p / 0.22) * (1 - sm((p - 0.5) / 0.45));    // clockwise tilt, landing tak seedha
      const rotX = 62 * lie;                                     // screen upar ki taraf
      const rotZ = 30 * tilt;                                    // + = clockwise

      flier.style.width = T.w + 'px';
      flier.style.height = T.h + 'px';
      flier.style.transform =
        'translate3d(' + (cx - T.w / 2 - sx) + 'px,' + (cy - T.h / 2 - sy) + 'px,0) ' +
        'perspective(1100px) rotateX(' + rotX + 'deg) rotateZ(' + rotZ + 'deg) ' +
        'scale(' + scale + ')';
      flier.style.visibility = 'visible';
      setHero(false);
      slotImg.style.opacity = '0';
      slotImg.classList.remove('about-tablet--landed');
    };

    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (ro) ro.observe(document.body);
    const t1 = setTimeout(schedule, 400);
    const t2 = setTimeout(schedule, 1800);
    schedule();

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      if (ro) ro.disconnect();
      clearTimeout(t1); clearTimeout(t2);
      if (raf) cancelAnimationFrame(raf);
      setHero(true);
    };
  }, []);

  const services = api.getServices().slice(0, 8);
  const recentPosts = api.getPosts({ limit: 3 }).posts || [];

  const designProcessSteps = [
    { num: '01', title: 'Requirement Discussion', desc: 'We understand your business goals, target audience and the features your website needs to bring in enquiries.' },
    { num: '02', title: 'Website Planning', desc: 'Sitemap, user flows and conversion paths are planned so visitors reach the right page quickly.' },
    { num: '03', title: 'Wireframing', desc: 'Low-fidelity layouts set the content hierarchy before any visual design begins.' },
    { num: '04', title: 'UI/UX Design', desc: 'Typography, colour palette and micro-interactions are designed around your brand identity.' },
    { num: '05', title: 'Responsive Layout Design', desc: 'Layouts are tuned for mobile, tablet and desktop so the website works on every screen.' },
    { num: '06', title: 'Review & Feedback', desc: 'You review the design with us and we refine it before development starts.' },
    { num: '07', title: 'Final Design Approval', desc: 'Final design files, assets and component states are signed off and handed to development.' }
  ];

  const devProcessSteps = [
    { num: '01', title: 'Requirement Analysis', desc: 'Approved designs are translated into clear technical specifications.' },
    { num: '02', title: 'Technical Planning', desc: 'We choose the right framework, API structure and database design for your project.' },
    { num: '03', title: 'Frontend Development', desc: 'Semantic HTML5, reusable React components and smooth animations.' },
    { num: '04', title: 'Backend Development', desc: 'Secure PHP controllers, REST endpoints and session-based authentication.' },
    { num: '05', title: 'Database Integration', desc: 'MySQL schemas, relations, indexing and secure PDO connectivity.' },
    { num: '06', title: 'Functional & Responsive Testing', desc: 'Cross-browser, form, payment gateway and Core Web Vitals testing before launch.' },
    { num: '07', title: 'Deployment', desc: 'Cloud hosting setup, SSL certificate, server configuration and DNS.' },
    { num: '08', title: 'Maintenance', desc: 'Security updates, regular backups, uptime monitoring and ongoing support.' }
  ];

  const technologies = [
    { name: 'HTML5 & CSS3', cat: 'Markup & Styling', icon: '🌐' },
    { name: 'JavaScript (ES6+)', cat: 'Client Logic', icon: '⚡' },
    { name: 'React.js', cat: 'Frontend Development', icon: '⚛️' },
    { name: 'PHP 8.2+', cat: 'Backend Development', icon: '🐘' },
    { name: 'MySQL / MariaDB', cat: 'Relational Database', icon: '🗄️' },
    { name: 'WordPress', cat: 'Custom Themes & CMS', icon: '📝' },
    { name: 'Node.js & Vite', cat: 'Modern Tooling', icon: '🚀' },
    { name: 'Tailwind CSS', cat: 'Utility Styling', icon: '🎨' },
    { name: 'Razorpay / Stripe', cat: 'Payment Gateways', icon: '💳' }
  ];

  const whyChooseUsPoints = [
    { title: '100% Responsive Design', desc: 'Every website we build works smoothly on phones, tablets and desktops, so you never lose a visitor to a broken layout.' },
    { title: 'User-Friendly Navigation', desc: 'Clear menus and a logical page structure guide visitors straight to your services and contact form.' },
    { title: 'Custom Functionality', desc: 'Booking forms, calculators, dashboards, admin panels and other features built around how your business works.' },
    { title: 'Maintainable Code', desc: 'Clean, modular code that any developer can understand and extend as your business grows.' },
    { title: 'Cross-Browser Compatibility', desc: 'Tested on Chrome, Safari, Edge, Firefox and mobile browsers before every launch.' },
    { title: 'Performance-Conscious', desc: 'Optimised images, minified assets and caching for fast loading and better Core Web Vitals.' },
    { title: 'Secure Development', desc: 'Prepared statements, CSRF protection, secure headers and SSL encryption as standard.' },
    { title: 'Clear Communication', desc: 'Defined milestones, direct phone and WhatsApp access, and regular progress updates.' },
    { title: 'Dedicated Post-Launch Support', desc: 'Technical support, backups and updates after launch so your website keeps running smoothly.' }
  ];

  const aboutIcons = [Palette, Code2, Zap, ShieldCheck];
  const aboutHighlights = [
    { t: 'Human-Centered UI/UX', d: 'Clear visual hierarchy and layouts designed to keep visitors engaged and guide them to take action.' },
    { t: 'Modern Code Architecture', d: 'Clean PHP backends, secure database access and modular React components without unnecessary bloat.' },
    // { t: 'Performance Conscious', d: 'Fast page loading and optimised Core Web Vitals for better user experience and search visibility.' },
    // { t: 'Proactive Maintenance', d: 'Security updates, scheduled backups and direct phone or chat support after launch.' }
  ];

  const pageTitle = 'Top Website Development Company in India | WebLaunch-Pro';
  const pageDescription =
  'WebLaunch-Pro is a top website development company in India. We build custom, responsive, SEO-friendly websites and e-commerce stores. Get a free quote!';

  return (
    <div className="home-poppins">
      <style>{POPPINS_CSS}</style>
      <style>{ABOUT_FLIGHT_CSS}</style>

      {/* Udta hua tablet (sirf desktop pe, scroll ke saath hero se About tak) */}
      <img
        ref={flierRef}
        src={tabletImg}
        alt=""
        aria-hidden="true"
        draggable="false"
        className="about-flier"
      />

      <SeoMeta
        title={pageTitle}
        description={pageDescription}
        canonicalUrl="/"
        schemaJson={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': SITE_URL + '/#website',
              url: SITE_URL,
              name: 'WebLaunch-Pro',
              description: 'Top website development company in India offering website design, development, e-commerce and maintenance services.',
              inLanguage: 'en-IN',
              publisher: { '@id': SITE_URL + '/#organization' }
            },
            {
              '@type': ['Organization', 'ProfessionalService'],
              '@id': SITE_URL + '/#organization',
              name: 'WebLaunch-Pro',
              url: SITE_URL,
              logo: SITE_URL + '/logo.png',
              image: SITE_URL + '/og-image.jpg',
              telephone: '+919302770758',
              description: 'WebLaunch-Pro is a top website development company in India providing custom website design, full-stack development, WordPress, e-commerce websites and website maintenance for businesses.',
              areaServed: { '@type': 'Country', name: 'India' },
              serviceType: [
                'Website Development',
                'Website Design',
                'E-commerce Website Development',
                'WordPress Development',
                'Website Maintenance'
              ]
            },
            {
              '@type': 'WebPage',
              '@id': SITE_URL + '/#webpage',
              url: SITE_URL + '/',
              name: pageTitle,
              description: pageDescription,
              isPartOf: { '@id': SITE_URL + '/#website' },
              about: { '@id': SITE_URL + '/#organization' },
              inLanguage: 'en-IN'
            }
          ]
        }}
      />

      {/* B. Hero Section */}
      <section className="relative overflow-hidden bg-[#1a0a3a] text-white">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />

        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 md:pt-20 lg:pt-24 pb-28 md:pb-32 lg:pb-[clamp(9rem,13vw,13rem)] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">

            {/* Left Content */}
            <div className="relative isolate lg:col-span-5 space-y-6 text-center lg:text-left">
              {/* halka black shadow, sirf text ke peeche */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.38),transparent_70%)]"
              />

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/70 border border-cyan-400/30 text-cyan-300 text-xs font-semibold backdrop-blur-md shadow-lg shadow-cyan-500/10">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Website Design & Full-Stack Development Company</span>
              </div>

              {/* Only ONE H1 on the page */}
             <ParticleHeading
  as="h1"
  gatherDuration={2300}
  particleColor="#3b82f6"
  className="text-3xl sm:text-4xl lg:[font-size:clamp(1.6rem,2.7vw,2.6rem)] font-extrabold text-white tracking-tight leading-[1.15]"
  style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.55))' }}
>
  Top Website{' '}
  <br className="hidden lg:block" />
  Development Company{' '}
  <br className="hidden lg:block" />
  <span className="lg:whitespace-nowrap">
    in India –{' '}
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 whitespace-nowrap">
      WebLaunch-Pro
    </span>
  </span>
</ParticleHeading>
              {/* Mobile: heading ke theek neeche image */}
              <div className="lg:hidden">
                <ResponsiveShowcase bare />
              </div>
              <p
                className="text-sm sm:text-base xl:text-[1.05rem] text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                style={{ textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}
              >
                WebLaunch-Pro is a{' '}
                <strong className="text-white">top website development company in India</strong>{' '}
                helping startups, small businesses and growing brands get found online. We deliver{' '}
                <strong className="text-white">
                  custom website development, business website design, e-commerce development and WordPress development
                </strong>{' '}
                with fast loading, mobile-friendly and search-engine-ready code, so your website brings in real enquiries.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/contact-us/"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-base shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/portfolio/"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-white/20 backdrop-blur-md shadow-sm flex items-center justify-center gap-2 transition hover:-translate-y-0.5"
                >
                  <span>View Our Website Projects</span>
                </Link>
              </div>

              {/* Trust Micro-Badges */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-slate-200 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>100% Mobile Responsive</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Free SSL & Cloud Hosting</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Transparent Fixed Pricing</span>
                </div>
              </div>
            </div>

            {/* Right: animated device showcase (devices only, kata hua stage) */}
            <div className="hidden lg:block lg:col-span-7 relative">
              <ResponsiveShowcase bare />
            </div>

          </div>
        </div>

        {/* Wavy divider: hero ke neeche, About se pehle (static) */}
        <div className="hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
            {/* peeche ki halki layers */}
            <path fill="#ffffff" fillOpacity="0.16" d="M0 118 C220 118 330 42 540 50 C760 58 930 118 1150 58 C1270 26 1360 6 1440 0 V200 H0 Z" />
            <path fill="#ffffff" fillOpacity="0.32" d="M0 136 C220 136 340 62 540 68 C760 76 940 128 1160 76 C1280 48 1370 28 1440 16 V200 H0 Z" />
            {/* aage ki solid white (About ke background jaisi) */}
            <path fill="#ffffff" d="M0 156 C210 156 340 86 540 92 C760 99 950 142 1170 96 C1290 70 1380 52 1440 40 V200 H0 Z" />
          </svg>
        </div>
      </section>

      {/* C. Company Introduction – FULL WIDTH. Hero ka tablet yahin land hota hai */}
      <section
        id="about-intro"
        style={{ overflowX: 'clip' }}
        className="relative z-30 w-full pt-2 md:pt-0 pb-16 md:pb-24 -mt-4 md:-mt-8 bg-gradient-to-b from-white via-slate-50 to-white"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-center">

            {/* Yahan tablet land hota hai (koi card nahi) */}
            <div className="hidden lg:block lg:col-span-5 lg:order-1">
              {/* landing jagah (tablet ki size/position yahin se measure hoti hai) */}
              <div className="relative flex justify-center lg:-top-4 xl:-top-4">
                <div ref={slotRef} className="relative h-[460px] sm:h-[560px] lg:h-[620px] xl:h-[680px] aspect-[827/1288]">
                  <img
                    ref={slotImgRef}
                    src={tabletImg}
                    alt="WebLaunch-Pro responsive website design shown on a tablet"
                    width="827"
                    height="1288"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="about-tablet absolute inset-0 w-full h-full object-contain select-none"
                  />
                </div>
              </div>
            </div>

            {/* Content (full width) */}
            <div ref={copyRef} className="about-copy lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span
                className="about-rise inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full"
                style={{ '--i': 0 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
                </span>
                About WebLaunch-Pro
              </span>

              <div className="about-rise" style={{ '--i': 1 }}>
                <h2 className="about-h text-2xl sm:text-3xl xl:text-[2.15rem] font-extrabold text-[#081c4e] leading-[1.2]">
                  Your Trusted{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500">
                    Website Development Company
                  </span>{' '}
                  in India
                </h2>
                <img src={tabletImg} alt="WebLaunch-Pro responsive website design shown on a tablet" width="827" height="1288" loading="lazy" className="lg:hidden mt-6 mx-auto w-full max-w-[280px] h-auto" />
                <span className="about-h-line" aria-hidden="true" />
              </div>

              <p
                className="about-rise text-slate-600 leading-7 text-sm sm:text-[15px] pl-4 border-l-[3px] border-blue-500/70"
                style={{ '--i': 2 }}
              >
                Choosing the <strong className="font-semibold text-[#081c4e]">top website development company in India</strong> starts with finding a team that understands your business, not just code. WebLaunch-Pro builds websites that help businesses get found on Google, build trust with visitors and turn clicks into enquiries. Your website works as your 24/7 sales representative, so we plan it with a clear structure, strong visuals and fast performance.
              </p>
              <p className="about-rise text-slate-600 leading-7 text-sm sm:text-[15px]" style={{ '--i': 3 }}>
                Our website development company in India handles the complete journey: <strong className="font-semibold text-[#081c4e]">planning, UI/UX design, frontend and backend development, SEO-friendly setup, deployment and ongoing maintenance.</strong> Whether you need a simple business website, a WordPress site, an online store or a custom web application, you work with one team from idea to launch, from our base in Bhopal, Madhya Pradesh to clients across India.
              </p>

              <div className="about-rise flex flex-wrap gap-2.5" style={{ '--i': 4 }}>
                {['100% Mobile Responsive', 'Free SSL & Cloud Hosting', 'Transparent Fixed Pricing'].map((t) => (
                  <span key={t} className="about-chip">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    {t}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xl:gap-4 pt-1">
                {aboutHighlights.map((item, idx) => {
                  const Icon = aboutIcons[idx % aboutIcons.length];
                  return (
                    <div
                      key={item.t}
                      className={`about-card about-card--${idx + 1} about-rise about-rise--card`}
                      style={{ '--i': 5 + idx }}
                    >
                      <span className="about-card__icon"><Icon className="w-4 h-4" /></span>
                      <h3 className="font-bold text-[#081c4e] text-sm mb-0.5">{item.t}</h3>
                      <p className="text-xs text-slate-600 leading-snug">{item.d}</p>
                      <span className="about-card__num" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
                    </div>
                  );
                })}
              </div>

              <div className="about-rise pt-1" style={{ '--i': 9 }}>
                <Link
                  to="/about-us/"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#081c4e] text-white text-sm font-semibold shadow-lg shadow-blue-900/20 hover:bg-blue-700 transition-colors"
                >
                  <span>Learn more about WebLaunch-Pro</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* D. Core Website Services */}
      <section className="py-20 md:py-24 bg-[#f8fafc] border-t border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Website Development Services from a Leading Company in India
            </h2>
            <p className="text-slate-600 text-base md:text-lg">
              As a full-service website development company in India, we offer custom website design, business and corporate websites, e-commerce stores, WordPress development and website maintenance under one roof.
            </p>
          </div>

          {services.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((srv) => (
                <ServiceCard key={srv.id} service={srv} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/services/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-sm hover:bg-slate-50 shadow-sm transition"
            >
              <span>Explore All Website Development Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* E. Website Design Process */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-purple-100">
              From Concept to Design
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Our 7-Step Website Design Process
            </h2>
            <p className="text-slate-600 text-base">
              A simple, collaborative design process that keeps you involved at every stage, so the final website looks professional and matches your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {designProcessSteps.map((step) => (
              <div
                key={step.num}
                className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="text-3xl font-extrabold text-purple-600 mb-3 font-mono">{step.num}</div>
                <h3 className="text-base font-bold text-[#081c4e] mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* F. Website Development Process */}
      <section className="py-20 md:py-24 bg-[#f8fafc] border-t border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              Technical Execution
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Our 8-Step Website Development Process
            </h2>
            <p className="text-slate-600 text-base">
              Once the design is approved, our developers build, test and launch your website using modern frameworks, secure databases and a structured quality check.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {devProcessSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="text-3xl font-extrabold text-blue-600 mb-3 font-mono">{step.num}</div>
                <h3 className="text-base font-bold text-[#081c4e] mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* G. Key Features */}
      <KeyFeaturesSection />

      {/* J. Technologies */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3">
              Modern Tech Stack
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-3">
              Technologies Our Website Development Company Uses
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              We use proven, modern technologies for fast, secure and easy-to-maintain websites, from React and PHP to WordPress and payment gateway integrations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {technologies.map((t) => (
              <div
                key={t.name}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all flex items-center gap-3.5"
              >
                <span className="text-2xl" aria-hidden="true">{t.icon}</span>
                <div>
                  <h3 className="text-sm font-bold text-[#081c4e]">{t.name}</h3>
                  <p className="text-[11px] text-slate-500">{t.cat}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K. Why Choose Us */}
      <section className="py-20 md:py-24 bg-[#07132c] text-white relative overflow-hidden border-t border-b border-blue-900/40">
        <CyberMatrix3DMotion />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 bg-blue-950/80 px-4 py-1.5 rounded-full inline-block mb-3 border border-cyan-500/30 backdrop-blur-md shadow-md">
              Why Choose WebLaunch-Pro
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
              Why Choose WebLaunch-Pro as Your Website Development Company in India
            </h2>
            <p className="text-slate-300 text-base">
              Honest pricing, clean code and reliable support, so your website keeps working for your business long after launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUsPoints.map((pt) => (
              <div
                key={pt.title}
                className="bg-slate-900/70 backdrop-blur-md border border-blue-500/30 rounded-2xl p-7 hover:border-cyan-400 hover:bg-slate-900/90 hover:-translate-y-1 transition-all shadow-xl shadow-blue-950/40 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-cyan-300 mb-4 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{pt.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* L. Portfolio */}
      <section className="py-20 md:py-28 bg-white" id="portfolio">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              Our Work
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Website Projects Built by Our Founder
            </h2>
            <p className="text-slate-600 text-base">
              A selection of websites and web applications from our portfolio, built with React, Django, MySQL and secure payment gateways by a top website development company in India.
            </p>
          </div>

          <PortfolioGrid />
        </div>
      </section>

      {/* N. Contact CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-[#081c4e] text-white relative overflow-hidden border-t border-b border-blue-800/40">
        <ParticleWarp3DMotion />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Looking for a Top Website Development Company in India?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Tell us about your business and the website you want. We will suggest the right structure, timeline and budget, with no obligation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
            <Link
              to="/contact-us/"
              className="px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-[#081c4e] font-extrabold text-sm shadow-lg shadow-amber-500/20 transition hover:scale-105"
            >
              Discuss Your Project
            </Link>
            <a
              href="tel:+919302770758"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm flex items-center gap-2 backdrop-blur-md transition hover:scale-105"
            >
              <Phone className="w-4 h-4 text-cyan-300" />
              <span>+91 93027 70758</span>
            </a>
          </div>
        </div>
      </section>

      {/* O. FAQs */}
      <section className="py-20 md:py-24 bg-white" id="faqs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              FAQs
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Website Development Company in India: FAQs
            </h2>
            <p className="text-slate-600 text-base">
              Answers to common questions about website design and development cost, timelines, payment terms and support.
            </p>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* P. Latest Blog Posts */}
      {recentPosts && recentPosts.length > 0 && (
        <section className="py-20 md:py-24 bg-[#f8fafc] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
                  Blog
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight">
                  Latest Website Development Articles
                </h2>
              </div>
              <Link
                to="/blog/"
                className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5"
              >
                <span>Read All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Q. Contact Form */}
      <section className="py-20 md:py-28 bg-white" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block border border-blue-100">
                Contact Us
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#081c4e] tracking-tight leading-tight">
                Get a Free Quote for Your Website Development Project
              </h2>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Whether you need a 5-page business website or a full e-commerce store, WebLaunch-Pro can help. Fill in the form and we will reply with a clear, itemised estimate.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase">Call Us</div>
                    <a href="tel:+919302770758" className="text-base font-bold text-[#081c4e] hover:text-blue-600 transition">
                      +91 93027 70758
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase">WhatsApp</div>
                    <a href="https://wa.me/919302770758" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-[#081c4e] hover:text-emerald-600 transition">
                      +91 93027 70758
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}