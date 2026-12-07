import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Globe, Layers } from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import { SITE_URL } from '../config/site';
import { PROJECTS, PROFILE } from '../config/portfolio';

// Screenshot: public/portfolio/<slug>.webp. File na ho to placeholder dikhta hai.
function Shot({ project }) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.image) {
    return (
      <div className="w-full aspect-[16/10] bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center gap-2 text-slate-500">
        <Globe className="w-9 h-9" />
        <span className="text-xs font-semibold">Screenshot coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      width="1280"
      height="800"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full aspect-[16/10] object-cover object-top bg-slate-100"
    />
  );
}

export default function PortfolioPage() {
  return (
    <div>
      <SeoMeta
        title="Website Design Portfolio | WebLaunch-Pro"
        description="Browse website design and development projects by WebLaunch-Pro, Bhopal: business websites and full-stack web apps built with React, Django and MySQL."
        canonicalUrl="/portfolio/"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Website Design Portfolio | WebLaunch-Pro',
          url: SITE_URL + '/portfolio/',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: PROJECTS.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.title,
              ...(p.demo ? { url: p.demo } : {})
            }))
          }
        }}
      />

      <section className="bg-gradient-to-b from-[#f8faff] to-white py-16 md:py-20 border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full inline-block mb-4 border border-blue-100">
            Our Work
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#081c4e] tracking-tight leading-tight mb-5">
            Website Design Portfolio
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Websites and web applications built by the founder of WebLaunch-Pro. These are concept projects, built to practise and demonstrate the work you can expect, and each is labelled as such.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((p) => (
              <article
                key={p.slug}
                id={p.slug}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="relative border-b border-slate-100">
                  <Shot project={p} />
                  {p.concept && (
                    <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-300 px-2.5 py-1 rounded-md shadow">
                      Concept project
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600">{p.type}</span>
                  <h2 className="mt-1 text-xl font-bold text-[#081c4e]">{p.title}</h2>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{p.summary}</p>

                  <div className="mt-5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      <Layers className="w-3.5 h-3.5" /> Tech
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span key={t} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 mt-auto">
                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
                      >
                        <span>View live site</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-500">Not deployed publicly, no live link</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-slate-500 max-w-2xl mx-auto">
            Want to know who builds these? Read about the{' '}
            <Link to="/mohit-rahangdale/" className="text-blue-600 font-semibold hover:underline">founder, {PROFILE.name}</Link>.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#07132c] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-3xl font-extrabold">Want a Website Like These?</h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Tell us what you need and get an itemised proposal directly from the founder.
          </p>
          <Link
            to="/contact-us/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-extrabold text-base shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
