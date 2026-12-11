'use client';

import React, { useState } from 'react';
import PortfolioErrorBoundary from '../components/ui/PortfolioErrorBoundary';
import Navbar from '../components/sections/Navbar';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import EngineeringSection from '../components/sections/EngineeringSection';
import TechStackSection from '../components/sections/TechStackSection';
import EnduranceSection from '../components/sections/EnduranceSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/sections/Footer';

function PortfolioContent() {
  const [darkMode, setDarkMode] = useState(true);
  const [focusMode, setFocusMode] = useState('engineering');
  const [customProfilePhoto, setCustomProfilePhoto] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Software Architecture / Engineering Role',
    message: '',
  });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProfilePhotoUpload = (e) => {
    try {
      const file = e?.target?.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCustomProfilePhoto(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.warn('Error handling profile photo upload:', err);
    }
  };

  const handleRequestCoaching = () => {
    setFormData((prev) => ({
      ...prev,
      topic: 'Triathlon / Endurance Coaching',
    }));
    scrollToSection('contact');
  };

  const bgMain = darkMode ? 'bg-[#070B14] text-slate-100' : 'bg-slate-50 text-slate-900';
  const cardSurface = darkMode
    ? 'bg-slate-900/75 border-slate-800/90 hover:border-slate-700'
    : 'bg-white border-slate-200/90 shadow-sm hover:border-slate-300';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const subtleBg = darkMode ? 'bg-slate-950/60' : 'bg-slate-100/80';

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans antialiased ${bgMain}`}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl transition-opacity duration-500 ${
            darkMode ? 'bg-cyan-500/10 opacity-100' : 'bg-cyan-400/15 opacity-70'
          }`}
        />
        <div
          className={`absolute top-1/3 -right-32 w-96 h-96 rounded-full blur-3xl transition-opacity duration-500 ${
            darkMode ? 'bg-amber-500/10 opacity-100' : 'bg-amber-400/15 opacity-70'
          }`}
        />
      </div>

      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        focusMode={focusMode}
        onChangeFocusMode={setFocusMode}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10">
        <HeroSection
          darkMode={darkMode}
          cardSurface={cardSurface}
          mutedText={mutedText}
          customProfilePhoto={customProfilePhoto}
          onPhotoUpload={handleProfilePhotoUpload}
          onNavigate={scrollToSection}
        />

        <AboutSection darkMode={darkMode} cardSurface={cardSurface} mutedText={mutedText} />

        {(focusMode === 'all' || focusMode === 'engineering') && (
          <>
            <EngineeringSection darkMode={darkMode} cardSurface={cardSurface} mutedText={mutedText} />
            <TechStackSection darkMode={darkMode} cardSurface={cardSurface} mutedText={mutedText} />
          </>
        )}

        {(focusMode === 'all' || focusMode === 'endurance') && (
          <EnduranceSection
            darkMode={darkMode}
            cardSurface={cardSurface}
            mutedText={mutedText}
            subtleBg={subtleBg}
            onRequestCoaching={handleRequestCoaching}
          />
        )}

        <ContactSection
          darkMode={darkMode}
          cardSurface={cardSurface}
          mutedText={mutedText}
          formData={formData}
          setFormData={setFormData}
        />
      </main>

      <Footer darkMode={darkMode} mutedText={mutedText} />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioErrorBoundary>
      <PortfolioContent />
    </PortfolioErrorBoundary>
  );
}
