import React from 'react';
import {
  Code2,
  Trophy,
  GitBranch,
  Layers,
  Mail,
  Phone,
  ExternalLink,
  Upload,
  Cloud,
  Medal,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../../assets/media';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import ShowcaseImage from '../ui/ShowcaseImage';

export default function HeroSection({
  darkMode,
  cardSurface,
  mutedText,
  customProfilePhoto,
  onPhotoUpload,
  onNavigate,
}) {
  const { profile, keyMetrics } = PORTFOLIO_DATA;

  return (
    <section className="pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
        <div className="lg:col-span-5">
          <div className="space-y-4">
            <div
              className={`group relative rounded-3xl border p-3 shadow-2xl transition-all ${
                darkMode
                  ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/50 border-slate-700/80 ring-1 ring-cyan-400/25'
                  : 'bg-gradient-to-br from-white via-slate-50 to-cyan-50/70 border-slate-300 ring-1 ring-cyan-500/20'
              }`}
            >
              <div className="relative rounded-2xl overflow-hidden">
                <ShowcaseImage
                  src={customProfilePhoto || MEDIA_ASSETS.profilePortrait}
                  alt={`${profile.name} — Lead Software Engineer`}
                  className="h-80 sm:h-96"
                  imgClassName="object-cover object-top"
                  fallbackGradient="from-slate-900 via-cyan-950 to-slate-900"
                >
                  {/* <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-950/85 text-white border border-white/15 backdrop-blur-md shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Executive &amp; Athlete Profile</span>
                    </span>

                    <label
                      className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-white/95 hover:bg-white text-slate-950 shadow-lg backdrop-blur-md transition-all"
                      title="Upload your own headshot or IRONMAN finish photo"
                    >
                      <Upload className="w-3.5 h-3.5 text-cyan-600" />
                      <span>{customProfilePhoto ? 'Change Photo' : 'Replace with Your Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={onPhotoUpload}
                        className="hidden"
                      />
                    </label>
                  </div> */}

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-cyan-500 text-slate-950 shadow-xs">
                        AWS Certified Architect
                      </span>
                      {/* <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-amber-500 text-slate-950 shadow-xs">
                        IRONMAN
                      </span> */}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-tight">
                      {profile.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5 font-medium">
                      Lead Full-Stack Engineer (14+ Yrs) 
                    </p>
                  </div>
                </ShowcaseImage>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div
                className={`group rounded-2xl border overflow-hidden shadow-lg transition-all ${
                  darkMode ? 'border-cyan-500/30 bg-slate-900' : 'border-cyan-200 bg-white'
                }`}
              >
                <ShowcaseImage
                  src={MEDIA_ASSETS.heroEngineering}
                  alt="Full-Stack & Cloud System Architecture"
                  className="h-32 sm:h-36"
                  fallbackGradient="from-cyan-900 via-sky-950 to-slate-950"
                  badgeText="Engineering"
                  badgeColor="cyan"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <p className="text-xs font-bold leading-snug">Rails • Node • Nest • Go</p>
                  </div>
                </ShowcaseImage>
              </div>

              <div
                className={`group rounded-2xl border overflow-hidden shadow-lg transition-all ${
                  darkMode ? 'border-amber-500/30 bg-slate-900' : 'border-amber-200 bg-white'
                }`}
              >
                <ShowcaseImage
                  src={MEDIA_ASSETS.heroTriathlon}
                  alt="IRONMAN 140.6 & Coastal Triathlon Endurance"
                  className="h-32 sm:h-36"
                  fallbackGradient="from-amber-900 via-orange-950 to-slate-950"
                  badgeText="Endurance"
                  badgeColor="amber"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <p className="text-xs font-bold leading-snug">140.6 &amp; 70.3 Finisher</p>
                  </div>
                </ShowcaseImage>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div
            className={`inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium mb-6 ${
              darkMode
                ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                : 'bg-white border-slate-200 text-slate-800 shadow-sm'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>{profile.tagline}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Lead{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 bg-clip-text text-transparent">
              Full-Stack Software Engineer
            </span>{' '}
            &amp;{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
              AWS Certified Architect
            </span>
          </h1>

          <p className={`text-base sm:text-lg leading-relaxed max-w-2xl mb-8 ${mutedText}`}>
            {profile.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <button
              type="button"
              onClick={() => onNavigate('engineering')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-lg shadow-cyan-500/20"
            >
              <Code2 className="w-5 h-5" />
              Explore Engineering Work
            </button>
            <button
              type="button"
              onClick={() => onNavigate('endurance')}
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base border transition-all ${
                darkMode
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 hover:bg-amber-500/20'
                  : 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Trophy className="w-5 h-5 text-amber-400" />
              Endurance &amp; Coaching
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border transition-colors ${cardSurface}`}
            >
              <GitBranch className="w-4 h-4 text-cyan-400" />
              <span>GitHub (@monk151947)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href={profile.freelancer}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border transition-colors ${cardSurface}`}
            >
              <GitBranch className="w-4 h-4 text-cyan-400" />
              <span>Up Work (FreeLancer)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href={profile.stackoverflow}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border transition-colors ${cardSurface}`}
            >
              <Layers className="w-4 h-4 text-amber-400" />
              <span>StackOverflow</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border transition-colors ${cardSurface}`}
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>{profile.email}</span>
            </a>
            <a
              href="https://wa.me/9945318412"
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border transition-colors ${cardSurface}`}
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Me</span>
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {keyMetrics.map((metric, idx) => (
          <div key={idx} className={`p-5 rounded-2xl border backdrop-blur-sm transition-all ${cardSurface}`}>
            <div className="flex items-center justify-between mb-2">
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${
                  metric.accent === 'cyan' ? 'text-cyan-400' : 'text-amber-400'
                }`}
              >
                {metric.label}
              </span>
              {metric.accent === 'cyan' ? (
                <Cloud className="w-4 h-4 text-cyan-400/80" />
              ) : (
                <Medal className="w-4 h-4 text-amber-400/80" />
              )}
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight">{metric.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
