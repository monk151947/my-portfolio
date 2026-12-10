import React from 'react';
import { Compass, Code2, Trophy } from 'lucide-react';

export default function AboutSection({ darkMode, cardSurface, mutedText }) {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className={`rounded-3xl border p-6 sm:p-10 lg:p-12 ${cardSurface}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
              <Compass className="w-4 h-4" />
              <span>Dual-Discipline Philosophy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Architecting High-Availability Systems &amp; High-Endurance Mindsets
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed ${mutedText}`}>
              Over the past 14+ years, I have guided mission-critical software platforms from initial
              architecture and legacy modernization through cloud deployment and team scale-up. Whether
              building NestJS monorepos for global asset management, migrating enterprise search engines for
              high-volume retail, or authoring open-source RubyGems, my engineering philosophy centers on
              clarity, resilience, and mentorship.
            </p>
            <p className={`text-base sm:text-lg leading-relaxed ${mutedText}`}>
              Outside of software architecture, that exact same commitment to structured preparation and
              long-horizon pacing drives my life as a Full IRONMAN 140.6 finisher, ultra-runner, official race
              pacer, and endurance coach—helping fellow athletes turn intimidating finish lines into
              achievable milestones.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div
              className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-cyan-950/20 border-cyan-500/30' : 'bg-cyan-50/70 border-cyan-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base sm:text-lg">Full-Stack &amp; Cloud Leadership</h3>
              </div>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                End-to-end ownership across Ruby on Rails, Node.js, NestJS, TypeScript, Go, Vue.js, React,
                and AWS—pairing hands-on system design with supportive team mentoring.
              </p>
            </div>

            <div
              className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-amber-950/20 border-amber-500/30' : 'bg-amber-50/70 border-amber-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                  <Trophy className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base sm:text-lg">IRONMAN &amp; Endurance Coaching</h3>
              </div>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                140.6 &amp; 70.3 IRONMAN finisher, 50K ultra runner, 3x podium finisher, race pacer, and
                sports ambassador coaching athletes toward peak race-day execution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
