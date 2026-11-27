import React from 'react';
import { SKILLS } from '../data/skills';

interface SkillsInkingHUDProps {
  scrollProgress: number;
}

export const SkillsInkingHUD: React.FC<SkillsInkingHUDProps> = ({ scrollProgress }) => {
  // Visible during paper feed and roller inking sequence (0.16 to 0.62)
  const isVisible = scrollProgress >= 0.16 && scrollProgress <= 0.62;
  const opacity = isVisible ? Math.min(1, Math.min((scrollProgress - 0.16) * 6, (0.62 - scrollProgress) * 6)) : 0;

  if (opacity <= 0.05) return null;

  // Calculate which skill is currently passing the impression cylinder
  // Scroll range 0.20 -> 0.58 divided into 5 segments
  const activeIndex = Math.min(
    4,
    Math.max(0, Math.floor(((scrollProgress - 0.2) / 0.38) * 5))
  );
  const currentSkill = SKILLS[activeIndex];

  return (
    <div
      style={{ opacity }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20 w-full max-w-2xl px-4 pointer-events-none transition-opacity duration-200"
    >
      <div className="bg-paper-light/95 backdrop-blur-md p-4 sm:p-5 rounded-lg border-2 border-cobalt/40 shadow-poster pointer-events-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-paper-border pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cobalt animate-ping"></span>
            <span className="text-xs font-mono uppercase font-bold text-cobalt tracking-wider">
              Roller Contact Inking
            </span>
          </div>
          <div className="text-xs font-mono text-iron-light">
            Impression Stage: <span className="font-bold text-iron">{activeIndex + 1} / 5</span>
          </div>
        </div>

        {/* 5 Skills Progress Bar Indicator */}
        <div className="grid grid-cols-5 gap-1.5 mb-3">
          {SKILLS.map((skill, idx) => {
            const isImpressed = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={skill.id}
                className={`py-1.5 px-1 text-center rounded text-[11px] font-mono font-bold transition-all duration-200 ${
                  isCurrent
                    ? 'bg-cobalt text-paper-light ring-2 ring-cobalt-light scale-105 shadow-md'
                    : isImpressed
                    ? 'bg-cobalt/20 text-cobalt border border-cobalt/40'
                    : 'bg-paper-warm text-iron-light/60 border border-paper-border'
                }`}
              >
                {skill.name}
              </div>
            );
          })}
        </div>

        {/* Current Active Skill Detail Callout */}
        <div className="flex items-center justify-between bg-paper p-3 rounded border border-paper-border">
          <div>
            <div className="text-[10px] font-mono uppercase text-cobalt font-bold">
              Imprinting Specimen
            </div>
            <div className="font-serif font-black text-xl text-iron">
              {currentSkill.name}
            </div>
            <div className="text-xs text-iron-light font-mono mt-0.5">
              {currentSkill.role}
            </div>
          </div>
          <div className="text-right">
            <span className="inline-block px-2 py-1 bg-cobalt/10 text-cobalt font-mono text-[10px] font-bold rounded uppercase">
              Cobalt Verified
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
