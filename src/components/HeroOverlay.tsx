import React from 'react';
import { Play, ArrowDown, Sparkles } from 'lucide-react';
import { letterpressAudio } from '../utils/audio';

interface HeroOverlayProps {
  onStartPress: () => void;
  scrollProgress: number;
}

export const HeroOverlay: React.FC<HeroOverlayProps> = ({
  onStartPress,
  scrollProgress
}) => {
  // Fade out hero overlay as user begins scrolling into the press sequence
  const opacity = Math.max(0, 1 - scrollProgress * 5);
  const pointerEvents = opacity > 0.1 ? 'auto' : 'none';

  const handleStart = () => {
    letterpressAudio.playStampImpression();
    onStartPress();
  };

  return (
    <div
      style={{ opacity, pointerEvents }}
      className="fixed inset-0 z-20 flex items-center transition-opacity duration-300 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Beside the press: Name, Title, and 'Start the press' Button */}
          <div className="lg:col-span-6 bg-paper-light/95 backdrop-blur-md p-8 sm:p-10 rounded-lg border-paper-double shadow-press pointer-events-auto max-w-xl">
            {/* Foundry Monogram & Edition Badge */}
            <div className="flex items-center gap-3 mb-6">
              <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest font-bold bg-cobalt text-paper-light rounded">
                Foundry Specimen
              </span>
              <span className="text-xs font-mono text-iron-light flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                Letterpress Idle • Ready to Print
              </span>
            </div>

            {/* Developer Name */}
            <h1 className="font-serif font-black text-4xl sm:text-5xl lg:text-6xl text-iron tracking-tight leading-[1.08] mb-3">
              Saif Ullah <br />
              <span className="letterpress-ink text-cobalt font-display">Jafri</span>
            </h1>

            {/* Title / Role */}
            <div className="inline-block py-1 px-3 bg-paper-warm border border-paper-border rounded mb-6">
              <h2 className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider text-iron">
                Full-Stack Developer
              </h2>
            </div>

            {/* Editorial Metaphor & Description */}
            <p className="text-iron-light text-base sm:text-lg leading-relaxed mb-8 font-serif italic">
              “Operating at the intersection of mechanical craftsmanship and modern web architecture. 
              Meticulous full-stack systems engineered with the permanence, weight, and precision of vintage letterpress.”
            </p>

            {/* The 'Start the press' Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={handleStart}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-iron text-paper-light font-mono text-sm font-bold uppercase tracking-wider rounded-md border-2 border-iron-brass shadow-lg hover:bg-cobalt hover:border-cobalt-light hover:shadow-poster transition-all duration-300 transform active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-cobalt"
                aria-label="Start the printing press sequence"
              >
                <div className="w-6 h-6 rounded-full bg-iron-brass flex items-center justify-center text-iron group-hover:bg-paper-light group-hover:text-cobalt transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span>Start the Press</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>

              <div className="text-xs font-mono text-iron-light flex items-center gap-1.5 justify-center sm:justify-start">
                <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
                <span>or scroll down to drive the flywheel</span>
              </div>
            </div>

            {/* Mechanical Press Specs Footer */}
            <div className="mt-8 pt-6 border-t border-paper-border grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-paper rounded border border-paper-border">
                <div className="text-[10px] font-mono text-iron-light uppercase">Stock</div>
                <div className="font-mono text-xs font-bold text-iron">300 GSM Cotton</div>
              </div>
              <div className="p-2 bg-paper rounded border border-paper-border">
                <div className="text-[10px] font-mono text-iron-light uppercase">Pigment</div>
                <div className="font-mono text-xs font-bold text-cobalt">Cobalt No. 5</div>
              </div>
              <div className="p-2 bg-paper rounded border border-paper-border">
                <div className="text-[10px] font-mono text-iron-light uppercase">Movable Type</div>
                <div className="font-mono text-xs font-bold text-iron">5 Core Skills</div>
              </div>
            </div>
          </div>

          {/* Right column prompt overlay */}
          <div className="hidden lg:flex lg:col-span-6 flex-col items-end text-right pointer-events-auto">
            <div className="bg-iron/80 backdrop-blur-md text-paper-light p-4 rounded-md border border-iron-brass max-w-xs shadow-press">
              <div className="font-mono text-xs uppercase text-iron-brass font-bold mb-1 flex items-center justify-end gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-iron-brass" />
                Continuous 3D Scene
              </div>
              <p className="text-xs font-mono text-paper-warm/80 leading-relaxed">
                Watch the flywheel turn, feed the cotton sheet beneath the cylinder, and lift printed project posters.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
