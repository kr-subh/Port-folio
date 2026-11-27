import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LetterpressModelProps {
  scrollProgress: number;
}

export const LetterpressModel: React.FC<LetterpressModelProps> = ({ scrollProgress }) => {
  const flywheelRef = useRef<THREE.Group>(null);
  const mainCylinderRef = useRef<THREE.Mesh>(null);
  const upperRoller1Ref = useRef<THREE.Mesh>(null);
  const upperRoller2Ref = useRef<THREE.Mesh>(null);
  const driveGearRef = useRef<THREE.Mesh>(null);
  const secondaryGearRef = useRef<THREE.Mesh>(null);

  // Smooth rotation update based on scrollProgress
  useFrame(() => {
    // Flywheel rotation (spins continuously proportional to scroll)
    const angle = scrollProgress * Math.PI * 10;
    if (flywheelRef.current) {
      flywheelRef.current.rotation.z = -angle;
    }
    // Main impression cylinder rotation
    if (mainCylinderRef.current) {
      mainCylinderRef.current.rotation.x = angle * 0.7;
    }
    // Inking rollers rotate in opposite sync
    if (upperRoller1Ref.current) {
      upperRoller1Ref.current.rotation.x = -angle * 1.4;
    }
    if (upperRoller2Ref.current) {
      upperRoller2Ref.current.rotation.x = -angle * 1.4;
    }
    // Gears rotate in gear-mesh ratios
    if (driveGearRef.current) {
      driveGearRef.current.rotation.z = -angle * 0.5;
    }
    if (secondaryGearRef.current) {
      secondaryGearRef.current.rotation.z = angle;
    }
  });

  const ironMaterial = new THREE.MeshStandardMaterial({
    color: '#1E2127',
    roughness: 0.7,
    metalness: 0.6,
  });

  const brassMaterial = new THREE.MeshStandardMaterial({
    color: '#C59A44',
    roughness: 0.35,
    metalness: 0.8,
  });

  const inkingRollerMaterial = new THREE.MeshStandardMaterial({
    color: '#0B3C9B', // Cobalt ink residue on roller
    roughness: 0.25,
    metalness: 0.4,
  });

  const chromeSteelMaterial = new THREE.MeshStandardMaterial({
    color: '#6E7380',
    roughness: 0.2,
    metalness: 0.9,
  });

  return (
    <group position={[0, 0, 0]}>
      {/* ========================================================
          CAST IRON SIDE FRAMES (Left & Right Archways)
      ======================================================== */}
      {/* Left Frame */}
      <group position={[-2.4, 0, 0]}>
        {/* Base Foot */}
        <mesh position={[0, 0.15, 0]} material={ironMaterial} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.3, 5.0]} />
        </mesh>
        {/* Front Upright Column */}
        <mesh position={[0, 1.4, 1.2]} material={ironMaterial} castShadow>
          <boxGeometry args={[0.4, 2.4, 0.4]} />
        </mesh>
        {/* Rear Upright Column */}
        <mesh position={[0, 1.4, -1.2]} material={ironMaterial} castShadow>
          <boxGeometry args={[0.4, 2.4, 0.4]} />
        </mesh>
        {/* Upper Arch Bridge */}
        <mesh position={[0, 2.4, 0]} material={ironMaterial} castShadow>
          <boxGeometry args={[0.4, 0.4, 2.8]} />
        </mesh>
        {/* Vintage Frame Arch Filigree Infill */}
        <mesh position={[0, 1.8, 0]} rotation={[0, 0, Math.PI / 2]} material={ironMaterial} castShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.15, 16, 1, false, 0, Math.PI]} />
        </mesh>
        {/* Brass Bearing Blocks for Main Cylinder */}
        <mesh position={[0, 1.2, 0]} material={brassMaterial} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
        </mesh>
      </group>

      {/* Right Frame */}
      <group position={[2.4, 0, 0]}>
        {/* Base Foot */}
        <mesh position={[0, 0.15, 0]} material={ironMaterial} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.3, 5.0]} />
        </mesh>
        {/* Front Upright Column */}
        <mesh position={[0, 1.4, 1.2]} material={ironMaterial} castShadow>
          <boxGeometry args={[0.4, 2.4, 0.4]} />
        </mesh>
        {/* Rear Upright Column */}
        <mesh position={[0, 1.4, -1.2]} material={ironMaterial} castShadow>
          <boxGeometry args={[0.4, 2.4, 0.4]} />
        </mesh>
        {/* Upper Arch Bridge */}
        <mesh position={[0, 2.4, 0]} material={ironMaterial} castShadow>
          <boxGeometry args={[0.4, 0.4, 2.8]} />
        </mesh>
        {/* Brass Bearing Blocks */}
        <mesh position={[0, 1.2, 0]} material={brassMaterial} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
        </mesh>
      </group>

      {/* Cross Tie-Rods connecting Left and Right frames */}
      <mesh position={[0, 2.5, 1.0]} rotation={[0, 0, Math.PI / 2]} material={chromeSteelMaterial} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 4.8, 16]} />
      </mesh>
      <mesh position={[0, 2.5, -1.0]} rotation={[0, 0, Math.PI / 2]} material={chromeSteelMaterial} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 4.8, 16]} />
      </mesh>
      <mesh position={[0, 0.2, 1.8]} rotation={[0, 0, Math.PI / 2]} material={ironMaterial} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 4.8, 16]} />
      </mesh>
      <mesh position={[0, 0.2, -1.8]} rotation={[0, 0, Math.PI / 2]} material={ironMaterial} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 4.8, 16]} />
      </mesh>

      {/* ========================================================
          HORIZONTAL FEED BED & PLATEN TRACK
      ======================================================== */}
      {/* Platen Bed (Iron rails extending horizontally) */}
      <mesh position={[0, 0.55, 0]} material={ironMaterial} receiveShadow castShadow>
        <boxGeometry args={[3.8, 0.12, 8.2]} />
      </mesh>
      {/* Polished Steel Bed Inlay where paper rides */}
      <mesh position={[0, 0.62, 0]} material={chromeSteelMaterial} receiveShadow>
        <boxGeometry args={[3.2, 0.02, 7.8]} />
      </mesh>
      {/* Side Guides along the paper track */}
      <mesh position={[-1.65, 0.68, 0]} material={brassMaterial} castShadow>
        <boxGeometry args={[0.08, 0.1, 7.8]} />
      </mesh>
      <mesh position={[1.65, 0.68, 0]} material={brassMaterial} castShadow>
        <boxGeometry args={[0.08, 0.1, 7.8]} />
      </mesh>

      {/* ========================================================
          MAIN IMPRESSION CYLINDER (DRUM) & INKING ROLLERS
      ======================================================== */}
      {/* Main Impression Drum */}
      <group position={[0, 1.25, 0]}>
        <mesh ref={mainCylinderRef} rotation={[0, 0, Math.PI / 2]} material={chromeSteelMaterial} castShadow>
          <cylinderGeometry args={[0.62, 0.62, 4.2, 32]} />
        </mesh>
        {/* Brass End Caps & Central Axle */}
        <mesh rotation={[0, 0, Math.PI / 2]} material={brassMaterial}>
          <cylinderGeometry args={[0.15, 0.15, 5.2, 16]} />
        </mesh>
      </group>

      {/* Upper Inking Rollers (Coated in Cobalt Blue Ink) */}
      <group position={[0, 2.05, -0.35]}>
        <mesh ref={upperRoller1Ref} rotation={[0, 0, Math.PI / 2]} material={inkingRollerMaterial} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 3.8, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={brassMaterial}>
          <cylinderGeometry args={[0.06, 0.06, 4.4, 16]} />
        </mesh>
      </group>

      <group position={[0, 2.05, 0.35]}>
        <mesh ref={upperRoller2Ref} rotation={[0, 0, Math.PI / 2]} material={inkingRollerMaterial} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 3.8, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={brassMaterial}>
          <cylinderGeometry args={[0.06, 0.06, 4.4, 16]} />
        </mesh>
      </group>

      {/* Ink Duct / Fountain Trough above the rollers */}
      <mesh position={[0, 2.38, 0]} material={ironMaterial} castShadow>
        <boxGeometry args={[3.6, 0.22, 0.8]} />
      </mesh>
      {/* Wet Cobalt Ink in fountain */}
      <mesh position={[0, 2.45, 0]} material={inkingRollerMaterial}>
        <boxGeometry args={[3.4, 0.06, 0.6]} />
      </mesh>

      {/* ========================================================
          DRIVE GEARS & TIMING WHEELS
      ======================================================== */}
      {/* Large Drive Gear on Right Side */}
      <group position={[2.45, 1.25, 0]}>
        <mesh ref={driveGearRef} rotation={[0, 0, Math.PI / 2]} material={brassMaterial} castShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.12, 28]} />
        </mesh>
        {/* Secondary Upper Pinion Gear */}
        <mesh ref={secondaryGearRef} position={[0, 0.8, 0]} rotation={[0, 0, Math.PI / 2]} material={ironMaterial} castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.1, 16]} />
        </mesh>
      </group>

      {/* ========================================================
          VINTAGE CAST IRON FLYWHEEL WITH SPOKES & CRANK HANDLE
      ======================================================== */}
      {/* Flywheel on Left Side */}
      <group position={[-2.75, 1.25, 0]}>
        <group ref={flywheelRef}>
          {/* Outer Heavy Cast Iron Rim */}
          <mesh material={ironMaterial} castShadow>
            <torusGeometry args={[1.35, 0.1, 16, 48]} />
          </mesh>
          {/* Inner Brass Rim Inlay */}
          <mesh material={brassMaterial}>
            <torusGeometry args={[1.22, 0.03, 12, 48]} />
          </mesh>
          {/* Central Heavy Hub */}
          <mesh rotation={[0, Math.PI / 2, 0]} material={brassMaterial} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 0.35, 24]} />
          </mesh>
          {/* 6 Curved Iron Spokes */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <mesh
              key={deg}
              rotation={[0, 0, (deg * Math.PI) / 180]}
              position={[
                Math.sin((deg * Math.PI) / 180) * 0.65,
                Math.cos((deg * Math.PI) / 180) * 0.65,
                0
              ]}
              material={ironMaterial}
              castShadow
            >
              <cylinderGeometry args={[0.04, 0.05, 1.1, 12]} />
            </mesh>
          ))}
          {/* Crank Handle (Eccentric Arm on Flywheel) */}
          <group position={[0.9, 0, 0.15]}>
            <mesh rotation={[0, Math.PI / 2, 0]} material={brassMaterial} castShadow>
              <cylinderGeometry args={[0.06, 0.06, 0.35, 16]} />
            </mesh>
            {/* Wooden/Iron Grip Handle */}
            <mesh position={[-0.2, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={ironMaterial} castShadow>
              <cylinderGeometry args={[0.08, 0.06, 0.45, 16]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
