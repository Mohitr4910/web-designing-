import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Award, Briefcase, CheckCircle2, Code2, Database, Download,
  ExternalLink, GraduationCap, Github, Layers, Mail, MapPin, Phone, Wrench, Sparkles,
} from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import PortfolioBackground from '../components/PortfolioBackground';
import { SITE_URL } from '../config/site';
import {
  PROFILE, ABOUT_PARAGRAPHS, HIGHLIGHTS, STATS, FACTS, SKILLS,
  EXPERIENCE, PROJECTS, EDUCATION, CERTIFICATIONS,
} from '../config/portfolio';

const ICONS = { MapPin, Briefcase, GraduationCap, Mail, Code2, Layers, Database, Wrench };

/* Scroll reveal - SSR par content hamesha visible rehta hai, animation sirf browser me lagta hai */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    setArmed(true);
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={armed ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${armed ? 'pf-reveal' : ''} ${shown ? 'is-in' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, sub }) {
  return (
    <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
      <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 bg-cyan-400/10 border border-cyan-300/20 px-3.5 py-1 rounded-full mb-4">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{title}</h2>
      {sub && <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">{sub}</p>}
    </Reveal>
  );
}

/* Typing effect for roles */
function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState(words[0]);
  const [del, setDel] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    started.current = true;
    const full = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        const next = full.slice(0, txt.length + 1);
        setTxt(next);
        if (next === full) setTimeout(() => setDel(true), 1400);
      } else {
        const next = full.slice(0, txt.length - 1);
        setTxt(next);
        if (next === '') { setDel(false); setI((n) => n + 1); }
      }
    }, del ? 35 : 70);
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return (
    <span className="pf-gradient-text">
      {txt}<span className="pf-caret text-cyan-300">|</span>
    </span>
  );
}

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px]">
      {/* glow */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/40 via-violet-500/30 to-cyan-400/30 blur-3xl" />
      {/* rotating gradient border */}
      <div className="relative rounded-[2rem] p-[3px] overflow-hidden">
        <div className="pf-photo-ring absolute -inset-[60%]" />
        <div className="relative rounded-[calc(2rem-3px)] overflow-hidden bg-[#071235] aspect-[4/5]">
          {!failed ? (
            <img
              src={PROFILE.photo}
              alt={`${PROFILE.name} - ${PROFILE.role}`}
              className="w-full h-full object-cover object-top"
              width="800"
              height="1000"
              loading="eager"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0b2a6b] via-[#16206b] to-[#3b1d7a]">
              <span className="text-7xl font-black tracking-tight text-white/90">MR</span>
              <span className="mt-2 text-xs uppercase tracking-[0.25em] text-blue-200/70">Photo yaha aayegi</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#040a1c]/70 to-transparent" />
        </div>
      </div>

      {/* floating badges */}
      <div className="pf-bob absolute -left-3 sm:-left-8 top-10 pf-glass rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center"><Code2 className="w-4 h-4" /></span>
        <div className="leading-tight">
          <p className="text-[11px] text-slate-400">Stack</p>
          <p className="text-xs font-bold text-white">React · Django</p>
        </div>
      </div>
      <div className="pf-bob-2 absolute -right-3 sm:-right-8 bottom-16 pf-glass rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center"><GraduationCap className="w-4 h-4" /></span>
        <div className="leading-tight">
          <p className="text-[11px] text-slate-400">B.Tech CSE</p>
          <p className="text-xs font-bold text-white">Class of 2026</p>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <div className="pf-root" style={{ overflowX: 'clip' }}>
      <SeoMeta
        title="Mohit Rahangdale - Website Developer Portfolio | React.js & Django"
        description="Portfolio of Mohit Rahangdale, Website Developer and B.Tech CSE graduate from Bhopal. React.js, Django, MySQL, JWT and Razorpay projects with live demos."
        canonicalUrl="/portfolio/"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: 'Mohit Rahangdale - Portfolio',
          url: SITE_URL + '/portfolio/',
          mainEntity: {
            '@type': 'Person',
            name: PROFILE.name,
            jobTitle: PROFILE.role,
            email: PROFILE.email,
            telephone: PROFILE.phone,
            address: { '@type': 'PostalAddress', addressLocality: 'Bhopal', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
            sameAs: [PROFILE.github],
            worksFor: { '@type': 'CollegeOrUniversity', name: 'SAM Global University' },
          },
        }}
      />
      <PortfolioBackground />

      {/* ================= HERO ================= */}
      <section className="relative pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-300/20 px-3.5 py-1.5 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Website Developer @ SAM Global University
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05]">
            Hi, I&apos;m <span className="pf-gradient-text">{PROFILE.name}</span>
          </h1>
          <p className="mt-5 text-xl sm:text-3xl font-bold text-slate-200 min-h-[2.2rem]">
            <Typewriter words={PROFILE.roles} />
          </p>
          <p className="mt-6 max-w-2xl mx-auto text-slate-400 text-sm sm:text-lg leading-relaxed">
            I build responsive, fast and secure web applications - from clean business websites to full-stack platforms with authentication and online payments.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition">
              View My Work <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl pf-glass text-white font-bold text-sm hover:border-blue-400/60 transition">
              Contact Me <Mail className="w-4 h-4" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-slate-300 hover:text-white font-semibold text-sm transition">
              <Github className="w-4 h-4" /> {PROFILE.githubHandle}
            </a>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="relative py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="About Me" title="Developer who ships clean, working products" />
          <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-center">
            <Reveal>
              <ProfilePhoto />
            </Reveal>

            <Reveal delay={120}>
              <div className="pf-glass rounded-3xl p-6 sm:p-9">
                <p className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> {PROFILE.role} · {PROFILE.location}
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Turning requirements into <span className="pf-gradient-text">responsive, reliable</span> web apps.
                </h3>
                <div className="mt-5 space-y-4 text-slate-300 text-[15px] leading-relaxed">
                  {ABOUT_PARAGRAPHS.map((p, i) => <p key={i}>{p}</p>)}
                </div>

                <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {HIGHLIGHTS.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4.5 h-4.5 mt-0.5 shrink-0 text-emerald-400" style={{ width: 18, height: 18 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid sm:grid-cols-2 gap-3">
                  {FACTS.map((f) => {
                    const Icon = ICONS[f.icon];
                    const body = (
                      <>
                        <span className="w-9 h-9 shrink-0 rounded-lg bg-blue-500/15 text-blue-300 flex items-center justify-center"><Icon className="w-4 h-4" /></span>
                        <span className="min-w-0 leading-tight">
                          <span className="block text-[11px] uppercase tracking-wider text-slate-500">{f.label}</span>
                          <span className="block text-sm font-semibold text-white truncate">{f.value}</span>
                        </span>
                      </>
                    );
                    const cls = 'flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-3';
                    return f.href
                      ? <a key={f.label} href={f.href} className={`${cls} hover:border-blue-400/50 transition sm:col-span-2`}>{body}</a>
                      : <div key={f.label} className={cls}>{body}</div>;
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          {/* stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="pf-glass rounded-2xl py-6 text-center">
                  <p className="text-3xl sm:text-4xl font-black pf-gradient-text">{s.value}</p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="relative py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Technical Skills" title="Tools I work with" sub="Languages, frameworks, databases and platforms I use to build and ship projects." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILLS.map((g, i) => {
              const Icon = ICONS[g.icon];
              return (
                <Reveal key={g.group} delay={i * 90}>
                  <div className="pf-glass pf-glass-hover rounded-2xl p-6 h-full">
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-blue-200 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-bold text-white mb-3">{g.group}</h3>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((t) => (
                        <span key={t} className="text-xs font-medium text-slate-200 bg-white/[0.06] border border-white/10 px-2.5 py-1 rounded-md">{t}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id="experience" className="relative py-16 md:py-24 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Experience" title="Where I work" />
          <div className="pf-timeline relative pl-9 space-y-8">
            {EXPERIENCE.map((e) => (
              <Reveal key={e.role + e.period}>
                <div className="relative">
                  <span className="absolute -left-9 top-1.5 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-500/25" />
                  <div className="pf-glass rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">{e.role}</h3>
                        <p className="text-sm font-semibold text-blue-300">{e.company} · {e.place}</p>
                      </div>
                      <span className="text-xs font-bold text-amber-300 bg-amber-400/10 border border-amber-300/20 px-3 py-1 rounded-full">{e.period}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="relative py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Projects" title="Things I have built" sub="Real projects with authentication, payment gateways, databases and responsive interfaces." />
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 100}>
                <article className="pf-glass pf-glass-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">{p.type}</span>
                      <h3 className="mt-1 text-lg sm:text-xl font-bold text-white leading-snug">{p.title}</h3>
                    </div>
                    <span className="shrink-0 text-xs font-black text-white/30">0{i + 1}</span>
                  </div>
                  <ul className="mt-4 space-y-2 flex-1">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />{pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span key={t} className="text-[11px] font-medium text-blue-100 bg-blue-500/15 border border-blue-400/20 px-2.5 py-1 rounded-md">{t}</span>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10">
                    {p.demo ? (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 hover:text-amber-200 transition">
                        Live Demo <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Github className="w-3.5 h-3.5" /> Source on GitHub
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDUCATION + CERTIFICATIONS ================= */}
      <section id="education" className="relative py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Education & Certifications" title="Learning & credentials" />
          <div className="grid lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="pf-glass rounded-2xl p-6 sm:p-7 h-full">
                <h3 className="flex items-center gap-2.5 text-lg font-bold text-white mb-5">
                  <GraduationCap className="w-5 h-5 text-blue-300" /> Education
                </h3>
                <div className="space-y-5">
                  {EDUCATION.map((e) => (
                    <div key={e.title} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <p className="font-bold text-white text-[15px] leading-snug">{e.title}</p>
                        {e.period && <span className="text-xs font-semibold text-amber-300">{e.period}</span>}
                      </div>
                      <p className="mt-1 text-sm text-slate-400">{e.school}</p>
                      <p className="mt-2 inline-block text-xs font-bold text-emerald-300 bg-emerald-400/10 border border-emerald-300/20 px-2.5 py-0.5 rounded-full">{e.score}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="pf-glass rounded-2xl p-6 sm:p-7 h-full">
                <h3 className="flex items-center gap-2.5 text-lg font-bold text-white mb-5">
                  <Award className="w-5 h-5 text-amber-300" /> Certifications
                </h3>
                <div className="space-y-4">
                  {CERTIFICATIONS.map((c) => (
                    <div key={c.title} className="flex gap-3 rounded-xl bg-white/[0.04] border border-white/10 p-4">
                      <span className="w-9 h-9 shrink-0 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center"><Award className="w-4 h-4" /></span>
                      <div className="min-w-0">
                        <p className="font-bold text-white text-[15px] leading-snug">{c.title}</p>
                        <p className="text-sm text-slate-400">{c.issuer}</p>
                        <p className="mt-1 text-xs font-semibold text-blue-300">{c.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="relative py-16 md:py-24 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="pf-glass rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-blue-600/30 blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Let&apos;s build something <span className="pf-gradient-text">together</span></h2>
                <p className="mt-3 text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
                  Have a project, an opportunity or a question? I would love to hear from you.
                </p>
                <div className="mt-8 grid sm:grid-cols-3 gap-3 text-left">
                  <a href={`mailto:${PROFILE.email}`} className="rounded-xl bg-white/[0.05] border border-white/10 hover:border-blue-400/60 transition p-4 flex items-center gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-blue-300 shrink-0" />
                    <span className="min-w-0"><span className="block text-[11px] uppercase tracking-wider text-slate-500">Email</span><span className="block text-xs sm:text-[13px] font-semibold text-white break-all">{PROFILE.email}</span></span>
                  </a>
                  <a href={PROFILE.phoneHref} className="rounded-xl bg-white/[0.05] border border-white/10 hover:border-blue-400/60 transition p-4 flex items-center gap-3">
                    <Phone className="w-5 h-5 text-emerald-300 shrink-0" />
                    <span><span className="block text-[11px] uppercase tracking-wider text-slate-500">Phone</span><span className="block text-sm font-semibold text-white">{PROFILE.phone}</span></span>
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white/[0.05] border border-white/10 hover:border-blue-400/60 transition p-4 flex items-center gap-3">
                    <Github className="w-5 h-5 text-violet-300 shrink-0" />
                    <span><span className="block text-[11px] uppercase tracking-wider text-slate-500">GitHub</span><span className="block text-sm font-semibold text-white">{PROFILE.githubHandle}</span></span>
                  </a>
                </div>
                <a href={`mailto:${PROFILE.email}?subject=Portfolio%20Enquiry`} className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#081c4e] font-extrabold text-sm shadow-lg shadow-amber-400/20 transition">
                  Send a Message <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
