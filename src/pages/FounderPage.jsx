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
    <Reveal className="text-center max-w-2xl mx-auto mb-7 md:mb-9">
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
    <div className="relative w-full max-w-[420px] mx-auto lg:max-w-none h-full">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/35 via-violet-500/25 to-cyan-400/25 blur-3xl" />
      {/* gradient border: photo card ki poori height lega */}
      <div className="relative h-full rounded-3xl p-[3px] overflow-hidden">
        <div className="pf-photo-ring absolute -inset-[80%]" />
        <div className="relative h-full min-h-[380px] rounded-[calc(1.5rem-3px)] overflow-hidden bg-[#071235] aspect-[4/5] lg:aspect-auto">
          {!failed ? (
            <img
              src={PROFILE.photo}
              alt={`${PROFILE.name} - ${PROFILE.role}`}
              className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
              width="800"
              height="1000"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0b2a6b] via-[#16206b] to-[#3b1d7a]">
              <span className="text-7xl font-black text-white/90">MR</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#040a1c]/85 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
            <div className="pf-glass rounded-xl px-3.5 py-2.5 leading-tight">
              <p className="text-sm font-extrabold text-white">{PROFILE.name}</p>
              <p className="text-xs text-cyan-300 font-medium">{PROFILE.role}</p>
            </div>
            <div className="pf-glass rounded-xl px-3 py-2.5 leading-tight text-right hidden sm:block">
              <p className="text-[10px] text-slate-400">B.Tech CSE</p>
              <p className="text-xs font-bold text-white">Class of 2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FounderPage() {
  return (
    <div className="pf-root" style={{ overflowX: 'clip' }}>
      <SeoMeta
        title="Mohit Rahangdale - Founder & Website Developer | WebLaunch-Pro"
        description="Mohit Rahangdale, founder of WebLaunch-Pro and Website Developer from Bhopal. B.Tech CSE graduate with React.js, Django, MySQL and Razorpay projects and certificates."
        canonicalUrl="/mohit-rahangdale/"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: 'Mohit Rahangdale - Founder, WebLaunch-Pro',
          url: SITE_URL + '/mohit-rahangdale/',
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
      <section className="relative pt-10 pb-8 md:pt-14 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-300/20 px-3.5 py-1.5 rounded-full mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Website Developer @ SAM Global University
            </span>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.05]">
              Hi, I&apos;m <span className="pf-gradient-text">{PROFILE.name}</span>
            </h1>
            <p className="mt-4 text-xl sm:text-2xl font-bold text-slate-200 min-h-[2rem]">
              <Typewriter words={PROFILE.roles} />
            </p>
            <p className="mt-4 max-w-xl mx-auto lg:mx-0 text-slate-400 text-sm sm:text-base leading-relaxed">
              I build responsive, fast and secure web applications - from clean business websites to full-stack platforms with authentication and online payments.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition">
                View My Work <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl pf-glass text-white font-bold text-sm hover:border-blue-400/60 transition">
                Contact Me <Mail className="w-4 h-4" />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-3 text-slate-300 hover:text-white font-semibold text-sm transition">
                <Github className="w-4 h-4" /> {PROFILE.githubHandle}
              </a>
            </div>
            <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-3 max-w-xl mx-auto lg:mx-0">
              {STATS.map((s) => (
                <div key={s.label} className="pf-glass rounded-xl py-3 px-1 text-center">
                  <p className="text-xl sm:text-2xl font-black pf-gradient-text">{s.value}</p>
                  <p className="mt-0.5 text-[10px] sm:text-xs text-slate-400 font-medium leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* code-style profile card */}
          <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/30 via-violet-500/20 to-cyan-400/20 blur-2xl" />
            <div className="relative pf-glass rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs text-slate-400 font-mono">mohit.config.js</span>
              </div>
              <pre className="p-5 text-[12.5px] sm:text-[13px] leading-[1.75] font-mono text-slate-300 overflow-x-auto">
{`const developer = {
  name:     `}<span className="text-emerald-300">&quot;Mohit Rahangdale&quot;</span>{`,
  role:     `}<span className="text-emerald-300">&quot;Website Developer&quot;</span>{`,
  company:  `}<span className="text-emerald-300">&quot;SAM Global University&quot;</span>{`,
  location: `}<span className="text-emerald-300">&quot;Bhopal, India&quot;</span>{`,
  stack:    [`}<span className="text-amber-300">&quot;React.js&quot;</span>{`, `}<span className="text-amber-300">&quot;Django&quot;</span>{`,
             `}<span className="text-amber-300">&quot;MySQL&quot;</span>{`, `}<span className="text-amber-300">&quot;REST API&quot;</span>{`],
  payments: [`}<span className="text-amber-300">&quot;Razorpay&quot;</span>{`],
  auth:     [`}<span className="text-amber-300">&quot;JWT&quot;</span>{`, `}<span className="text-amber-300">&quot;Email OTP&quot;</span>{`],
  openToWork: `}<span className="text-violet-300">true</span>{`,
};`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="relative py-10 md:py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="About Me" title="Developer who ships clean, working products" />
          <Reveal>
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-6 lg:gap-8 items-stretch">
              <ProfilePhoto />
              <div className="pf-glass rounded-3xl p-6 sm:p-8 flex flex-col">
                <p className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> {PROFILE.role} · {PROFILE.location}
                </p>
                <h3 className="mt-2 text-2xl sm:text-[28px] font-extrabold text-white leading-tight">
                  Turning requirements into <span className="pf-gradient-text">responsive, reliable</span> web apps.
                </h3>
                <div className="mt-4 space-y-3 text-slate-300 text-[14.5px] leading-relaxed">
                  {ABOUT_PARAGRAPHS.map((p, i) => <p key={i}>{p}</p>)}
                </div>
                <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {HIGHLIGHTS.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[13.5px] text-slate-200">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-400" style={{ width: 17, height: 17 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6 grid sm:grid-cols-2 gap-3">
                  {FACTS.map((f) => {
                    const Icon = ICONS[f.icon];
                    const body = (
                      <>
                        <span className="w-9 h-9 shrink-0 rounded-lg bg-blue-500/15 text-blue-300 flex items-center justify-center"><Icon className="w-4 h-4" /></span>
                        <span className="min-w-0 leading-tight">
                          <span className="block text-[11px] uppercase tracking-wider text-slate-500">{f.label}</span>
                          <span className="block text-[13px] font-semibold text-white truncate">{f.value}</span>
                        </span>
                      </>
                    );
                    const cls = 'flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5';
                    return f.href
                      ? <a key={f.label} href={f.href} className={`${cls} hover:border-blue-400/50 transition`}>{body}</a>
                      : <div key={f.label} className={cls}>{body}</div>;
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SKILLS + EXPERIENCE ================= */}
      <section id="skills" className="relative py-10 md:py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10">
          <div id="experience-skills">
            <Reveal className="mb-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 bg-cyan-400/10 border border-cyan-300/20 px-3.5 py-1 rounded-full mb-3">Technical Skills</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Tools I work with</h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-4">
              {SKILLS.map((g, i) => {
                const Icon = ICONS[g.icon];
                return (
                  <Reveal key={g.group} delay={i * 80}>
                    <div className="pf-glass pf-glass-hover rounded-2xl p-5 h-full">
                      <div className="flex items-center gap-3 mb-3.5">
                        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-blue-200 flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                        <h3 className="text-base font-bold text-white">{g.group}</h3>
                      </div>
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

          <div id="experience">
            <Reveal className="mb-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 bg-cyan-400/10 border border-cyan-300/20 px-3.5 py-1 rounded-full mb-3">Experience</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Where I work</h2>
            </Reveal>
            <div className="pf-timeline relative pl-8">
              {EXPERIENCE.map((e) => (
                <Reveal key={e.role + e.period}>
                  <div className="relative">
                    <span className="absolute -left-8 top-1.5 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-500/25" />
                    <div className="pf-glass rounded-2xl p-5 sm:p-6">
                      <span className="inline-block text-xs font-bold text-amber-300 bg-amber-400/10 border border-amber-300/20 px-3 py-1 rounded-full mb-3">{e.period}</span>
                      <h3 className="text-lg font-bold text-white">{e.role}</h3>
                      <p className="text-sm font-semibold text-blue-300">{e.company} · {e.place}</p>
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
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="relative py-10 md:py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Projects" title="Things I have built" sub="Real projects with authentication, payment gateways, databases and responsive interfaces." />
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 100}>
                <article className="pf-glass pf-glass-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">{p.type}</span>
                      {p.concept && <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-300/20 px-2 py-0.5 rounded">Concept project</span>}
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
      <section id="education" className="relative py-10 md:py-14 scroll-mt-20">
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
      <section id="contact" className="relative py-10 md:py-14 scroll-mt-20">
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