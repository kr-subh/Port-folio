import React from 'react';
import { BIO } from '../data/bio';
import { ShieldCheck, Cpu, Terminal, ArrowUpRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="py-24 bg-paper-warm/60 border-t border-paper-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-paper border border-paper-border rounded font-mono text-xs uppercase tracking-widest text-cobalt font-bold mb-4">
            <span>Foundry Profile</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
            <span>Architectural Philosophy</span>
          </div>
          <h2 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-iron tracking-tight mb-4">
            About Saif Ullah Jafri
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-iron-light leading-relaxed">
            “Crafting software with the precision, permanence, and physical heft of vintage letterpress.”
          </p>
        </div>

        {/* Profile & Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Monogram & Core Stats */}
          <div className="lg:col-span-5 bg-paper-light p-8 rounded-lg border-paper-double shadow-press">
            <div className="w-20 h-20 rounded-lg bg-iron flex items-center justify-center text-paper-light font-display font-black text-3xl border-2 border-iron-brass shadow-md mb-6">
              SJ
            </div>

            <h3 className="font-serif font-black text-2xl text-iron mb-1">
              {BIO.name}
            </h3>
            <div className="font-mono text-xs uppercase font-bold text-cobalt mb-4">
              {BIO.title} • Worldwide Remote
            </div>

            <p className="text-sm text-iron-light font-sans leading-relaxed mb-6">
              {BIO.summary}
            </p>

            {/* Metrics Table */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-paper-border">
              {BIO.stats.map((stat, idx) => (
                <div key={idx} className="bg-paper p-3 rounded border border-paper-border text-center">
                  <div className="font-serif font-black text-2xl text-cobalt">{stat.value}</div>
                  <div className="font-mono text-[10px] text-iron-light uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Connect */}
            <div className="mt-6 pt-6 border-t border-paper-border flex flex-col sm:flex-row gap-3">
              <a
                href={BIO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 bg-iron text-paper-light text-xs font-mono font-bold rounded uppercase tracking-wider hover:bg-cobalt transition-colors"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${BIO.email}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 bg-paper border border-paper-border text-iron text-xs font-mono font-bold rounded uppercase tracking-wider hover:bg-paper-warm transition-colors"
              >
                <span>Email Dispatch</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3 Architectural Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-paper-light p-6 sm:p-8 rounded-lg border border-paper-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded bg-cobalt/10 text-cobalt border border-cobalt/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-black text-xl text-iron">
                    Resilient State & Concurrency Control
                  </h4>
                  <div className="font-mono text-xs text-cobalt font-semibold">
                    Zero Race Conditions • Defensive Validation
                  </div>
                </div>
              </div>
              <p className="text-sm text-iron-light leading-relaxed font-sans">
                I engineer systems that cannot enter corrupt states. Whether orchestrating distributed job workers for CodeRank with strict Docker cgroups or implementing atomic venue reservations in MongoDB, concurrency is controlled with mathematical rigor.
              </p>
            </div>

            <div className="bg-paper-light p-6 sm:p-8 rounded-lg border border-paper-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded bg-iron-brass/15 text-iron border border-iron-brass/30">
                  <Cpu className="w-5 h-5 text-iron-brass" />
                </div>
                <div>
                  <h4 className="font-serif font-black text-xl text-iron">
                    Full-Stack Cohesion (MERN & TypeScript)
                  </h4>
                  <div className="font-mono text-xs text-iron font-semibold">
                    End-to-End Type Safety • Predictable APIs
                  </div>
                </div>
              </div>
              <p className="text-sm text-iron-light leading-relaxed font-sans">
                Frontend and backend should feel like parts of one mechanical gear train. I leverage React, Node.js, Express, and MongoDB to build end-to-end type contracts, clean middleware separation, and responsive interfaces that load instantly.
              </p>
            </div>

            <div className="bg-paper-light p-6 sm:p-8 rounded-lg border border-paper-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded bg-cobalt/10 text-cobalt border border-cobalt/20">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-black text-xl text-iron">
                    Open Source Craftsmanship
                  </h4>
                  <div className="font-mono text-xs text-cobalt font-semibold">
                    Direct Upstream Contributions
                  </div>
                </div>
              </div>
              <p className="text-sm text-iron-light leading-relaxed font-sans">
                True engineering maturity is demonstrated by solving bugs in large-scale shared ecosystems. Contributing directly to Budibase and Silex has sharpened my diagnostic reflexes, profiling skills, and respect for backward compatibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
