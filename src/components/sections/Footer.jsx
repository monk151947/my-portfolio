import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function Footer({ darkMode, mutedText }) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer
      className={`border-t py-8 px-4 sm:px-6 lg:px-8 ${
        darkMode ? 'border-slate-800/80 bg-slate-950/60' : 'border-slate-200 bg-white/80'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="font-bold">{profile.name}</span>
          <span className={mutedText}>•</span>
          <span className={mutedText}>Lead Software Engineer &amp; IRONMAN 140.6 Finisher</span>
        </div>
        <div className={mutedText}>
          © {new Date().getFullYear()} {profile.name}. Built with precision &amp; endurance.
        </div>
      </div>
    </footer>
  );
}
