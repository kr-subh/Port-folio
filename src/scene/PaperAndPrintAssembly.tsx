import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createPaperTexture, createInkedSheetTexture, createPosterTexture } from './textures';
import { Project } from '../types';

interface PaperAndPrintAssemblyProps {
  scrollProgress: number;
  onSelectProject: (project: Project) => void;
  projects: Project[];
}

export const PaperAndPrintAssembly: React.FC<PaperAndPrintAssemblyProps> = ({
  scrollProgress,
  onSelectProject,
  projects
}) => {
  const paperGroupRef = useRef<THREE.Group>(null);
  const posterLeftPivotRef = useRef<THREE.Group>(null);
  const posterRightPivotRef = useRef<THREE.Group>(null);

  // Textures memoized
  const paperTexture = useMemo(() => createPaperTexture(), []);
  const inkedTexture = useMemo(() => createInkedSheetTexture(), []);

  const poster1Texture = useMemo(() => {
    const p = projects[0];
    return createPosterTexture(
      p.title,
      p.category,
      p.shortTagline,
      p.badge,
      p.techStack.slice(0, 5),
      'LATENCY < 65ms  •  100% CGROUP ISOLATION',
      true // Deep cobalt background
    );
  }, [projects]);

  const poster2Texture = useMemo(() => {
    const p = projects[1];
    return createPosterTexture(
      p.title,
      p.category,
      p.shortTagline,
      p.badge,
      p.techStack.slice(0, 5),
      '450+ VENUES  •  ZERO SCHEDULING CONFLICTS',
      false // Warm editorial paper background
    );
  }, [projects]);

  // Three.js clipping plane at the roller contact line (Z = 0)
  // Keeps anything with Z >= 0 (emerging from roller), clips anything behind roller (Z < 0)
  const rollerClipPlane = useMemo(() => {
    return new THREE.Plane(new THREE.Vector3(0, 0, 1), 0.05);
  }, []);

  // Materials
  const basePaperMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: paperTexture,
      roughness: 0.9,
      metalness: 0.02,
      side: THREE.DoubleSide
    });
  }, [paperTexture]);

  const inkedMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: inkedTexture,
      transparent: true,
      roughness: 0.6,
      metalness: 0.1,
      clippingPlanes: [rollerClipPlane],
      clipShadows: true,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
  }, [inkedTexture, rollerClipPlane]);

  const posterMaterial1 = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: poster1Texture,
      roughness: 0.7,
      metalness: 0.15,
      side: THREE.DoubleSide
    });
  }, [poster1Texture]);

  const posterMaterial2 = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: poster2Texture,
      roughness: 0.7,
      metalness: 0.1,
      side: THREE.DoubleSide
    });
  }, [poster2Texture]);

  // Frame update handling movement, feeding, and poster lifting
  useFrame((state) => {
    // 1. PAPER FEED MOTION (Z from -3.5 to +2.2 as scroll progresses)
    // Scroll 0.0 -> 0.6 feeds the paper through the roller
    const feedProgress = Math.min(1, scrollProgress / 0.65);
    const paperZ = THREE.MathUtils.lerp(-3.4, 2.2, feedProgress);

    if (paperGroupRef.current) {
      paperGroupRef.current.position.z = paperZ;
    }

    // 2. POSTER LIFT & STAND UPRIGHT (Scroll 0.55 -> 0.85)
    // When paper exits past the roller, posters rotate from flat (0 deg) to upright (approx 80 deg)
    const liftThreshold = 0.52;
    const liftComplete = 0.82;
    let liftRatio = 0;

    if (scrollProgress > liftThreshold) {
      liftRatio = Math.min(1, (scrollProgress - liftThreshold) / (liftComplete - liftThreshold));
      // Ease out cubic
      liftRatio = 1 - Math.pow(1 - liftRatio, 3);
    }

    // Target rotation: -Math.PI / 2 + 0.15 (almost upright, facing camera)
    const targetRotX = THREE.MathUtils.lerp(0, -Math.PI / 2 + 0.14, liftRatio);
    // Target elevation off sheet: lifts up into prominent view
    const targetPosY = THREE.MathUtils.lerp(0.66, 1.45, liftRatio);
    const targetPosZ = THREE.MathUtils.lerp(paperZ + 1.2, 2.4, liftRatio);

    // Subtle gentle floating hover when fully upright
    const hoverFloat = liftRatio > 0.9 ? Math.sin(state.clock.elapsedTime * 1.5) * 0.03 : 0;

    if (posterLeftPivotRef.current) {
      posterLeftPivotRef.current.rotation.x = targetRotX;
      posterLeftPivotRef.current.position.y = targetPosY + hoverFloat;
      posterLeftPivotRef.current.position.z = targetPosZ;
    }

    if (posterRightPivotRef.current) {
      posterRightPivotRef.current.rotation.x = targetRotX;
      posterRightPivotRef.current.position.y = targetPosY + hoverFloat;
      posterRightPivotRef.current.position.z = targetPosZ;
    }
  });

  return (
    <>
      {/* ========================================================
          MOVING PAPER BED & SHEET WITH COBALT INK REVEAL
      ======================================================== */}
      <group ref={paperGroupRef} position={[0, 0.64, -3.4]}>
        {/* Base Uncoated Paper Sheet (Blank warm cotton stock) */}
        <mesh
          position={[0, 0, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={basePaperMaterial}
          receiveShadow
          castShadow
        >
          <planeGeometry args={[2.8, 7.2, 32, 32]} />
        </mesh>

        {/* Cobalt Ink Print Layer (Clipped at roller contact Z=0) */}
        <mesh
          position={[0, 0.003, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={inkedMaterial}
          receiveShadow
        >
          <planeGeometry args={[2.78, 7.18, 32, 32]} />
        </mesh>

        {/* Paper Thickness Rim */}
        <mesh position={[0, -0.005, 0]} material={basePaperMaterial}>
          <boxGeometry args={[2.8, 0.01, 7.2]} />
        </mesh>
      </group>

      {/* ========================================================
          TWO 3D PROJECT POSTERS (Lift off sheet and stand upright)
      ======================================================== */}
      {/* Left Poster: CodeRank */}
      <group
        ref={posterLeftPivotRef}
        position={[-0.78, 0.66, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProject(projects[0]);
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <group position={[0, 0.95, 0]}>
          {/* Main Poster Mesh */}
          <mesh material={posterMaterial1} castShadow receiveShadow>
            <boxGeometry args={[1.32, 1.9, 0.02]} />
          </mesh>

          {/* Wooden / Brass Support Frame Hanger at Top */}
          <mesh position={[0, 0.96, 0]} castShadow>
            <boxGeometry args={[1.36, 0.04, 0.04]} />
            <meshStandardMaterial color="#C59A44" roughness={0.3} metalness={0.8} />
          </mesh>

          {/* Hanging string / bracket */}
          <mesh position={[0, 1.02, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.08]} />
            <meshStandardMaterial color="#1E2127" />
          </mesh>
        </group>
      </group>

      {/* Right Poster: Campus Event & Venue Booking */}
      <group
        ref={posterRightPivotRef}
        position={[0.78, 0.66, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProject(projects[1]);
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <group position={[0, 0.95, 0]}>
          {/* Main Poster Mesh */}
          <mesh material={posterMaterial2} castShadow receiveShadow>
            <boxGeometry args={[1.32, 1.9, 0.02]} />
          </mesh>

          {/* Wooden / Brass Support Frame Hanger at Top */}
          <mesh position={[0, 0.96, 0]} castShadow>
            <boxGeometry args={[1.36, 0.04, 0.04]} />
            <meshStandardMaterial color="#1E2127" roughness={0.6} metalness={0.4} />
          </mesh>

          {/* Hanging string / bracket */}
          <mesh position={[0, 1.02, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.08]} />
            <meshStandardMaterial color="#C59A44" />
          </mesh>
        </group>
      </group>
    </>
  );
};
