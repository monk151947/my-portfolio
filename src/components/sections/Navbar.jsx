import React, { useState } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function Navbar({ darkMode, onToggleDarkMode, focusMode, onChangeFocusMode, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile, navLinks } = PORTFOLIO_DATA;
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
        darkMode ? 'bg-[#070B14]/85 border-slate-800/80' : 'bg-white/85 border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-sky-500 to-amber-500 p-[1.5px] shadow-md">
              <div
                className={`w-full h-full rounded-[10px] flex items-center justify-center font-bold text-sm tracking-wider ${
                  darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
                }`}
              >
                {profile.monogram}
              </div>
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg tracking-tight block leading-none">
                {profile.name}
              </span>
              <span className="text-[11px] font-medium tracking-wider uppercase text-cyan-500 dark:text-cyan-400">
                Architect • IRONMAN 140.6
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors hover:text-cyan-400 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className={`hidden md:flex items-center p-1 rounded-full border text-xs font-medium ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 text-slate-400'
                  : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
              role="group"
              aria-label="Profile spotlight filter"
            >
              {[
                { key: 'all', label: 'All' },
                { key: 'engineering', label: 'Engineering' },
                { key: 'endurance', label: 'Endurance' },
              ].map((mode) => (
                <button
                  type="button"
                  key={mode.key}
                  onClick={() => onChangeFocusMode(mode.key)}
                  className={`px-2.5 py-1 rounded-full transition-all ${
                    focusMode === mode.key
                      ? mode.key === 'endurance'
                        ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                        : 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                      : 'hover:text-cyan-400'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle color theme"
              className={`p-2.5 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-950 hover:from-cyan-400 hover:to-sky-400 transition-all shadow-md shadow-cyan-500/20"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={`lg:hidden p-2.5 rounded-xl border ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-200'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`lg:hidden py-4 border-t space-y-4 ${
              darkMode ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-semibold uppercase tracking-wider ${mutedText}`}>
                View Focus:
              </span>
              <div
                className={`flex items-center p-1 rounded-full border text-xs font-medium ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                {[
                  { key: 'all', label: 'All' },
                  { key: 'engineering', label: 'Software Eng' },
                  { key: 'endurance', label: 'Endurance' },
                ].map((mode) => (
                  <button
                    type="button"
                    key={mode.key}
                    onClick={() => onChangeFocusMode(mode.key)}
                    className={`px-3 py-1 rounded-full transition-all ${
                      focusMode === mode.key
                        ? mode.key === 'endurance'
                          ? 'bg-amber-500 text-slate-950 font-semibold'
                          : 'bg-cyan-500 text-slate-950 font-semibold'
                        : mutedText
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    darkMode ? 'hover:bg-slate-800/80 text-slate-200' : 'hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
