import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroOverlay } from './components/HeroOverlay';
import { SkillsInkingHUD } from './components/SkillsInkingHUD';
import { ProjectsPosterHUD } from './components/ProjectsPosterHUD';
import { ProjectModal } from './components/ProjectModal';
import { AboutSection } from './components/AboutSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WebGLFallback } from './components/WebGLFallback';
import { PressCanvas } from './scene/PressCanvas';
import { PROJECTS } from './data/projects';
import { SKILLS } from './data/skills';
import { Project } from './types';
import { letterpressAudio } from './utils/audio';

export const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [webGLAvailable, setWebGLAvailable] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  
  const pressTrackRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef<number>(0);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setReducedMotion(true);
    }
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Synchronized Bi-Directional Scroll Driver
  useEffect(() => {
    const handleScroll = () => {
      if (!pressTrackRef.current) return;
      
      const track = pressTrackRef.current;
      const trackHeight = track.offsetHeight;
      const viewportHeight = window.innerHeight;
      const currentY = window.scrollY;

      // Calculate progress between 0 and 1 through the 3D letterpress track
      const maxScroll = trackHeight - viewportHeight;
      if (maxScroll > 0) {
        const progress = Math.min(1, Math.max(0, currentY / maxScroll));
        setScrollProgress(progress);
      }

      // Play subtle mechanical tactile feedback if scrolling at moderate speed
      const delta = Math.abs(currentY - lastScrollY.current);
      if (delta > 25 && currentY < trackHeight) {
        // Trigger subtle click
        letterpressAudio.playMechanicalClick();
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if an input is focused or modal is open
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
      if (selectedProject) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        letterpressAudio.playMechanicalClick();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        letterpressAudio.playMechanicalClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  // Navigate directly to sections or stages
  const handleNavigate = useCallback((sectionId: string) => {
    if (!pressTrackRef.current) return;
    const trackHeight = pressTrackRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const maxTrackScroll = trackHeight - viewportHeight;

    if (sectionId === 'press-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'skills-stage') {
      // Moves to middle of roller inking sequence
      window.scrollTo({ top: maxTrackScroll * 0.38, behavior: 'smooth' });
    } else if (sectionId === 'projects-stage') {
      // Moves to standing 3D posters view
      window.scrollTo({ top: maxTrackScroll * 0.78, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // 'Start the press' CTA moves visitor directly into the active print sequence
  const handleStartPress = useCallback(() => {
    if (!pressTrackRef.current) return;
    const trackHeight = pressTrackRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const targetScroll = (trackHeight - viewportHeight) * 0.35;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-paper text-iron font-sans selection:bg-cobalt selection:text-paper-light antialiased relative">
      {/* Stationary Header & Navigation throughout */}
      <Header
        onNavigate={handleNavigate}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion(!reducedMotion)}
      />

      {/* ========================================================
          3D CONTINUOUS LETTERPRESS SCROLL TRACK (h-[360vh])
      ======================================================== */}
      <div id="press-top" ref={pressTrackRef} className="relative h-[360vh]">
        {/* Sticky 3D Viewport Container */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* 3D WebGL Canvas or Fallback */}
          {webGLAvailable && !reducedMotion ? (
            <PressCanvas
              scrollProgress={scrollProgress}
              onSelectProject={(p) => setSelectedProject(p)}
              projects={PROJECTS}
              onWebGLUnavailable={() => setWebGLAvailable(false)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-6 bg-paper-warm/50">
              <WebGLFallback
                projects={PROJECTS}
                skills={SKILLS}
                onSelectProject={(p) => setSelectedProject(p)}
              />
            </div>
          )}

          {/* Step 1: Wide Shot Hero Content (Name, Role, Start the Press) */}
          <HeroOverlay
            onStartPress={handleStartPress}
            scrollProgress={scrollProgress}
          />

          {/* Step 2: Roller Contact Inking HUD (Revealing Skills in Cobalt Ink) */}
          <SkillsInkingHUD scrollProgress={scrollProgress} />

          {/* Step 3: Standing Project Posters HUD (CodeRank & Campus Event) */}
          <ProjectsPosterHUD
            scrollProgress={scrollProgress}
            onSelectProject={(p) => setSelectedProject(p)}
            projects={PROJECTS}
          />
        </div>
      </div>

      {/* ========================================================
          EDITORIAL SECTIONS (Accessible directly from Nav or Scroll)
      ======================================================== */}
      <main className="relative z-10 bg-paper">
        {/* Full Skills Specimen Grid */}
        <SkillsSection />

        {/* About Section: Saif Ullah Jafri */}
        <AboutSection />

        {/* Open Source Contributions: Silex & Budibase */}
        <OpenSourceSection />

        {/* Telegram Dispatch / Contact Section */}
        <ContactSection />
      </main>

      {/* Colophon & Footer */}
      <Footer />

      {/* High-Readability Project Detail Panel with Working Close Button */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default App;
