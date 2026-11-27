import React from 'react';
import { OPEN_SOURCE_PRS } from '../data/openSource';
import { ExternalLink, CheckCircle2, GitMerge } from 'lucide-react';

export const OpenSourceSection: React.FC = () => {
  return (
    <section id="opensource-section" className="py-24 bg-paper border-t border-paper-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-paper-warm border border-paper-border rounded font-mono text-xs uppercase tracking-widest text-cobalt font-bold mb-4">
            <GitMerge className="w-3.5 h-3.5 text-cobalt" />
            <span>Open Source Upstream Verification</span>
          </div>
          <h2 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-iron tracking-tight mb-4">
            Merged Pull Requests
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-iron-light leading-relaxed">
            Four production pull requests audited and merged into open-source developer platforms: Silex & Budibase.
          </p>
        </div>

        {/* 4 PRs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPEN_SOURCE_PRS.map((pr) => (
            <div
              key={pr.id}
              className="bg-paper-light p-6 sm:p-7 rounded-lg border-paper-double shadow-press hover:shadow-poster transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Plate */}
                <div className="flex items-center justify-between gap-3 mb-4 border-b border-paper-border pb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 text-xs font-mono font-bold rounded uppercase ${
                        pr.project === 'Budibase'
                          ? 'bg-iron text-paper-light'
                          : 'bg-cobalt text-paper-light'
                      }`}
                    >
                      {pr.project}
                    </span>
                    <span className="font-mono text-xs text-iron-light">
                      PR #{pr.prNumber}
                    </span>
                  </div>

                  {/* Merged Status Badge */}
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded font-mono text-xs font-bold uppercase">
                    <GitMerge className="w-3.5 h-3.5" />
                    Merged
                  </span>
                </div>

                {/* PR Title */}
                <h3 className="font-serif font-bold text-xl text-iron mb-2 group-hover:text-cobalt transition-colors leading-snug">
                  {pr.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-iron-light leading-relaxed font-sans mb-4">
                  {pr.description}
                </p>

                {/* Impact Statement */}
                <div className="bg-paper p-3.5 rounded border border-paper-border mb-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-cobalt mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cobalt" />
                    Engineering Impact
                  </div>
                  <div className="text-xs text-iron font-sans leading-normal">
                    {pr.impact}
                  </div>
                </div>
              </div>

              {/* Footer Meta & Verified Repository Link */}
              <div className="pt-4 border-t border-paper-border flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {pr.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-paper-warm text-iron-light font-mono text-[10px] font-semibold rounded border border-paper-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cobalt hover:text-cobalt-deep hover:underline"
                >
                  <span>Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
