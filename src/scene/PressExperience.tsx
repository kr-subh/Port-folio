import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LetterpressModel } from './LetterpressModel';
import { PaperAndPrintAssembly } from './PaperAndPrintAssembly';
import { Project } from '../types';

interface PressExperienceProps {
  scrollProgress: number;
  onSelectProject: (project: Project) => void;
  projects: Project[];
}

export const PressExperience: React.FC<PressExperienceProps> = ({
  scrollProgress,
  onSelectProject,
  projects
}) => {
  const cameraTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.2, 0));

  useFrame(({ camera }) => {
    // Continuous Camera Trajectory based on scrollProgress
    // 1. Wide shot: [0, 3.8, 9.2] -> looking at [0, 1.2, 0]
    // 2. Printing close-up: [-1.4, 2.6, 4.4] -> looking at [0, 0.8, 0.4]
    // 3. Poster display: [0, 2.4, 5.6] -> looking at [0, 1.4, 1.8]

    let targetCamPos: THREE.Vector3;
    let targetLookAt: THREE.Vector3;

    if (scrollProgress < 0.2) {
      const p = scrollProgress / 0.2;
      targetCamPos = new THREE.Vector3(
        THREE.MathUtils.lerp(0, -0.6, p),
        THREE.MathUtils.lerp(3.8, 3.2, p),
        THREE.MathUtils.lerp(9.2, 7.2, p)
      );
      targetLookAt = new THREE.Vector3(
        0,
        THREE.MathUtils.lerp(1.2, 1.0, p),
        THREE.MathUtils.lerp(0, 0.2, p)
      );
    } else if (scrollProgress < 0.58) {
      const p = (scrollProgress - 0.2) / 0.38;
      targetCamPos = new THREE.Vector3(
        THREE.MathUtils.lerp(-0.6, -1.3, p),
        THREE.MathUtils.lerp(3.2, 2.5, p),
        THREE.MathUtils.lerp(7.2, 4.5, p)
      );
      targetLookAt = new THREE.Vector3(
        0,
        THREE.MathUtils.lerp(1.0, 0.75, p),
        THREE.MathUtils.lerp(0.2, 0.5, p)
      );
    } else {
      const p = Math.min(1, (scrollProgress - 0.58) / 0.35);
      targetCamPos = new THREE.Vector3(
        THREE.MathUtils.lerp(-1.3, 0, p),
        THREE.MathUtils.lerp(2.5, 2.4, p),
        THREE.MathUtils.lerp(4.5, 5.5, p)
      );
      targetLookAt = new THREE.Vector3(
        0,
        THREE.MathUtils.lerp(0.75, 1.4, p),
        THREE.MathUtils.lerp(0.5, 1.8, p)
      );
    }

    // Smooth camera damping for buttery smooth motion in both directions
    camera.position.lerp(targetCamPos, 0.1);
    cameraTargetRef.current.lerp(targetLookAt, 0.1);
    camera.lookAt(cameraTargetRef.current);
  });

  return (
    <>
      {/* Directional Key Lighting with Cast Shadows */}
      <directionalLight
        position={[6, 9, 7]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />

      {/* Fill Light (Soft Warm Studio Tone) */}
      <directionalLight position={[-6, 5, 4]} intensity={0.7} color="#FFF5E6" />

      {/* Back / Rim Light for Cast Iron Edges and Brass Highlights */}
      <directionalLight position={[0, 6, -8]} intensity={1.2} color="#E0EDFF" />

      {/* Ambient Light */}
      <ambientLight intensity={0.55} color="#F6F3EB" />

      {/* Ground Floor Plane with Shadows */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <shadowMaterial opacity={0.22} />
      </mesh>

      {/* Letterpress Vintage Geometry */}
      <LetterpressModel scrollProgress={scrollProgress} />

      {/* Moving Paper, Cobalt Inking Reveal & Standing 3D Posters */}
      <PaperAndPrintAssembly
        scrollProgress={scrollProgress}
        onSelectProject={onSelectProject}
        projects={projects}
      />
    </>
  );
};
