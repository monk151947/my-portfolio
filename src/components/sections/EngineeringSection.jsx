import React, { useState } from 'react';
import { Cloud, Briefcase, ChevronUp, ChevronDown, CheckCircle2 } from 'lucide-react';
import { MEDIA_ASSETS } from '../../assets/media';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import ShowcaseImage from '../ui/ShowcaseImage';

export default function EngineeringSection({ darkMode, cardSurface, mutedText }) {
  const [expandedExp, setExpandedExp] = useState({
    dmi: true,
    amtex: true,
    ilink: false,
    'williams-sonoma': true,
    intelliswift: false,
    'earlier-leadership': false,
  });

  const toggleExp = (id) => {
    setExpandedExp((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllExp = (open) => {
    const updated = {};
    PORTFOLIO_DATA.experience.forEach((item) => {
      updated[item.id] = open;
    });
    setExpandedExp(updated);
  };

  return (
    <>
      <section className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div
          className={`group relative rounded-3xl border overflow-hidden shadow-lg ${
            darkMode ? 'border-cyan-500/25' : 'border-slate-300'
          }`}
        >
          <ShowcaseImage
            src={MEDIA_ASSETS.architectureBanner}
            alt="Global Cloud Infrastructure & Distributed System Architecture"
            className="h-56 sm:h-64 lg:h-72"
            fallbackGradient="from-slate-950 via-cyan-950 to-slate-900"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/40" />
            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500 text-slate-950">
                  <Cloud className="w-3.5 h-3.5" />
                  AWS Certified Solutions Architect
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/85 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                  14+ Years Full-Stack &amp; Cloud Architecture
                </span>
              </div>

              <div className="max-w-2xl text-white">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mb-2">
                  Distributed Microservices, Search Pipelines &amp; Enterprise Cloud Delivery
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Proven execution across FinTech asset management (LAZARD), high-traffic retail
                  (Williams-Sonoma), healthcare (Medecision), and loyalty ecosystems.
                </p>
              </div>
            </div>
          </ShowcaseImage>
        </div>
      </section>

      <section id="engineering" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              <Briefcase className="w-4 h-4" />
              <span>Career Track Record (2010 – Present)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Engineering Experience Timeline
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAllExp(true)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${cardSurface}`}
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={() => setAllExp(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${cardSurface}`}
            >
              Collapse All
            </button>
          </div>
        </div>

        <div className="relative space-y-5">
          {PORTFOLIO_DATA.experience.map((exp) => {
            const isOpen = !!expandedExp[exp.id];
            return (
              <div
                key={exp.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${cardSurface}`}
              >
                <button
                  type="button"
                  onClick={() => toggleExp(exp.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                        {exp.period}
                      </span>
                      <span className={`text-xs font-medium ${mutedText}`}>• {exp.domain}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold">{exp.role}</h3>
                    <p className="text-sm sm:text-base font-medium text-cyan-500 dark:text-cyan-400">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-3">
                    <span className={`text-xs font-medium ${mutedText}`}>
                      {isOpen ? 'Hide details' : 'View impact & stack'}
                    </span>
                    <div
                      className={`p-2 rounded-xl border ${
                        darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-100 border-slate-200'
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div
                    className={`px-5 sm:px-7 pb-6 pt-2 border-t ${
                      darkMode ? 'border-slate-800/80' : 'border-slate-100'
                    }`}
                  >
                    <p className={`text-sm sm:text-base mb-4 leading-relaxed ${mutedText}`}>
                      {exp.summary}
                    </p>

                    <ul className="space-y-2.5 mb-5">
                      {exp.highlights.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                          <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                            darkMode
                              ? 'bg-slate-950/80 border-slate-800 text-slate-300'
                              : 'bg-slate-100 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
