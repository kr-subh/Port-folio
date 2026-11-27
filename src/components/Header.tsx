import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import { letterpressAudio } from '../utils/audio';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  reducedMotion,
  onToggleReducedMotion
}) => {
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const toggleSound = () => {
    const muted = letterpressAudio.toggleMute();
    setIsMuted(muted);
  };

  const handleNavClick = (id: string) => {
    letterpressAudio.playMechanicalClick();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-md border-b border-paper-border transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Monogram */}
        <button
          onClick={() => handleNavClick('press-top')}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded"
          aria-label="Motion Press Home"
        >
          <div className="w-10 h-10 rounded bg-iron flex items-center justify-center text-paper-light font-display font-black text-xl border border-iron-brass shadow-sm group-hover:bg-cobalt transition-colors duration-200">
            MP
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif font-black text-lg text-iron tracking-tight group-hover:text-cobalt transition-colors">
                MOTION PRESS
              </span>
              <span className="text-[10px] font-mono uppercase bg-cobalt/10 text-cobalt px-1.5 py-0.5 rounded font-semibold border border-cobalt/20">
                Foundry Ed.
              </span>
            </div>
            <p className="text-xs font-mono text-iron-light">Saif Ullah Jafri • Full-Stack Developer</p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs uppercase tracking-wider font-semibold">
          <button
            onClick={() => handleNavClick('press-top')}
            className="px-3 py-2 text-iron hover:text-cobalt hover:bg-paper-warm/80 rounded transition-colors"
          >
            The Press
          </button>
          <button
            onClick={() => handleNavClick('skills-stage')}
            className="px-3 py-2 text-iron hover:text-cobalt hover:bg-paper-warm/80 rounded transition-colors"
          >
            Skills Specimen
          </button>
          <button
            onClick={() => handleNavClick('projects-stage')}
            className="px-3 py-2 text-iron hover:text-cobalt hover:bg-paper-warm/80 rounded transition-colors"
          >
            3D Posters
          </button>
          <button
            onClick={() => handleNavClick('about-section')}
            className="px-3 py-2 text-iron hover:text-cobalt hover:bg-paper-warm/80 rounded transition-colors"
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('opensource-section')}
            className="px-3 py-2 text-iron hover:text-cobalt hover:bg-paper-warm/80 rounded transition-colors"
          >
            Open Source
          </button>
        </nav>

        {/* Action Controls & Utilities */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Audio Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded border transition-colors flex items-center gap-1.5 text-xs font-mono ${
              isMuted
                ? 'border-paper-border text-iron-light hover:text-iron hover:bg-paper-warm'
                : 'border-cobalt bg-cobalt/10 text-cobalt font-bold'
            }`}
            title={isMuted ? 'Turn Sound On (Tactile Press Sound)' : 'Sound On (Click to Mute)'}
            aria-label={isMuted ? 'Turn Sound On' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden lg:inline">{isMuted ? 'Muted' : 'Sound'}</span>
          </button>

          {/* Reduced Motion Toggle */}
          <button
            onClick={onToggleReducedMotion}
            className={`px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider rounded border transition-colors hidden sm:block ${
              reducedMotion
                ? 'border-iron-brass bg-iron-brass/10 text-iron font-bold'
                : 'border-paper-border text-iron-light hover:text-iron hover:bg-paper-warm'
            }`}
            title="Toggle between full 3D scroll physics and simplified static mode"
          >
            {reducedMotion ? 'Static Mode' : '3D Motion'}
          </button>

          {/* Direct CTA */}
          <button
            onClick={() => handleNavClick('contact-section')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-cobalt text-paper-light font-mono text-xs font-semibold uppercase tracking-wider hover:bg-cobalt-deep transition-all shadow-sm hover:shadow"
          >
            Dispatch
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-iron hover:text-cobalt rounded border border-paper-border"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-paper-light border-b border-paper-border px-6 py-6 space-y-4 shadow-xl">
          <div className="font-mono text-xs uppercase tracking-widest text-iron-light border-b border-paper-border pb-2">
            Letterpress Navigation
          </div>
          <div className="flex flex-col space-y-3 font-serif text-lg font-bold">
            <button
              onClick={() => handleNavClick('press-top')}
              className="text-left text-iron hover:text-cobalt transition-colors"
            >
              01. The Vintage Press
            </button>
            <button
              onClick={() => handleNavClick('skills-stage')}
              className="text-left text-iron hover:text-cobalt transition-colors"
            >
              02. Skills Inked Specimen
            </button>
            <button
              onClick={() => handleNavClick('projects-stage')}
              className="text-left text-iron hover:text-cobalt transition-colors"
            >
              03. Standing 3D Posters
            </button>
            <button
              onClick={() => handleNavClick('about-section')}
              className="text-left text-iron hover:text-cobalt transition-colors"
            >
              04. About Saif Ullah Jafri
            </button>
            <button
              onClick={() => handleNavClick('opensource-section')}
              className="text-left text-iron hover:text-cobalt transition-colors"
            >
              05. Open Source (Silex & Budibase)
            </button>
            <button
              onClick={() => handleNavClick('contact-section')}
              className="text-left text-cobalt hover:underline transition-colors"
            >
              06. Contact & Dispatch
            </button>
          </div>

          <div className="pt-4 border-t border-paper-border flex items-center justify-between">
            <button
              onClick={onToggleReducedMotion}
              className="text-xs font-mono uppercase text-iron-light hover:text-iron"
            >
              Motion: {reducedMotion ? 'Reduced' : 'Full 3D'}
            </button>
            <button
              onClick={toggleSound}
              className="text-xs font-mono uppercase text-cobalt flex items-center gap-1"
            >
              {isMuted ? 'Turn Sound On' : 'Mute Sound'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
