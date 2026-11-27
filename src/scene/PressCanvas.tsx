import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PressExperience } from './PressExperience';
import { Project } from '../types';

interface PressCanvasProps {
  scrollProgress: number;
  onSelectProject: (project: Project) => void;
  projects: Project[];
  onWebGLUnavailable?: () => void;
}

export const PressCanvas: React.FC<PressCanvasProps> = ({
  scrollProgress,
  onSelectProject,
  projects,
  onWebGLUnavailable
}) => {
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);

  // Check WebGL availability safely
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        onWebGLUnavailable?.();
      }
    } catch {
      setHasWebGL(false);
      onWebGLUnavailable?.();
    }
  }, [onWebGLUnavailable]);

  if (!hasWebGL) {
    return null;
  }

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden">
      <Canvas
        shadows
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
          alpha: true
        }}
        dpr={[1, 2]}
        camera={{
          position: [0, 3.8, 9.2],
          fov: 42,
          near: 0.1,
          far: 50
        }}
        onCreated={({ gl }) => {
          // Required for authentic letterpress roller clipping reveal
          gl.localClippingEnabled = true;
        }}
      >
        <Suspense fallback={null}>
          <PressExperience
            scrollProgress={scrollProgress}
            onSelectProject={onSelectProject}
            projects={projects}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
