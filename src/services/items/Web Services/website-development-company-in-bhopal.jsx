import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layout, Code, ShoppingCart, Users, LayoutDashboard, Target, Search, Globe, RefreshCw, Wrench,
  Zap, Smartphone, MousePointerClick, ShieldCheck, MessageCircle, Phone, ClipboardList, FileText,
  PenTool, Rocket, CheckCircle2, ArrowRight, MapPin, Stethoscope, GraduationCap, Store, Utensils,
  Home, BookOpen, Lightbulb, Handshake, Clock, BadgeCheck, Headphones, GraduationCap as Training
} from 'lucide-react';
import { SITE_NAME } from '../../../config/site';

export const meta = {
  title: 'Website Development Company in Bhopal',
  icon: 'globe',
  shortDescription:
    'Fast, mobile-friendly and search-ready websites for Bhopal businesses, startups and growing brands. From design to launch, we handle everything so you can focus on your business.',
  fullDescription:
    `${SITE_NAME} is a Bhopal-based web development company that builds websites which actually bring you customers, not just ones that look good. We handle design, development, e-commerce, CRM, SEO-friendly structure, launch and support for local businesses, startups and growing brands across Madhya Pradesh.`,
  deliverables: [
    'Modern design that matches your brand',
    'Fast, secure and scalable development',
    'Mobile-first, responsive on every screen',
    'SEO-friendly structure and clean code',
    'Call, WhatsApp and enquiry buttons placed where they work',
    'Training and support after launch'
  ],
  technologies: ['React', 'WordPress', 'E-Commerce', 'Razorpay', 'Custom CRM', 'SEO-Ready'],
  faqs: [
    {
      q: 'How much does website development cost in Bhopal?',
      a: 'The cost depends on the type of website, the number of pages and the features you need. A simple business website costs much less than an e-commerce store or a custom CRM. Contact us with your requirements and we will share a clear quote with no hidden charges.'
    },
    {
      q: 'How long does it take to build a website?',
      a: 'A standard business website usually takes 1 to 3 weeks. E-commerce sites, custom dashboards and CRM systems take longer depending on the features. We will give you a clear timeline before we start.'
    },
    {
      q: 'Will my website be mobile-friendly?',
      a: 'Yes. Every website we build is fully responsive and works smoothly on mobile phones, tablets and desktops.'
    },
    {
      q: 'Can I update the website myself after it is built?',
      a: 'Absolutely. We provide an easy admin panel or CMS so you can change text, images, products and blogs on your own. We also give you a quick walkthrough after launch.'
    },
    {
      q: 'Do you provide support after the website goes live?',
      a: 'Yes. We offer maintenance plans that include updates, backups, security monitoring and technical support, so your website keeps running smoothly.'
    },
    {
      q: 'Can you build a custom CRM or software for my business?',
      a: 'Yes. We build custom CRM systems and web applications based on how your business works, including lead tracking, customer records, follow-up reminders and reports.'
    }
  ],
  metaTitle: 'Best Website Development Company in Bhopal | WebLaunch-Pro',
  metaDescription:
    'WebLaunch-Pro builds fast, mobile-friendly, SEO-ready websites, e-commerce stores and CRMs for Bhopal businesses. Clear pricing. Get a free quote.',
  updated: '2026-12-07'
};

/* ---------- small helpers (important! overrides keep blog-content styles from leaking in) ---------- */

function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full inline-block">
        {eyebrow}
      </span>
      <h2 className="!mt-3 !mb-0 !text-2xl sm:!text-3xl !font-extrabold !text-[#081c4e] !leading-tight">{title}</h2>
      {sub && <p className="!mt-3 !mb-0 !text-base !leading-relaxed text-slate-600">{sub}</p>}
    </div>
  );
}

function IconBox({ children, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 border-blue-100 text-blue-600',
    cyan: 'bg-cyan-50 border-cyan-100 text-cyan-600',
    indigo: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    amber: 'bg-amber-50 border-amber-100 text-amber-600',
    emerald: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    rose: 'bg-rose-50 border-rose-100 text-rose-600',
    purple: 'bg-purple-50 border-purple-100 text-purple-600'
  };
  return (
    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${tones[tone]}`}>
      {children}
    </div>
  );
}

function Card({ icon: Icon, tone, title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <IconBox tone={tone}><Icon className="w-5 h-5" /></IconBox>
      <h3 className="!mt-4 !mb-0 !text-base !font-bold !text-[#081c4e] !leading-snug">{title}</h3>
      <p className="!mt-2 !mb-0 !text-sm !leading-relaxed text-slate-600">{children}</p>
    </div>
  );
}

/* ---------- inline illustration (no external image needed) ---------- */

function HeroIllustration({ p = '' }) {
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Responsive website design shown on desktop and mobile screens" className="w-full h-auto !my-0 !rounded-none">
      <defs>
        <linearGradient id={`${p}wb-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef4ff" />
          <stop offset="1" stopColor="#f8faff" />
        </linearGradient>
        <linearGradient id={`${p}wb-hero`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <rect width="560" height="360" rx="24" fill={`url(#${p}wb-bg)`} />
      <circle cx="60" cy="50" r="90" fill="#dbeafe" opacity=".55" />
      <circle cx="520" cy="320" r="110" fill="#e0e7ff" opacity=".6" />

      {/* desktop browser */}
      <g>
        <rect x="50" y="56" width="400" height="248" rx="14" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
        <path d="M50 70a14 14 0 0 1 14-14h372a14 14 0 0 1 14 14v18H50z" fill="#f1f5f9" />
        <circle cx="70" cy="72" r="4.5" fill="#fca5a5" />
        <circle cx="86" cy="72" r="4.5" fill="#fcd34d" />
        <circle cx="102" cy="72" r="4.5" fill="#86efac" />
        <rect x="124" y="65" width="230" height="14" rx="7" fill="#fff" stroke="#e2e8f0" />
        <rect x="136" y="70" width="90" height="4" rx="2" fill="#cbd5e1" />

        {/* hero block */}
        <rect x="66" y="100" width="368" height="92" rx="10" fill={`url(#${p}wb-hero)`} />
        <rect x="84" y="118" width="150" height="10" rx="5" fill="#fff" />
        <rect x="84" y="136" width="200" height="6" rx="3" fill="#fff" opacity=".6" />
        <rect x="84" y="148" width="170" height="6" rx="3" fill="#fff" opacity=".6" />
        <rect x="84" y="164" width="68" height="16" rx="8" fill="#fff" />
        <rect x="160" y="164" width="68" height="16" rx="8" fill="none" stroke="#fff" strokeWidth="1.5" />
        {/* growth bars in hero */}
        <rect x="332" y="150" width="14" height="30" rx="3" fill="#fff" opacity=".45" />
        <rect x="354" y="136" width="14" height="44" rx="3" fill="#fff" opacity=".6" />
        <rect x="376" y="122" width="14" height="58" rx="3" fill="#fff" opacity=".8" />
        <rect x="398" y="108" width="14" height="72" rx="3" fill="#fff" />

        {/* feature cards */}
        {[0, 1, 2].map(i => (
          <g key={i} transform={`translate(${66 + i * 126} 206)`}>
            <rect width="116" height="82" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
            <rect x="12" y="12" width="24" height="24" rx="7" fill={['#dbeafe', '#cffafe', '#fef3c7'][i]} />
            <rect x="12" y="46" width="70" height="7" rx="3.5" fill="#cbd5e1" />
            <rect x="12" y="60" width="50" height="6" rx="3" fill="#e2e8f0" />
          </g>
        ))}
      </g>

      {/* phone */}
      <g transform="translate(396 112)">
        <rect width="118" height="226" rx="22" fill="#0f172a" />
        <rect x="6" y="6" width="106" height="214" rx="17" fill="#fff" />
        <rect x="42" y="12" width="34" height="6" rx="3" fill="#0f172a" />
        <rect x="14" y="30" width="90" height="64" rx="10" fill={`url(#${p}wb-hero)`} />
        <rect x="24" y="42" width="50" height="7" rx="3.5" fill="#fff" />
        <rect x="24" y="56" width="66" height="5" rx="2.5" fill="#fff" opacity=".6" />
        <rect x="24" y="72" width="40" height="12" rx="6" fill="#fff" />
        <rect x="14" y="104" width="90" height="34" rx="8" fill="#f1f5f9" />
        <rect x="14" y="146" width="90" height="34" rx="8" fill="#f1f5f9" />
        <rect x="14" y="190" width="90" height="20" rx="10" fill="#22c55e" />
        <rect x="38" y="197" width="42" height="6" rx="3" fill="#fff" />
      </g>

      {/* location pin */}
      <g transform="translate(40 280)">
        <rect width="170" height="40" rx="20" fill="#fff" stroke="#bfdbfe" strokeWidth="1.5" />
        <path d="M24 10c-5 0-9 4-9 9 0 6.5 9 13 9 13s9-6.500 9-13c0-5-4-9-9-9z" fill="#2563eb" />
        <circle cx="24" cy="19" r="3.5" fill="#fff" />
        <text x="46" y="25" fontSize="13" fontWeight="700" fill="#081c4e" fontFamily="system-ui, sans-serif">Bhopal, Madhya Pradesh</text>
      </g>
    </svg>
  );
}

/* ---------- data ---------- */

const highlights = [
  { icon: Zap, label: 'Fast loading' },
  { icon: Smartphone, label: 'Mobile-first' },
  { icon: Search, label: 'SEO-friendly' },
  { icon: Headphones, label: 'Post-launch support' }
];

const whyUs = [
  {
    icon: MapPin, tone: 'blue', title: 'We understand the local market',
    text: 'We know what businesses in Madhya Pradesh need: clear communication, honest pricing and a website that works from day one.'
  },
  {
    icon: Lightbulb, tone: 'amber', title: 'Built around your business',
    text: 'We do not sell templates with a fancy price tag. Every website is built around your business, your audience and your goals.'
  },
  {
    icon: Handshake, tone: 'emerald', title: 'First impression that converts',
    text: 'Customers see your website before they call you, visit your shop or place an order. We make sure it loads fast and is easy to use on a phone.'
  }
];

const industries = [
  { icon: Stethoscope, label: 'Clinics' },
  { icon: GraduationCap, label: 'Schools' },
  { icon: Store, label: 'Shops' },
  { icon: Utensils, label: 'Restaurants' },
  { icon: Home, label: 'Real Estate' },
  { icon: BookOpen, label: 'Coaching Institutes' },
  { icon: Rocket, label: 'Startups' }
];

const offerings = [
  { icon: Layout, tone: 'blue', title: 'Website Designing', text: 'Clean, modern and attractive designs that match your brand and look great on mobile, tablet and desktop.' },
  { icon: Code, tone: 'indigo', title: 'Website Development', text: 'Fast, secure and scalable websites built with the right technology, from simple business sites to custom web applications.' },
  { icon: ShoppingCart, tone: 'amber', title: 'E-Commerce Development', text: 'Online stores with product management, secure payment gateway integration (Razorpay and others), order tracking and an easy checkout.' },
  { icon: Users, tone: 'purple', title: 'CRM Development', text: 'Custom CRM systems to manage leads, customers, follow-ups and team activity in one place.' },
  { icon: LayoutDashboard, tone: 'cyan', title: 'Admin Panel & Dashboard', text: 'An easy control panel to update content, manage orders and view reports without needing a developer.' },
  { icon: Target, tone: 'rose', title: 'Landing Pages', text: 'Focused pages designed to turn visitors into enquiries, ideal for ads and campaigns.' },
  { icon: Search, tone: 'emerald', title: 'SEO-Friendly Structure', text: 'Clean code, fast loading speed, proper headings and mobile optimization, so search engines can understand your site and rank it.' },
  { icon: Globe, tone: 'blue', title: 'WordPress Websites', text: 'Easy-to-manage WordPress sites with custom themes, blogs and plugin setup.' },
  { icon: RefreshCw, tone: 'indigo', title: 'Redesign & Revamp', text: 'Is your old website slow or outdated? We give it a fresh look and better performance.' },
  { icon: Wrench, tone: 'amber', title: 'Maintenance & Support', text: 'Regular updates, backups, security checks and quick help whenever you need it.' }
];

const pillars = [
  { icon: Zap, tone: 'amber', title: 'Speed', text: 'Visitors leave slow websites. We optimize images, code and hosting setup so your pages load quickly.' },
  { icon: Smartphone, tone: 'cyan', title: 'Mobile-first design', text: 'Most people in India browse on their phones. Your website will look and work perfectly on every screen size.' },
  { icon: MousePointerClick, tone: 'blue', title: 'Easy navigation', text: 'Customers should find what they need in a few clicks. We keep the layout simple and clear.' },
  { icon: MessageCircle, tone: 'emerald', title: 'Strong calls to action', text: 'Call buttons, WhatsApp buttons and enquiry forms are placed where they make the most sense, so visitors can contact you easily.' },
  { icon: ShieldCheck, tone: 'purple', title: 'Security', text: 'We follow good security practices to keep your website and your customers’ data safe.' }
];

const steps = [
  { icon: ClipboardList, title: 'Understanding Your Requirements', text: 'We start with a conversation about your business, your customers, your competitors and what you want your website to achieve. No jargon, just a clear understanding.' },
  { icon: FileText, title: 'Planning and Proposal', text: 'You get a clear plan covering pages, features, timeline and cost. No hidden charges and no surprises later.' },
  { icon: PenTool, title: 'Design', text: 'We create the design for your approval. You can share feedback, and we refine it until you are happy.' },
  { icon: Code, title: 'Development', text: 'Once the design is approved, our developers build your website with clean code, tested features and proper performance optimization.' },
  { icon: BadgeCheck, title: 'Testing', text: 'We check everything: mobile responsiveness, forms, payment flows, speed and browser compatibility. Nothing goes live until it is ready.' },
  { icon: Rocket, title: 'Launch and Support', text: 'We launch your website, set up the basics for search visibility and stay available for support after going live. You are never left alone after delivery.' }
];

const trust = [
  { icon: MessageCircle, text: 'Clear communication and regular project updates' },
  { icon: BadgeCheck, text: 'Fair and transparent pricing' },
  { icon: Clock, text: 'On-time delivery' },
  { icon: PenTool, text: 'Custom work, not copy-paste templates' },
  { icon: Training, text: 'Simple handover with training, so you can manage your website yourself' },
  { icon: Headphones, text: 'Ongoing support after launch' }
];

/* ---------- page body ---------- */

/* Mobile par heading ke neeche dikhne wali image */
export function HeroImage() {
  return <HeroIllustration p="m-" />;
}

export default function Body() {
  return (
    <>
      {/* Illustration + quick highlights */}
      <div className="!mt-2">
        <div className="hidden lg:block rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
          <HeroIllustration />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 !mt-4">
          {highlights.map(h => (
            <div key={h.label} className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
              <h.icon className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span className="text-sm font-semibold text-[#081c4e]">{h.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why choose us */}
      <section className="!mt-16">
        <SectionHead
          eyebrow="Why Choose Us"
          title="Why Choose Us for Website Development in Bhopal?"
          sub="Your website is often the first thing a customer sees. If it loads slowly, looks outdated or is hard to use on a phone, you lose that customer within seconds."
        />
        <div className="grid md:grid-cols-3 gap-4 !mt-8">
          {whyUs.map(w => (
            <Card key={w.title} icon={w.icon} tone={w.tone} title={w.title}>{w.text}</Card>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-[#f8faff] to-white border border-blue-100 p-6 !mt-6">
          <p className="!mt-0 !mb-4 text-sm font-semibold text-[#081c4e] text-center">
            Whether you run a clinic, school, shop, restaurant, real estate business, coaching institute or a startup, we create a website that represents you properly online.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {industries.map(i => (
              <span key={i.label} className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm">
                <i.icon className="w-3.5 h-3.5 text-blue-600" />
                {i.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="!mt-16">
        <SectionHead
          eyebrow="What You Get"
          title="A Complete Digital Solution, Not Just a Few Web Pages"
          sub="Everything your business needs online, from the first design to long-term support."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 !mt-8">
          {offerings.map(o => (
            <Card key={o.title} icon={o.icon} tone={o.tone} title={o.title}>{o.text}</Card>
          ))}
        </div>
      </section>

      {/* A website that works for your business */}
      <section className="!mt-16">
        <SectionHead
          eyebrow="Built To Perform"
          title="A Website That Works for Your Business"
          sub="A good website does more than exist online. It should help you grow. Here is what we focus on in every project:"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 !mt-8">
          {pillars.map(p => (
            <Card key={p.title} icon={p.icon} tone={p.tone} title={p.title}>{p.text}</Card>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="!mt-16">
        <SectionHead
          eyebrow="Our Process"
          title="Smooth, Clear and Trusted"
          sub="We keep our working process simple and transparent, so you always know what is happening with your project."
        />
        <div className="relative !mt-10 max-w-3xl mx-auto">
          <div className="absolute left-[21px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-200 via-blue-100 to-transparent" aria-hidden="true" />
          <div className="space-y-5">
            {steps.map((s, idx) => (
              <div key={s.title} className="relative flex gap-4">
                <div className="relative z-10 w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-blue-500/25 flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <s.icon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <h3 className="!mt-0 !mb-0 !text-base !font-bold !text-[#081c4e]">{s.title}</h3>
                  </div>
                  <p className="!mt-2 !mb-0 !text-sm !leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="!mt-16">
        <SectionHead eyebrow="Why Businesses Trust Us" title="Long-Term Relationships, Not One-Time Projects" />
        <div className="grid sm:grid-cols-2 gap-3 !mt-8">
          {trust.map(t => (
            <div key={t.text} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <IconBox tone="emerald"><t.icon className="w-5 h-5" /></IconBox>
              <span className="text-sm font-medium text-slate-700 leading-relaxed pt-1.5">{t.text}</span>
            </div>
          ))}
        </div>
        <p className="!mt-6 !mb-0 text-center text-sm text-slate-600 max-w-2xl mx-auto">
          We believe in building long-term relationships. Many clients come to us for their first website and stay with us for maintenance, new features and growth.
        </p>
      </section>

      {/* CTA */}
      <section className="!mt-16 rounded-3xl bg-gradient-to-br from-[#081c4e] via-[#0b2a73] to-blue-700 text-white p-8 sm:p-12 text-center">
        <h2 className="!mt-0 !mb-0 !text-2xl sm:!text-3xl !font-extrabold !text-white">Let&apos;s Build Your Website</h2>
        <p className="!mt-3 !mb-0 text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
          Ready to get a website that looks professional and helps your business grow? Talk to our team today. We will understand your needs and suggest the right solution for your budget.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 !mt-7">
          <a
            href="tel:+919302770758"
            className="!no-underline !text-[#081c4e] bg-white hover:bg-blue-50 font-bold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition"
          >
            <Phone className="w-4 h-4" />
            Call Us: +91 93027 70758
          </a>
          <a
            href="https://wa.me/919302770758?text=Hello%2C%20I%20want%20a%20website%20for%20my%20business%20in%20Bhopal."
            target="_blank"
            rel="noopener noreferrer"
            className="!no-underline !text-white bg-green-500 hover:bg-green-600 font-bold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
          <Link
            to="/contact-us/?service=Website%20Development%20Company%20in%20Bhopal"
            className="!no-underline !text-white border border-white/30 hover:bg-white/10 font-bold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition"
          >
            Get Free Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="!mt-6 inline-flex items-center gap-2 text-xs text-blue-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {SITE_NAME}, Website Development Company in Bhopal, Madhya Pradesh
        </div>
      </section>
    </>
  );
}