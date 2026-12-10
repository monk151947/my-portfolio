import React, { useState } from 'react';
import {
  Waves,
  Bike,
  Footprints,
  Zap,
  Trophy,
  Flame,
  Medal,
  MapPin,
  Timer,
  Users,
  Activity,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../../assets/media';
import PodiumMedalSvg from '../../assets/PodiumMedalSvg';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import ShowcaseImage from '../ui/ShowcaseImage';

export default function EnduranceSection({ darkMode, cardSurface, mutedText, subtleBg, onRequestCoaching }) {
  const [selectedRaceKey, setSelectedRaceKey] = useState('im140');
  const [activeEnduranceTab, setActiveEnduranceTab] = useState('all');

  const activeRaceTelemetry = PORTFOLIO_DATA.raceTelemetryProfiles[selectedRaceKey];
  const { endurance, raceTelemetryProfiles } = PORTFOLIO_DATA;

  return (
    <section id="endurance" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div
        className={`rounded-3xl border p-6 sm:p-10 lg:p-12 ${
          darkMode
            ? 'bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-amber-950/25 border-amber-500/30'
            : 'bg-gradient-to-br from-white via-amber-50/35 to-amber-100/45 border-amber-200'
        }`}
      >
        <div className="group relative rounded-2xl border border-amber-500/35 overflow-hidden shadow-xl mb-10">
          <ShowcaseImage
            src={MEDIA_ASSETS.heroTriathlon}
            alt="Full IRONMAN 140.6, IRONMAN 70.3 & TATA Ultra 50K Endurance Arena"
            className="min-h-[260px] sm:min-h-[280px]"
            fallbackGradient="from-slate-950 via-amber-950 to-slate-900"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45" />
            <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-white">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500 text-slate-950">
                    140.6 IRONMAN • 70.3 • ULTRA 50K
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-300 border border-amber-400/30 backdrop-blur-md">
                    Triathlete • Coach • Official Pacer
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                  Endurance Arena: Going Beyond Limits on Land &amp; Open Water
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Full IRONMAN Malaysia (Langkawi) finisher, dual IRONMAN 70.3 finisher (Goa &amp;
                  Colombo), 3x podium runner, TATA Ultra 50K finisher, and dedicated endurance coach.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
                <div className="p-3 sm:p-4 rounded-xl bg-slate-950/80 border border-cyan-500/30 backdrop-blur-md text-center">
                  <Waves className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                  <div className="text-base sm:text-lg font-extrabold text-white">3.8 km</div>
                  <div className="text-[11px] uppercase tracking-wider text-cyan-300">Open Swim</div>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-slate-950/80 border border-amber-500/30 backdrop-blur-md text-center">
                  <Bike className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <div className="text-base sm:text-lg font-extrabold text-white">180 km</div>
                  <div className="text-[11px] uppercase tracking-wider text-amber-300">Aero Bike</div>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-slate-950/80 border border-rose-500/30 backdrop-blur-md text-center">
                  <Footprints className="w-5 h-5 text-rose-400 mx-auto mb-1" />
                  <div className="text-base sm:text-lg font-extrabold text-white">42.2–50K</div>
                  <div className="text-[11px] uppercase tracking-wider text-rose-300">Run &amp; Ultra</div>
                </div>
              </div>
            </div>
          </ShowcaseImage>
        </div>

        <div
          className={`rounded-2xl border p-5 sm:p-7 mb-10 ${
            darkMode ? 'bg-slate-950/80 border-amber-500/30' : 'bg-white border-amber-200 shadow-sm'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                <Zap className="w-4 h-4" />
                <span>Interactive Race-Day Telemetry Visualizer</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">{activeRaceTelemetry.label}</h3>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {activeRaceTelemetry.subtitle} • Total Distance:{' '}
                <span className="font-semibold text-amber-400">{activeRaceTelemetry.totalDistance}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.values(raceTelemetryProfiles).map((profile) => (
                <button
                  type="button"
                  key={profile.key}
                  onClick={() => setSelectedRaceKey(profile.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedRaceKey === profile.key
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-amber-500/40'
                      : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  {profile.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeRaceTelemetry.stages.map((stage, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border ${
                  darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Stage 0{idx + 1}
                  </span>
                  <span className="text-base font-extrabold">{stage.distance}</span>
                </div>
                <h4 className="font-bold text-base mb-2">{stage.name}</h4>
                <div className="w-full h-2.5 rounded-full bg-slate-800/40 overflow-hidden mb-2.5">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${stage.color} transition-all duration-500`}
                    style={{ width: `${Math.min(100, stage.sharePct + 28)}%` }}
                  />
                </div>
                <p className={`text-xs leading-relaxed ${mutedText}`}>{stage.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <span>Verified Race Finishes, Podiums &amp; Coaching</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All Milestones' },
              { key: 'triathlon', label: 'IRONMAN & 70.3' },
              { key: 'podiums', label: 'Podiums & Ultra' },
              { key: 'coaching', label: 'Coaching & Pacing' },
            ].map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveEnduranceTab(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeEnduranceTab === tab.key
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : `${cardSurface} ${mutedText}`
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {MEDIA_ASSETS.triathlonGallery.map((photo, idx) => (
            <div
              key={idx}
              className={`group rounded-2xl border overflow-hidden shadow-md transition-all ${
                darkMode ? 'border-amber-500/25 bg-slate-950' : 'border-amber-200 bg-white'
              }`}
            >
              <ShowcaseImage
                src={photo.src}
                alt={photo.title}
                className="h-48 sm:h-52"
                fallbackGradient={photo.fallbackGradient}
                badgeText={photo.tag}
                badgeColor="amber"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <h4 className="font-bold text-base leading-snug">{photo.title}</h4>
                  <p className="text-xs text-amber-300 mt-0.5">{photo.subtitle}</p>
                </div>
              </ShowcaseImage>
            </div>
          ))}
        </div>

        <div className="space-y-10">
          {(activeEnduranceTab === 'all' || activeEnduranceTab === 'triathlon') && (
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-amber-400">
                <Flame className="w-5 h-5" />
                <span>IRONMAN &amp; Triathlon Achievements</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {endurance.triathlon.map((race, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-2xl border transition-all ${
                      idx === 0
                        ? darkMode
                          ? 'bg-amber-500/10 border-amber-400/50'
                          : 'bg-amber-50 border-amber-400'
                        : cardSurface
                    }`}
                  >
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 mb-3">
                      {race.badge}
                    </span>
                    <h4 className="text-lg font-bold mb-1">{race.title}</h4>
                    <p className="text-xs font-semibold text-amber-400 mb-2">{race.event}</p>
                    <p className={`text-xs font-mono px-2.5 py-1 rounded-md inline-block mb-3 ${subtleBg}`}>
                      {race.distance}
                    </p>
                    <p className={`text-sm leading-relaxed ${mutedText}`}>{race.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeEnduranceTab === 'all' || activeEnduranceTab === 'podiums') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-amber-400">
                  <Medal className="w-5 h-5" />
                  <span>Podium &amp; Race Achievements</span>
                </h3>
                <div className="space-y-3.5">
                  {endurance.podiums.map((podium, idx) => (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl border transition-all hover:-translate-y-0.5 ${cardSurface}`}
                    >
                      <div className="flex items-start gap-4">
                        <PodiumMedalSvg
                          tier={idx === 0 ? 'gold' : 'silver'}
                          className="w-11 h-11 shrink-0 mt-0.5"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <h4 className="font-bold text-base sm:text-lg">{podium.title}</h4>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                              {podium.badge}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-amber-400 mb-1.5 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{podium.event}</span>
                          </p>
                          <p className={`text-sm ${mutedText}`}>{podium.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-amber-400">
                  <Timer className="w-5 h-5" />
                  <span>Endurance &amp; Ultra Running</span>
                </h3>
                <div className="space-y-3.5">
                  {endurance.ultra.map((run, idx) => (
                    <div key={idx} className={`p-5 rounded-2xl border ${cardSurface}`}>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30 mb-2">
                        {run.badge}
                      </span>
                      <h4 className="font-bold text-base sm:text-lg mb-1">{run.title}</h4>
                      <p className="text-xs font-medium text-amber-400 mb-2">{run.event}</p>
                      <p className={`text-sm leading-relaxed ${mutedText}`}>{run.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(activeEnduranceTab === 'all' || activeEnduranceTab === 'coaching') && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2 text-amber-400">
                <Users className="w-5 h-5" />
                <span>Coaching, Pacing &amp; Sports Leadership</span>
              </h3>

              <div
                className={`group rounded-2xl border overflow-hidden ${
                  darkMode ? 'bg-slate-950/80 border-amber-500/30' : 'bg-white border-amber-200 shadow-sm'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <ShowcaseImage
                      src={MEDIA_ASSETS.coachingFeature}
                      alt="Endurance Pacing, Coaching & Sports Ambassador Leadership"
                      className="h-56 sm:h-64 lg:h-full min-h-[240px]"
                      fallbackGradient="from-amber-900 via-slate-900 to-cyan-950"
                      badgeText="Community & Mentorship"
                      badgeColor="amber"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/40" />
                    </ShowcaseImage>
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                      <Activity className="w-4 h-4" />
                      <span>Guiding Athletes &amp; Engineering Teams Alike</span>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold">
                      From First 10K Finish Lines to Production Cloud Deployments
                    </h4>
                    <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                      Whether pacing a marathon bus on race morning, coaching first-time triathletes toward
                      an IRONMAN 70.3 finish, or mentoring software engineers in Ruby on Rails and cloud
                      architecture, I believe consistent, structured guidance unlocks extraordinary
                      results.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                        Official Race Pacer
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                        Triathlon &amp; Endurance Coach
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                        Tech Team Mentor
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {endurance.leadership.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className={`p-6 rounded-2xl border ${cardSurface}`}>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-4">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                      <p className={`text-sm leading-relaxed ${mutedText}`}>{item.description}</p>
                    </div>
                  );
                })}
              </div>

              <div
                className={`rounded-2xl border p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  darkMode
                    ? 'bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-slate-900 border-amber-500/40'
                    : 'bg-gradient-to-r from-amber-100/80 via-orange-50 to-white border-amber-300'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-amber-500 text-slate-950 shrink-0 shadow-md">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      1-on-1 Endurance Mentorship &amp; Race Pacing
                    </div>
                    <h4 className="text-base sm:text-lg font-bold">
                      Training for your first 10K, Half/Full Marathon, or IRONMAN 70.3 / 140.6?
                    </h4>
                    <p className={`text-xs sm:text-sm ${mutedText}`}>
                      Get structured swim-bike-run periodization, pacing strategy, and race-day guidance
                      tailored to busy professionals.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onRequestCoaching}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-md shadow-amber-500/20 shrink-0"
                >
                  <span>Start Endurance Coaching</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
