import React from 'react';
import { SKILLS } from '../data/skills';
import { Code, Layers, Server, Workflow, Database, Check } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'JavaScript':
        return <Code className="w-5 h-5 text-cobalt" />;
      case 'React':
        return <Layers className="w-5 h-5 text-cobalt" />;
      case 'Node.js':
        return <Server className="w-5 h-5 text-cobalt" />;
      case 'Express.js':
        return <Workflow className="w-5 h-5 text-cobalt" />;
      case 'MongoDB':
        return <Database className="w-5 h-5 text-cobalt" />;
      default:
        return <Code className="w-5 h-5 text-cobalt" />;
    }
  };

  return (
    <section id="skills-stage" className="py-24 bg-paper-warm/40 border-t border-paper-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-paper border border-paper-border rounded font-mono text-xs uppercase tracking-widest text-cobalt font-bold mb-4">
            <span>Movable Type Specimen</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
            <span>Five Core Stack Components</span>
          </div>
          <h2 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-iron tracking-tight mb-4">
            The Inked Skills Specimen
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-iron-light leading-relaxed">
            Imprinted in high-density cobalt ink on 300 GSM cotton stock. Engineered for production scale.
          </p>
        </div>

        {/* 5 Skills Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.id}
              className={`bg-paper-light p-6 sm:p-7 rounded-lg border-paper-double shadow-press hover:shadow-poster transition-all duration-300 flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 border-b border-paper-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded bg-cobalt/10 border border-cobalt/20">
                      {getIcon(skill.name)}
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-iron-light uppercase tracking-wider block">
                        Type Block 0{idx + 1}
                      </span>
                      <span className="font-mono text-xs font-bold text-cobalt uppercase">
                        {skill.role}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-paper rounded border border-paper-border text-iron">
                    {skill.experience}
                  </span>
                </div>

                <h3 className="font-serif font-black text-2xl text-iron mb-2">
                  {skill.name}
                </h3>

                <p className="text-sm text-iron-light font-sans leading-relaxed mb-6">
                  {skill.description}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-paper-border">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-iron-light mb-2 font-semibold">
                    Core Competency Keywords
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {skill.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 bg-paper text-iron font-mono text-[11px] rounded border border-paper-border flex items-center gap-1"
                      >
                        <Check className="w-2.5 h-2.5 text-cobalt" />
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 bg-paper-warm/80 rounded border border-paper-border/80 text-[10px] font-mono text-iron-light italic">
                  {skill.letterpressDetails}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
