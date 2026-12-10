import React, { useState } from 'react';
import { Cpu, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import TechBrandLogo from '../../assets/TechBrandLogo';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function TechStackSection({ darkMode, cardSurface, mutedText }) {
  const [coreLogoFilter, setCoreLogoFilter] = useState('all');
  const [activeSkillTab, setActiveSkillTab] = useState('all');

  const visibleCoreTechCards =
    coreLogoFilter === 'all'
      ? PORTFOLIO_DATA.coreTechCards
      : PORTFOLIO_DATA.coreTechCards.filter((card) => card.category === coreLogoFilter);

  const visibleSkillCategories =
    activeSkillTab === 'all'
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((cat) => cat.id === activeSkillTab);

  return (
    <>
      <section id="tech-stack" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
            <Cpu className="w-4 h-4" />
            <span>Architecture &amp; Tooling</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Languages, Frameworks &amp; Technical Matrix
          </h2>
          <p className={`text-sm sm:text-base max-w-2xl ${mutedText}`}>
            Core programming languages, backend/frontend frameworks, and cloud-data engines honed over 14+
            years of production engineering.
          </p>
        </div>

        <div
          className={`rounded-3xl border p-5 sm:p-7 mb-10 ${
            darkMode ? 'bg-slate-900/60 border-slate-800/90' : 'bg-white border-slate-200/90 shadow-sm'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>Core Languages &amp; Cloud Ecosystem</span>
              </h3>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                Click a filter pill to inspect core languages, frameworks, or cloud &amp; data platforms.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All (10)' },
                { key: 'languages', label: 'Languages' },
                { key: 'frameworks', label: 'Frameworks' },
                { key: 'cloud-data', label: 'Cloud & Data' },
              ].map((pill) => (
                <button
                  type="button"
                  key={pill.key}
                  onClick={() => setCoreLogoFilter(pill.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    coreLogoFilter === pill.key
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : darkMode
                      ? 'bg-slate-950/80 text-slate-300 border border-slate-800 hover:border-slate-700'
                      : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {visibleCoreTechCards.map((tech) => (
              <div
                key={tech.id}
                className={`group p-4 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  darkMode
                    ? 'bg-slate-950/75 border-slate-800/90 hover:border-cyan-500/40'
                    : 'bg-slate-50/80 border-slate-200/90 hover:border-cyan-400'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center p-2 border transition-transform duration-300 group-hover:scale-105 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <TechBrandLogo id={tech.id} className="w-8 h-8" />
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-md text-[11px] font-bold tracking-tight"
                    style={{
                      backgroundColor: `${tech.accent}22`,
                      color: darkMode ? '#F8FAFC' : '#0F172A',
                      border: `1px solid ${tech.accent}55`,
                    }}
                  >
                    {tech.experience}
                  </span>
                </div>

                <h4 className="font-bold text-base mb-1">{tech.name}</h4>
                <p className={`text-xs leading-relaxed ${mutedText}`}>{tech.domain}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveSkillTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeSkillTab === 'all'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : `${cardSurface} ${mutedText}`
            }`}
          >
            All Categories ({PORTFOLIO_DATA.skillCategories.length})
          </button>
          {PORTFOLIO_DATA.skillCategories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setActiveSkillTab(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeSkillTab === cat.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : `${cardSurface} ${mutedText}`
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div key={category.id} className={`p-6 rounded-2xl border transition-all ${cardSurface}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border ${
                        darkMode
                          ? 'bg-slate-950/70 border-slate-800 text-slate-200'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="achievements" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Certifications, Open Source &amp; Mentorship</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Engineering Highlights &amp; Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.engineeringHighlights.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${cardSurface}`}
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 mb-4">
                  {item.badge}
                </span>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${mutedText}`}>{item.description}</p>
              </div>

              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  <span>{item.linkLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{item.linkLabel}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
