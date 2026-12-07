import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Github } from 'lucide-react';
import { PROJECTS } from '../config/portfolio';

// Home page par wahi projects dikhte hain jo /portfolio/ page par hain (src/config/portfolio.js).
const ACCENTS = [
  'from-blue-700 via-blue-600 to-cyan-500',
  'from-indigo-700 via-violet-600 to-blue-500',
  'from-emerald-700 via-teal-600 to-cyan-500',
  'from-amber-600 via-orange-500 to-rose-500'
];

export default function PortfolioGrid({ initialProjects = null }) {
  const projects = initialProjects || PROJECTS;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, i) => (
          <article
            key={proj.title}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
          >
            <div className={`relative h-28 bg-gradient-to-r ${ACCENTS[i % ACCENTS.length]} px-6 flex items-end pb-4`}>
              <span className="text-[11px] font-bold uppercase tracking-widest text-white/90 bg-black/20 backdrop-blur-sm px-2.5 py-1 rounded-md">
                {proj.type}
              </span>
              {proj.concept && (
                <span className="ml-2 text-[11px] font-bold uppercase tracking-widest text-amber-100 bg-amber-500/40 backdrop-blur-sm px-2.5 py-1 rounded-md">
                  Concept project
                </span>
              )}
              <span className="absolute top-3 right-5 text-3xl font-black text-white/25 font-mono">0{i + 1}</span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#081c4e] mb-3 group-hover:text-blue-600 transition-colors">
                  {proj.title}
                </h3>
                <ul className="space-y-2 mb-5">
                  {proj.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.stack.map((t) => (
                    <span key={t} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                {proj.demo ? (
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Github className="w-3.5 h-3.5" /> Source on GitHub
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/portfolio/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-sm hover:bg-slate-50 shadow-sm transition"
        >
          <span>View Full Portfolio</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
