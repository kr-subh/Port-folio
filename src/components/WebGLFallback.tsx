import React from 'react';
import { Project, Skill } from '../types';
import { ChevronRight } from 'lucide-react';

interface WebGLFallbackProps {
  projects: Project[];
  skills?: Skill[];
  onSelectProject: (project: Project) => void;
}

export const WebGLFallback: React.FC<WebGLFallbackProps> = ({
  projects,
  skills,
  onSelectProject
}) => {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto space-y-16">
      {/* Notice */}
      <div className="p-4 bg-paper-warm border border-iron-brass rounded-lg text-center font-mono text-xs text-iron max-w-xl mx-auto">
        <span className="font-bold text-cobalt">[Standard 2D Editorial Mode]</span> WebGL 3D acceleration is resting; presenting full specimens in high-fidelity editorial layout.
      </div>

      {/* 5 Core Inked Skills Plate */}
      {skills && (
        <div className="bg-paper-light p-6 rounded-lg border-paper-double shadow-md">
          <div className="text-center mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-cobalt font-bold">
              Cobalt Movable Type
            </span>
            <h3 className="font-serif font-black text-2xl text-iron mt-1">
              Imprinted Core Competencies
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {skills.map((s) => (
              <div key={s.id} className="p-3 bg-paper rounded border border-paper-border text-center">
                <div className="font-serif font-bold text-lg text-cobalt">{s.name}</div>
                <div className="text-[10px] font-mono text-iron-light uppercase mt-1">{s.role}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3D Poster Emulation */}
      <div>
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-cobalt font-bold">
            Project Showcase
          </span>
          <h2 className="font-serif font-black text-3xl sm:text-4xl text-iron mt-2">
            Standing Letterpress Posters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className={`p-8 rounded-lg cursor-pointer border-paper-double shadow-poster transform hover:-translate-y-1 transition-all duration-300 ${
                idx === 0
                  ? 'bg-cobalt text-paper-light border-iron-brass'
                  : 'bg-paper-light text-iron border-cobalt/40'
              }`}
            >
              <div className="font-mono text-xs uppercase tracking-wider font-bold mb-2 opacity-80">
                {project.badge} • Specimen 0{idx + 1}
              </div>
              <h3 className="font-serif font-black text-3xl mb-2">
                {project.title}
              </h3>
              <p className="font-serif italic text-base opacity-90 mb-6">
                “{project.shortTagline}”
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-semibold ${
                      idx === 0
                        ? 'bg-paper-light/15 text-paper-light'
                        : 'bg-paper-warm text-iron'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-current/20">
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Inspect Project Specification
                </span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
