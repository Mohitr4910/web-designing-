import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  GraduationCap,
  UserCheck,
  ShieldCheck,
  Award,
  ExternalLink,
  Phone
} from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import ParticleWarp3DMotion from '../components/ParticleWarp3DMotion';
import LaserFlow from '../components/LaserFlow';
import { SITE_URL } from '../config/site';
import { PROFILE, SKILLS } from '../config/portfolio';

// Certificate images: public/certificates/*.webp
// BECIL ka certificate abhi image ke bina hai. Image dene par bas `image` add kar do (e.g. '/certificates/becil.webp').
const CERTIFICATES = [
  {
    title: 'Web Page Designing and Development',
    issuer: 'BECIL (Government of India)',
    date: 'Feb – Apr 2025',
    image: null
  },
  {
    title: 'JavaScript – 1 Month Training (B Grade)',
    issuer: 'Cybrom Technology Pvt. Ltd.',
    date: '05 Nov 2025',
    image: '/certificates/js.webp'
  },
  {
    title: 'Python Full Stack Development – 6 Months',
    issuer: 'Cybrom Technology Pvt. Ltd.',
    date: '15 Feb 2026',
    image: '/certificates/python.webp'
  },
  {
    title: 'React – 1 Month Training (A Grade)',
    issuer: 'Cybrom Technology Pvt. Ltd.',
    date: '25 Mar 2026',
    image: '/certificates/react.webp'
  }
];

const WORKING_STYLE = [
  {
    title: 'You talk to the builder',
    desc: 'No account managers or hand-offs. The person on your call is the person writing your code, so requirements do not get lost on the way.'
  },
  {
    title: 'Itemised, honest quotes',
    desc: 'Every proposal lists what is included: pages, features, domain, hosting, SSL and GST. Renewals are stated up front, not discovered later.'
  },
  {
    title: 'Clear timelines',
    desc: 'A standard 5-page business website usually takes 7 to 10 business days from sign-off to launch. Bigger builds get a written schedule before work starts.'
  },
  {
    title: 'Mobile-first, clean code',
    desc: 'Every layout is built and tested on phones first, with lightweight React code and fast-loading pages instead of heavy page builders.'
  }
];

function FounderPhoto() {
  const [failed, setFailed] = useState(false);
  const initials = PROFILE.name.split(' ').map((w) => w[0]).join('').slice(0, 2);

  if (failed) {
    return (
      <div
        className="w-full h-[420px] flex items-center justify-center bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white text-7xl font-extrabold tracking-tight"
        aria-label={PROFILE.name}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={PROFILE.photo}
      alt={`${PROFILE.name}, founder of WebLaunch-Pro`}
      width="800"
      height="840"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-[420px] object-cover object-top"
    />
  );
}

// Laser hamesha photo card ke upar gire, chahe screen size kuch bhi ho:
// card ki position naap kar beamPosition (0–1) nikalte hain.
function useBeamOverCard(wrapRef, cardRef, along = 0.6) {
  const [beam, setBeam] = useState(0.7);

  useEffect(() => {
    const wrap = wrapRef.current;
    const card = cardRef.current;
    if (!wrap || !card) return undefined;

    const update = () => {
      const w = wrap.getBoundingClientRect();
      const c = card.getBoundingClientRect();
      if (!w.width || !c.width) return;
      const x = c.left + c.width * along - w.left;
      setBeam(Math.min(1, Math.max(0, x / w.width)));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(wrap);
    ro.observe(card);
    return () => ro.disconnect();
  }, [wrapRef, cardRef, along]);

  return beam;
}

export default function AboutPage() {
  const laserWrapRef = useRef(null);
  const photoCardRef = useRef(null);
  const beamPosition = useBeamOverCard(laserWrapRef, photoCardRef, 0.6);

  return (
    <div>
      <SeoMeta
        title="About WebLaunch-Pro | Founder-Led Web Studio, Bhopal"
        description="WebLaunch-Pro is a founder-led web design and development studio in Bhopal. Meet Mohit Rahangdale and see his tech skills, certificates and working style."
        canonicalUrl="/about-us/"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About WebLaunch-Pro",
          "url": SITE_URL + "/about-us/",
          "description": "Founder-led website design and full-stack web development studio in Bhopal, Madhya Pradesh.",
          "mainEntity": {
            "@type": "Person",
            "name": PROFILE.name,
            "jobTitle": "Founder & Website Developer",
            "url": SITE_URL + "/about-us/",
            "address": { "@type": "PostalAddress", "addressLocality": "Bhopal", "addressRegion": "Madhya Pradesh", "addressCountry": "IN" },
            "worksFor": { "@type": "Organization", "name": "WebLaunch-Pro", "url": SITE_URL }
          }
        }}
      />

      {/* Hero + Founder: ek hi wrapper, jiske peeche laser chalta hai */}
      <div ref={laserWrapRef} className="relative overflow-hidden bg-gradient-to-b from-[#f8faff] to-white">
        <LaserFlow
          className="absolute inset-0 z-0 pointer-events-none"
          surfaceRef={photoCardRef}
          beamPosition={beamPosition}
          theme="light"
          color="#2563eb"
          intensity={2}
          beamWidth={1.5}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          streaks={1.5}
          dots={1}
          pulse={1.5}
          speed={1.2}
          seed={3}
          mouseInteraction
          intro
        />

        {/* Hero */}
        <section className="relative z-10 py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 mb-4 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" />
              <span>Founder-Led Studio · Bhopal, M.P.</span>
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#081c4e] tracking-tight leading-tight mb-6">
              A Founder-Led Web Studio Where You Work Directly With the Developer
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              WebLaunch-Pro is a small web design and development studio based in Bhopal. It is run by its founder, so the person who plans your website is the one who builds, launches and supports it.
            </p>
          </div>
        </section>

        {/* Founder */}
        <section className="relative z-10 pt-8 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Meet the Founder
                </span>
                <h2 className="text-3xl font-extrabold text-[#081c4e] tracking-tight">
                  {PROFILE.name}, Website Developer from Bhopal
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  I am a B.Tech Computer Science graduate from Bhopal, and I started WebLaunch-Pro to give small and growing businesses a website built with care instead of a template dropped onto a page builder.
                </p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  I build with React.js and Django, and I have shipped full-stack projects with login, role-based access and Razorpay payments, along with business websites like Mathura Mithai. You can see them on the <Link to="/portfolio/" className="text-blue-600 font-semibold hover:underline">portfolio page</Link>, or read my full profile on the <Link to="/mohit-rahangdale/" className="text-blue-600 font-semibold hover:underline">founder page</Link>.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm font-extrabold text-[#081c4e]">Founder-led</div>
                      <div className="text-xs text-slate-600 mt-0.5">One person owns your project end to end</div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm font-extrabold text-[#081c4e]">Based in Bhopal</div>
                      <div className="text-xs text-slate-600 mt-0.5">Serving businesses across India</div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3 sm:col-span-2">
                    <GraduationCap className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm font-extrabold text-[#081c4e]">B.Tech in Computer Science and Engineering</div>
                      <div className="text-xs text-slate-600 mt-0.5">Radharaman Engineering College, Bhopal (2022 – 2026)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-first lg:order-none lg:col-span-6">
                {/* Yahi card laser ka "surface" hai: light iske top edge par girti hai */}
                <div
                  ref={photoCardRef}
                  className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-100"
                >
                  <FounderPhoto />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#081c4e]/90 to-transparent p-5">
                    <div className="text-white font-extrabold text-lg">{PROFILE.name}</div>
                    <div className="text-blue-100 text-xs font-medium">Founder &amp; Website Developer · Bhopal</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* Why founder-led */}
      <section className="py-20 bg-[#f8fafc] border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              How I Work
            </span>
            <h2 className="text-3xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Why a Founder-Led Studio Is Good for Your Project
            </h2>
            <p className="text-slate-600 text-base">
              Fewer people between you and the code means faster answers, fewer misunderstandings and someone who is personally accountable for the result.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORKING_STYLE.map((v, i) => (
              <div key={v.title} className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 font-bold">
                  0{i + 1}
                </div>
                <h3 className="text-lg font-bold text-[#081c4e] mb-2">{v.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech skills */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              Tech Skills
            </span>
            <h2 className="text-3xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              The Tools Your Website Is Built With
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((group) => (
              <div key={group.group} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#081c4e] mb-4">{group.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20 bg-[#f8fafc] border-t border-b border-slate-200" id="certificates">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-3 border border-blue-100">
              Certifications
            </span>
            <h2 className="text-3xl font-extrabold text-[#081c4e] tracking-tight mb-4">
              Trained and Certified in Web Development
            </h2>
            <p className="text-slate-600 text-base">
              Certificates from BECIL (Government of India) and Cybrom Technology, covering web design, JavaScript, React and Python full-stack development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CERTIFICATES.map((c) => (
              <article key={c.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                {c.image ? (
                  <a href={c.image} target="_blank" rel="noopener noreferrer" className="block bg-slate-100 group" aria-label={`View ${c.title} certificate`}>
                    <img
                      src={c.image}
                      alt={`${c.title} certificate of Mohit Rahangdale from ${c.issuer}`}
                      width="1521"
                      height="1075"
                      loading="lazy"
                      className="w-full h-auto group-hover:opacity-95 transition"
                    />
                  </a>
                ) : (
                  <div className="h-40 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 flex items-center justify-center">
                    <ShieldCheck className="w-14 h-14 text-white/80" />
                  </div>
                )}
                <div className="p-5 flex items-start gap-3">
                  <Award className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-[#081c4e]">{c.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{c.issuer} · {c.date}</p>
                  </div>
                  {c.image && (
                    <a href={c.image} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700" aria-label="Open certificate in a new tab">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#07132c] text-white text-center relative overflow-hidden border-t border-blue-900/40">
        <ParticleWarp3DMotion />
        <div className="max-w-4xl mx-auto px-4 space-y-6 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 bg-blue-950/80 px-4 py-1.5 rounded-full inline-block border border-cyan-500/30 backdrop-blur-md shadow-md">
            Start Your Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Let&apos;s Talk About Your Website</h2>
          <p className="text-slate-300 text-base max-w-xl mx-auto leading-relaxed">
            Tell me about your business and what you need. You will speak directly with the founder and receive an itemised proposal.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact-us/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-base shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm backdrop-blur-md transition"
            >
              <Phone className="w-4 h-4 text-cyan-300" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}