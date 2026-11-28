import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeExplosionFactor, computeInspectionTilt, smoothRange } from '../three/coreConfig';

interface PrecisionCoreProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
}

const CHIPLET_SIGNS: ReadonlyArray<[number, number]> = [
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
];

export function PrecisionCore({
  scrollProgressRef,
  isMobile,
  reducedMotion,
}: PrecisionCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ihsRef = useRef<THREE.Group>(null);
  const finArrayRef = useRef<THREE.Group>(null);
  const opticalRingRef = useRef<THREE.Group>(null);
  const siliconDieRef = useRef<THREE.Group>(null);
  const interposerRef = useRef<THREE.Group>(null);
  const baseplateRef = useRef<THREE.Group>(null);
  const chipletRefs = useRef<Array<THREE.Group | null>>([]);
  const fastenerRefs = useRef<Array<THREE.Mesh | null>>([]);

  const smoothedProgress = useRef(0);

  // Shared materials with explicit disposal on unmount
  const materials = useMemo(() => {
    const titanium = new THREE.MeshStandardMaterial({
      color: '#1b1b1f',
      metalness: 0.84,
      roughness: 0.28,
    });
    const graphite = new THREE.MeshStandardMaterial({
      color: '#121215',
      metalness: 0.55,
      roughness: 0.45,
    });
    const obsidianSilicon = new THREE.MeshStandardMaterial({
      color: '#09090b',
      metalness: 0.9,
      roughness: 0.18,
    });
    const glassRing = new THREE.MeshPhysicalMaterial({
      color: '#23221f',
      metalness: 0.1,
      roughness: 0.14,
      transmission: 0.5,
      transparent: true,
      opacity: 0.82,
      ior: 1.48,
      thickness: 0.4,
    });
    const violetAccent = new THREE.MeshStandardMaterial({
      color: '#d4b483',
      emissive: '#8c6d3f',
      emissiveIntensity: 0.65,
      metalness: 0.75,
      roughness: 0.25,
    });
    const cyanNode = new THREE.MeshStandardMaterial({
      color: '#f3f1ec',
      emissive: '#a89f91',
      emissiveIntensity: 0.75,
      metalness: 0.5,
      roughness: 0.22,
    });
    const blueBus = new THREE.MeshStandardMaterial({
      color: '#b39567',
      emissive: '#6e5836',
      emissiveIntensity: 0.55,
      metalness: 0.78,
      roughness: 0.28,
    });
    const brushedSteel = new THREE.MeshStandardMaterial({
      color: '#9e9b93',
      metalness: 0.88,
      roughness: 0.24,
    });

    return {
      titanium,
      graphite,
      obsidianSilicon,
      glassRing,
      violetAccent,
      cyanNode,
      blueBus,
      brushedSteel,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  const finOffsets = useMemo(
    () => (isMobile ? [-0.55, 0, 0.55] : [-0.75, -0.375, 0, 0.375, 0.75]),
    [isMobile],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetProgress = scrollProgressRef.current;

    // Fast, deterministic convergence so rapid scrolling reconstructs cleanly
    smoothedProgress.current = reducedMotion
      ? targetProgress
      : THREE.MathUtils.damp(smoothedProgress.current, targetProgress, 10, dt);

    const p = smoothedProgress.current;
    const explode = computeExplosionFactor(p);
    const tilt = computeInspectionTilt(p);
    const scale = isMobile ? 0.66 : 1.0;
    const spread = isMobile ? 0.62 : 1.0;

    const elapsed = reducedMotion ? 0 : state.clock.elapsedTime;
    const idleFloat = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.05;
    const idleRot = reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.06;

    if (rootRef.current) {
      // Position on right side in Hero on desktop, gently centering as user scrolls
      const centerShift = smoothRange(p, 0.04, 0.25);
      const desktopX = THREE.MathUtils.lerp(1.65, 0.15, centerShift);
      rootRef.current.position.x = isMobile ? 0 : desktopX;
      rootRef.current.position.y = (isMobile ? 0.45 : -0.05) + idleFloat;
      rootRef.current.scale.setScalar(scale);

      rootRef.current.rotation.x = 0.42 + tilt * 0.35;
      rootRef.current.rotation.y = -0.58 + p * Math.PI * 0.75 + idleRot;
      rootRef.current.rotation.z = tilt * -0.14;
    }

    // 1. Top Heat Spreader (IHS)
    if (ihsRef.current) {
      ihsRef.current.position.y = 0.42 + explode * 1.35 * spread;
      ihsRef.current.rotation.y = explode * 0.12;
    }

    // 2. Corner Fasteners lift slightly ahead of IHS
    fastenerRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const [sx, sz] = CHIPLET_SIGNS[idx];
      mesh.position.x = sx * (0.88 + explode * 0.28 * spread);
      mesh.position.z = sz * (0.88 + explode * 0.28 * spread);
      mesh.position.y = 0.52 + explode * 1.72 * spread;
    });

    // 3. Upper Cooling Fin Array
    if (finArrayRef.current) {
      finArrayRef.current.position.y = 0.24 + explode * 0.78 * spread;
    }

    // 4. Optical Glass Interconnect Ring
    if (opticalRingRef.current) {
      opticalRingRef.current.position.y = 0.06 + explode * 0.24 * spread;
      opticalRingRef.current.rotation.z = explode * 0.35;
    }

    // 5. Primary Silicon Die (remains near center as visual anchor)
    if (siliconDieRef.current) {
      siliconDieRef.current.position.y = -0.04 - explode * 0.12 * spread;
    }

    // 6. Four Independent Corner Compute Chiplets (radial X/Z + staggered Y)
    chipletRefs.current.forEach((group, idx) => {
      if (!group) return;
      const [sx, sz] = CHIPLET_SIGNS[idx];
      const radial = explode * 0.85 * spread;
      const verticalOffset = (idx % 2 === 0 ? 0.28 : -0.22) * explode * spread;
      group.position.x = sx * (0.58 + radial);
      group.position.z = sz * (0.58 + radial);
      group.position.y = -0.04 + verticalOffset;
      group.rotation.y = explode * (idx % 2 === 0 ? 0.22 : -0.22);
    });

    // 7. Bus Interposer
    if (interposerRef.current) {
      interposerRef.current.position.y = -0.24 - explode * 0.68 * spread;
    }

    // 8. Structural Baseplate
    if (baseplateRef.current) {
      baseplateRef.current.position.y = -0.44 - explode * 1.18 * spread;
    }
  });

  return (
    <group ref={rootRef} dispose={null}>
      {/* Layer 1: Top Vapor-Chamber Heat Spreader */}
      <group ref={ihsRef}>
        <mesh material={materials.titanium}>
          <boxGeometry args={[2.1, 0.12, 2.1]} />
        </mesh>
        {/* Recessed diagnostic channel */}
        <mesh position={[0, 0.065, 0]} material={materials.obsidianSilicon}>
          <boxGeometry args={[1.35, 0.02, 1.35]} />
        </mesh>
        <mesh position={[0, 0.078, 0]} material={materials.violetAccent}>
          <boxGeometry args={[0.42, 0.012, 0.06]} />
        </mesh>
      </group>

      {/* Precision Corner Fasteners */}
      {!isMobile &&
        CHIPLET_SIGNS.map(([sx, sz], idx) => (
          <mesh
            key={`fastener-${idx}`}
            ref={(el) => {
              fastenerRefs.current[idx] = el;
            }}
            position={[sx * 0.88, 0.52, sz * 0.88]}
            material={materials.brushedSteel}
          >
            <cylinderGeometry args={[0.055, 0.055, 0.14, 16]} />
          </mesh>
        ))}

      {/* Layer 2: Upper Thermal Fin Array */}
      <group ref={finArrayRef}>
        {finOffsets.map((offset, i) => (
          <mesh key={`fin-${i}`} position={[offset, 0, 0]} material={materials.graphite}>
            <boxGeometry args={[0.12, 0.16, 1.85]} />
          </mesh>
        ))}
        <mesh position={[0, 0.09, 0]} material={materials.blueBus}>
          <boxGeometry args={[1.8, 0.018, 0.04]} />
        </mesh>
      </group>

      {/* Layer 3: Optical Glass Interconnect Ring */}
      <group ref={opticalRingRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.glassRing}>
          <torusGeometry args={[0.92, 0.065, 16, 48]} />
        </mesh>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
          <mesh
            key={`node-${i}`}
            position={[Math.cos(angle) * 0.92, 0, Math.sin(angle) * 0.92]}
            material={materials.cyanNode}
          >
            <sphereGeometry args={[0.045, 14, 14]} />
          </mesh>
        ))}
      </group>

      {/* Layer 4: Primary Silicon Die & Logic Core */}
      <group ref={siliconDieRef}>
        <mesh material={materials.obsidianSilicon}>
          <boxGeometry args={[1.15, 0.09, 1.15]} />
        </mesh>
        {/* Central glowing logic core */}
        <mesh position={[0, 0.055, 0]} material={materials.violetAccent}>
          <boxGeometry args={[0.42, 0.03, 0.42]} />
        </mesh>
        <mesh position={[0, 0.075, 0]} material={materials.cyanNode}>
          <boxGeometry args={[0.16, 0.02, 0.16]} />
        </mesh>
      </group>

      {/* Layer 5: Four Corner Compute Chiplets */}
      {CHIPLET_SIGNS.map(([sx, sz], idx) => (
        <group
          key={`chiplet-${idx}`}
          ref={(el) => {
            chipletRefs.current[idx] = el;
          }}
          position={[sx * 0.58, -0.04, sz * 0.58]}
        >
          <mesh material={materials.graphite}>
            <boxGeometry args={[0.42, 0.09, 0.42]} />
          </mesh>
          <mesh position={[0, 0.055, 0]} material={materials.blueBus}>
            <boxGeometry args={[0.18, 0.02, 0.18]} />
          </mesh>
        </group>
      ))}

      {/* Layer 6: Bus Interposer Substrate */}
      <group ref={interposerRef}>
        <mesh material={materials.titanium}>
          <boxGeometry args={[2.0, 0.08, 2.0]} />
        </mesh>
        {/* Copper/Blue bus traces */}
        <mesh position={[0, 0.045, 0]} material={materials.blueBus}>
          <boxGeometry args={[1.65, 0.015, 0.08]} />
        </mesh>
        <mesh position={[0, 0.045, 0]} material={materials.violetAccent}>
          <boxGeometry args={[0.08, 0.015, 1.65]} />
        </mesh>
      </group>

      {/* Layer 7: Lower Structural Chassis Baseplate */}
      <group ref={baseplateRef}>
        <mesh material={materials.graphite}>
          <boxGeometry args={[2.25, 0.14, 2.25]} />
        </mesh>
        <mesh position={[0, 0.075, 0]} material={materials.brushedSteel}>
          <boxGeometry args={[1.9, 0.015, 1.9]} />
        </mesh>
      </group>
    </group>
  );
}
