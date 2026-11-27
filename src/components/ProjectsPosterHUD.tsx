import React from 'react';
import { Project } from '../types';
import { ChevronRight } from 'lucide-react';
import { letterpressAudio } from '../utils/audio';

interface ProjectsPosterHUDProps {
  scrollProgress: number;
  onSelectProject: (project: Project) => void;
  projects: Project[];
}

export const ProjectsPosterHUD: React.FC<ProjectsPosterHUDProps> = ({
  scrollProgress,
  onSelectProject,
  projects
}) => {
  const isVisible = scrollProgress >= 0.62 && scrollProgress <= 0.98;
  const opacity = isVisible ? Math.min(1, Math.min((scrollProgress - 0.62) * 5, (0.98 - scrollProgress) * 6)) : 0;

  if (opacity <= 0.05) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed bottom-6 left-0 right-0 z-20 pointer-events-none transition-opacity duration-200"
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-paper-light/95 backdrop-blur-md p-4 sm:p-5 rounded-lg border-2 border-iron-brass shadow-poster pointer-events-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-paper-border pb-3 mb-3">
            <div>
              <span className="text-[10px] font-mono uppercase bg-iron text-paper-light px-2 py-0.5 rounded font-bold">
                Specimen Delivery Stage
              </span>
              <h3 className="font-serif font-black text-lg text-iron mt-1">
                3D Standing Project Posters
              </h3>
            </div>
            <p className="text-xs font-mono text-iron-light">
              Click either 3D poster directly or choose below to open the specification
            </p>
          </div>

          {/* Two Project Triggers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                onClick={() => {
                  letterpressAudio.playStampImpression();
                  onSelectProject(project);
                }}
                className={`p-3 rounded text-left border transition-all duration-200 flex items-center justify-between group ${
                  idx === 0
                    ? 'bg-cobalt/10 hover:bg-cobalt/20 border-cobalt/30 text-cobalt'
                    : 'bg-paper hover:bg-paper-warm border-paper-border text-iron'
                }`}
              >
                <div>
                  <div className="text-[10px] font-mono uppercase font-bold text-iron-light">
                    {idx === 0 ? 'Poster 01 • Cobalt Edition' : 'Poster 02 • Paper Edition'}
                  </div>
                  <div className="font-serif font-bold text-base text-iron group-hover:text-cobalt transition-colors">
                    {project.title}
                  </div>
                  <div className="text-xs font-mono text-iron-light line-clamp-1 mt-0.5">
                    {project.shortTagline}
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center border border-paper-border group-hover:bg-cobalt group-hover:text-paper-light transition-colors shrink-0 ml-2">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
