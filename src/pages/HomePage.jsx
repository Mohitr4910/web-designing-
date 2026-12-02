import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Phone
} from 'lucide-react';
import KeyFeaturesSection from '../components/KeyFeaturesSection';
import PricingSection from '../components/PricingSection';
// import EcommercePricingSection from '../components/EcommercePricingSection';
import ServiceCard from '../components/ServiceCard';
import PortfolioGrid from '../components/PortfolioGrid';
import TestimonialsSlider from '../components/TestimonialsSlider';
import FaqAccordion from '../components/FaqAccordion';
import Developer3DMotionBackground from '../components/Developer3DMotionBackground';
import CyberMatrix3DMotion from '../components/CyberMatrix3DMotion';
import ParticleWarp3DMotion from '../components/ParticleWarp3DMotion';
import BlogSlider from '../components/BlogSlider';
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

export default function HomePage() {
  const services = api.getServices().slice(0, 8);
  const recentPosts = api.getPosts({ limit: 12 }).posts || [];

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

  const aboutHighlights = [
    { t: 'Human-Centered UI/UX', d: 'Clear visual hierarchy and layouts designed to keep visitors engaged and guide them to take action.' },
    { t: 'Modern Code Architecture', d: 'Clean PHP backends, secure database access and modular React components without unnecessary bloat.' },
    { t: 'Performance Conscious', d: 'Fast page loading and optimised Core Web Vitals for better user experience and search visibility.' },
    { t: 'Proactive Maintenance', d: 'Security updates, scheduled backups and direct phone or chat support after launch.' }
  ];

  const pageTitle = 'Website Development Agency in India | WebLaunchPro';
  const pageDescription =
  'WebLaunchPro builds custom, responsive and SEO-friendly websites in India: website design, React, PHP, WordPress and e-commerce development. Get a free quote!';

  return (
    <div className="home-poppins">
      <style>{POPPINS_CSS}</style>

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
              name: 'WebLaunchPro',
              description: 'Website development agency in India offering website design, development, e-commerce and maintenance services.',
              inLanguage: 'en-IN',
              publisher: { '@id': SITE_URL + '/#organization' }
            },
            {
              '@type': ['Organization', 'ProfessionalService'],
              '@id': SITE_URL + '/#organization',
              name: 'WebLaunchPro',
              url: SITE_URL,
              logo: SITE_URL + '/logo.png',
              image: SITE_URL + '/og-image.jpg',
              telephone: '+919302770758',
              description: 'WebLaunchPro is a website development agency in India providing custom website design, full-stack development, WordPress, e-commerce websites and website maintenance for businesses.',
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
      <section className="relative overflow-hidden bg-[#060f24] text-white pt-14 pb-20 md:pt-24 md:pb-32 border-b border-blue-900/40">
        <Developer3DMotionBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/80 border border-cyan-400/30 text-cyan-300 text-xs font-semibold backdrop-blur-md shadow-lg shadow-cyan-500/10">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Website Design & Full-Stack Development Company</span>
              </div>

              {/* Only ONE H1 on the page */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
                Website Development Agency in India –{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300">
                  WebLaunchPro
                </span>
              </h1>


<p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
  WebLaunchPro is a{" "}
  <strong className="text-white">
    website development agency in India
  </strong>{" "}
  providing professional{" "}
  <strong className="text-white">
    custom website development, business website design,
    e-commerce development, WordPress development
  </strong>{" "}
  and{" "}
  <strong className="text-white">
    web application development
  </strong>
  . We build fast, responsive and secure websites tailored
  to your business goals, helping startups, small businesses
  and growing brands establish a strong online presence.
</p>


              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/contact-us/"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-base shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/portfolio/"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-white/20 backdrop-blur-md shadow-sm flex items-center justify-center gap-2 transition hover:-translate-y-0.5"
                >
                  <span>View Our Website Projects</span>
                </Link>
              </div>

              {/* Trust Micro-Badges */}
              <div className="pt-6 border-t border-blue-900/60 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-300 font-medium">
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

            {/* Right Graphic Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">

                <div className="relative bg-slate-900/85 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-cyan-500/30 z-10 shadow-cyan-950/50">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400/90 shadow-sm shadow-red-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400/90 shadow-sm shadow-amber-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-400/90 shadow-sm shadow-emerald-500/50"></div>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-300/80 bg-blue-950/60 px-2.5 py-0.5 rounded border border-blue-800/60">
                      weblaunchpro.in
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="h-32 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 p-4 text-white flex flex-col justify-between shadow-lg">
                      <span className="text-xs uppercase tracking-wider font-semibold opacity-90">Custom Web Solutions</span>
                      <div>
                        <div className="text-lg font-bold">Fast-Loading Websites</div>
                        <div className="text-xs text-blue-100">Optimised for Core Web Vitals & mobile screens</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
                        <div className="text-xs text-slate-400">Security</div>
                        <div className="text-base font-bold text-emerald-400">SSL Secured</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
                        <div className="text-xs text-slate-400">Responsive Ready</div>
                        <div className="text-base font-bold text-cyan-400">100% Fluid</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-slate-900/95 backdrop-blur-xl rounded-xl p-4 shadow-xl border border-emerald-500/30 flex items-center gap-3 z-20">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold border border-emerald-500/30">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Fast Deployment</div>
                    <div className="text-[11px] text-slate-400">7-10 Days Turnaround</div>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 bg-slate-900/95 backdrop-blur-xl rounded-xl p-4 shadow-xl border border-blue-500/30 flex items-center gap-3 z-20">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-cyan-300 flex items-center justify-center font-bold border border-blue-500/30">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">1 Year Support</div>
                    <div className="text-[11px] text-slate-400">Direct Phone & Chat</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* C. Company Introduction (FIXED: image no longer cropped) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Image + caption */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-[#081c4e]">
                <img
                  src="/Cyberpunk India Holographic Network.webp"
                 alt="Digital technology and connected web development network"
                  width="800"
                  height="400"
                  loading="lazy"
                  className="w-full h-auto block"
                />
                <div className="px-5 py-4 bg-gradient-to-r from-[#081c4e] to-blue-900">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-cyan-300">
                    Engineering Excellence
                  </span>
                  <p className="text-base sm:text-lg font-semibold text-white leading-snug">
                    Built for Real-World Reliability
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block">
                About WebLaunchPro
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#081c4e] tracking-tight leading-tight">
                Your Trusted Website Development Agency in India
              </h2>

              <p className="text-slate-600 leading-7 text-[15px] sm:text-base">
                WebLaunchPro is a website development agency in India focused on one thing: building websites that help businesses get found, build trust and generate enquiries. Your website is your 24/7 sales representative, and we design and develop it that way, with a clear structure, strong visuals and fast performance.
              </p>
              <p className="text-slate-600 leading-7 text-[15px] sm:text-base">
                Our team handles the complete journey, from planning and UI/UX design to frontend and backend development, SEO-friendly setup, deployment and ongoing maintenance. Whether you need a simple business website, a WordPress site, an online store or a custom web application, you work with one team from idea to launch.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {aboutHighlights.map((item) => (
                  <div
                    key={item.t}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all"
                  >
                    <h3 className="font-semibold text-[#081c4e] text-sm mb-1.5">{item.t}</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about-us/"
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700 group"
                >
                  <span>Learn more about WebLaunchPro</span>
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
              Services from a Full-Service Website Development Agency
            </h2>
            <p className="text-slate-600 text-base md:text-lg">
              As a full-service website development agency in India, we offer custom website design, business and corporate websites, e-commerce stores, WordPress development and website maintenance under one roof.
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

      {/* H. Website Pricing */}
      <PricingSection />

      {/* I. E-commerce Pricing (commented out - un-comment import and tag to display) */}
      {/* <EcommercePricingSection /> */}

      {/* J. Technologies */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3">
              Modern Tech Stack
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-3">
              Technologies Our Website Development Agency Uses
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
              Why Choose WebLaunchPro
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
              Why Choose WebLaunchPro as Your Website Development Agency in India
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
              Projects Delivered by Our Website Development Agency
            </h2>
            <p className="text-slate-600 text-base">
              A selection of responsive business websites, custom portals and e-commerce stores built by our website development team.
            </p>
          </div>

          <PortfolioGrid />
        </div>
      </section>

      {/* M. Testimonials */}
      <section className="py-20 md:py-24 bg-[#f8fafc] border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              Client Feedback
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              What Our Clients Say About WebLaunchPro
            </h2>
            <p className="text-slate-600 text-base">
              Feedback from business owners and managers who trusted WebLaunchPro with their website design and development.
            </p>
          </div>

          <TestimonialsSlider />
        </div>
      </section>

      {/* N. Contact CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-[#081c4e] text-white relative overflow-hidden border-t border-b border-blue-800/40">
        <ParticleWarp3DMotion />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Looking for a Website Development Agency in India?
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
              Website Development Agency FAQs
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

            <BlogSlider posts={recentPosts} />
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
                Whether you need a 5-page business website or a full e-commerce store, WebLaunchPro can help. Fill in the form and we will reply with a clear, itemised estimate.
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