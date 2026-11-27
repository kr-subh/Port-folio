import React, { useEffect, useRef } from 'react';
import { Project } from '../types';
import { X, ExternalLink, CheckCircle, Cpu, Layers } from 'lucide-react';
import { letterpressAudio } from '../utils/audio';

const GitHubModalIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const modalContentRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        letterpressAudio.playMechanicalClick();
        onClose();
      }
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // Prevent background scroll while modal is open
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-iron-dark/75 backdrop-blur-md transition-opacity duration-200 animate-fadeIn overflow-y-auto"
      onClick={() => {
        letterpressAudio.playMechanicalClick();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        ref={modalContentRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] bg-paper-light border-paper-double shadow-2xl rounded-lg flex flex-col overflow-hidden text-iron my-auto"
      >
        {/* Modal Header Plate */}
        <div className="bg-paper-warm border-b border-paper-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-cobalt"></span>
            <span className="font-mono text-xs uppercase tracking-widest font-bold text-cobalt">
              {project.badge} • Specimen Ref: {project.id.toUpperCase()}
            </span>
          </div>

          {/* Working Close Button (Top-Right) */}
          <button
            onClick={() => {
              letterpressAudio.playMechanicalClick();
              onClose();
            }}
            className="p-1.5 rounded-md text-iron-light hover:text-iron hover:bg-paper-border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            aria-label="Close Project Specification Panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          {/* Title & Tagline */}
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-iron-light mb-1">
              {project.category} • {project.year}
            </div>
            <h2
              id="project-modal-title"
              className="font-serif font-black text-3xl sm:text-4xl text-iron tracking-tight mb-2"
            >
              {project.title}
            </h2>
            <p className="font-serif italic text-lg sm:text-xl text-cobalt leading-snug">
              “{project.shortTagline}”
            </p>
          </div>

          {/* Production Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-paper p-4 rounded-lg border border-paper-border">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="text-center p-2">
                <div className="font-serif font-black text-xl sm:text-2xl text-cobalt">
                  {metric.value}
                </div>
                <div className="font-mono text-[11px] text-iron-light uppercase tracking-wider mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Overview */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-iron mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-iron-brass rounded-sm"></span>
              System Overview & Problem Statement
            </h3>
            <p className="text-iron-light leading-relaxed text-base font-sans">
              {project.description}
            </p>
          </div>

          {/* Architecture & Engineering Deep-Dive */}
          <div className="bg-paper p-5 rounded-lg border border-paper-border">
            <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-cobalt mb-2 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cobalt" />
              Technical Architecture & Concurrency Strategy
            </h3>
            <p className="text-iron-light leading-relaxed text-sm font-sans mb-3">
              {project.architecture}
            </p>
            <div className="font-mono text-xs text-iron font-semibold flex items-center gap-2 pt-2 border-t border-paper-border">
              <span className="text-cobalt">Guarantees:</span> Sub-millisecond queuing, idempotent state machines, zero race conditions.
            </div>
          </div>

          {/* Core Engineered Capabilities */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-iron mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-iron" />
              Core Engineered Capabilities
            </h3>
            <ul className="space-y-2.5">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-iron-light">
                  <CheckCircle className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                  <span className="leading-normal">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Production Tech Stack */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-iron mb-3">
              Production Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-paper-warm border border-paper-border text-iron font-mono text-xs font-semibold rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="bg-paper-warm border-t border-paper-border px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-paper border border-paper-border hover:bg-paper-light text-iron text-xs font-mono font-bold rounded transition-colors w-full sm:w-auto"
              >
                <GitHubModalIcon className="w-4 h-4" />
                Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-cobalt hover:bg-cobalt-deep text-paper-light text-xs font-mono font-bold rounded transition-colors w-full sm:w-auto"
              >
                <ExternalLink className="w-4 h-4" />
                Live Architecture
              </a>
            )}
          </div>

          {/* Primary Close Button */}
          <button
            onClick={() => {
              letterpressAudio.playMechanicalClick();
              onClose();
            }}
            className="w-full sm:w-auto px-5 py-2 bg-iron text-paper-light hover:bg-iron-light font-mono text-xs uppercase font-bold tracking-wider rounded border border-iron-brass transition-colors"
          >
            Close Specification
          </button>
        </div>
      </div>
    </div>
  );
};
