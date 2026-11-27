import React from 'react';
import { ArrowUp } from 'lucide-react';
import { letterpressAudio } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    letterpressAudio.playMechanicalClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-iron text-paper-warm py-16 border-t-4 border-iron-brass relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          {/* Colophon & Monogram */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-paper-light text-iron flex items-center justify-center font-display font-black text-xl border border-iron-brass">
                MP
              </div>
              <div>
                <div className="font-serif font-black text-xl text-paper-light">
                  MOTION PRESS
                </div>
                <div className="font-mono text-xs text-iron-brass">
                  Subhash Kumar Foundry Edition
                </div>
              </div>
            </div>
            <p className="text-xs font-mono text-paper-warm/70 leading-relaxed max-w-sm">
              An interactive 3D letterpress experience engineered with React, Three.js, React Three Fiber, GSAP, and Tailwind CSS.
            </p>
          </div>

          {/* Quick Specifications */}
          <div className="md:col-span-4 space-y-2 font-mono text-xs text-paper-warm/80">
            <div className="text-iron-brass uppercase tracking-widest font-bold mb-2">
              Foundry Specifications
            </div>
            <div>• Typography: Playfair Display, Cinzel, Space Grotesk</div>
            <div>• Palette: Bone Paper #F6F3EB, Cobalt Ink #0B3C9B</div>
            <div>• Letterpress Chassis: Dark Cast Iron & Polished Brass</div>
            <div>• Continuous 3D Engine: Three.js r169 / WebGL 2.0</div>
          </div>

          {/* Return to top */}
          <div className="md:col-span-3 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-iron-light text-paper-light border border-iron-brass/50 hover:bg-cobalt hover:border-cobalt-light font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Return to Top</span>
            </button>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-iron-light flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-paper-warm/50 gap-4">
          <div>
            © {new Date().getFullYear()} Subhash Kumar. All rights reserved. Built with precision.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/kr-subh" target="_blank" rel="noopener noreferrer" className="hover:text-iron-brass transition-colors">
              GitHub
            </a>
            <span className="text-paper-warm/30">•</span>
            <a href="https://www.linkedin.com/in/subhashkumar777/" target="_blank" rel="noopener noreferrer" className="hover:text-iron-brass transition-colors">
              LinkedIn
            </a>
            <span className="text-paper-warm/30">•</span>
            <a href="tel:+918955125916" className="hover:text-iron-brass transition-colors">
              +91 8955125916
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
