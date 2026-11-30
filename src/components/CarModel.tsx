import { useEffect, useMemo, useRef, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import type { MotionValue } from 'motion/react';
import * as THREE from 'three';
import type { CarConfig } from '../types/models';

interface CarModelProps {
  config: CarConfig;
  isSelected: boolean;
  isInspecting: boolean;
  scrollProgress: MotionValue<number>;
  reducedMotion: boolean;
  onSelect: (car: CarConfig) => void;
}

interface NormalizedCarData {
  object: THREE.Group;
  width: number;
  height: number;
  length: number;
  clonedMaterials: THREE.Material[];
}

function createPedestalTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, half * 0.14, half, half, half);
  grad.addColorStop(0, 'rgba(161, 161, 170, 0.28)');
  grad.addColorStop(0.5, 'rgba(39, 39, 42, 0.45)');
  grad.addColorStop(0.84, 'rgba(161, 161, 170, 0.12)');
  grad.addColorStop(1, 'rgba(9, 9, 11, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function CarModel({
  config,
  isSelected,
  isInspecting,
  scrollProgress,
  reducedMotion,
  onSelect,
}: CarModelProps) {
  const { scene } = useGLTF(config.url);
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const arcGroupRef = useRef<THREE.Group>(null);
  const arcMat1Ref = useRef<THREE.MeshBasicMaterial>(null);
  const arcMat2Ref = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const pedestalTexture = useMemo(() => createPedestalTexture(), []);

  useEffect(() => {
    return () => {
      pedestalTexture?.dispose();
    };
  }, [pedestalTexture]);

  const normalized = useMemo<NormalizedCarData>(() => {
    const root = new THREE.Group();
    const clone = scene.clone(true);

    clone.position.set(0, 0, 0);
    clone.rotation.set(0, config.modelForwardOffsetY, 0);
    clone.scale.set(1, 1, 1);
    clone.updateMatrixWorld(true);

    const rawBox = new THREE.Box3().setFromObject(clone);
    const rawSize = rawBox.getSize(new THREE.Vector3());
    const rawCenter = rawBox.getCenter(new THREE.Vector3());

    const rawLength = Math.max(rawSize.z, rawSize.x, 0.0001);
    const scaleFactor = config.targetLength / rawLength;

    clone.scale.setScalar(scaleFactor);
    clone.position.set(
      -rawCenter.x * scaleFactor,
      -rawBox.min.y * scaleFactor,
      -rawCenter.z * scaleFactor
    );

    const materialCache = new Map<THREE.Material, THREE.Material>();
    const clonedMaterials: THREE.Material[] = [];

    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.castShadow = false;
      child.receiveShadow = false;
      child.raycast = () => null;

      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const enhanced = mats.map((mat) => {
        if (!(mat instanceof THREE.MeshStandardMaterial)) return mat;
        const cached = materialCache.get(mat);
        if (cached) return cached;

        const m = mat.clone();
        materialCache.set(mat, m);
        clonedMaterials.push(m);
        m.envMapIntensity = Math.max(m.envMapIntensity ?? 1, 2.35);

        const matKey = m.name.toLowerCase();
        if (matKey.includes('body') || matKey.includes('carbon') || matKey.includes('paint')) {
          m.roughness = Math.min(m.roughness, 0.3);
        }
        if (
          (matKey.includes('front_light') ||
            matKey.includes('lights.001') ||
            matKey.includes('light1') ||
            matKey.includes('lighta')) &&
          !matKey.includes('glass')
        ) {
          m.emissive.set('#ffffff');
          m.emissiveIntensity = Math.max(m.emissiveIntensity ?? 0, 2.2);
        } else if (
          matKey.includes('r_lights') ||
          matKey.includes('red_lights') ||
          matKey.includes('glassred') ||
          matKey.includes('red_glass')
        ) {
          m.emissive.set('#ef4444');
          m.emissiveIntensity = Math.max(m.emissiveIntensity ?? 0, 1.8);
        }
        return m;
      });

      child.material = Array.isArray(child.material) ? enhanced : enhanced[0];
    });

    root.add(clone);
    root.updateMatrixWorld(true);
    const finalBox = new THREE.Box3().setFromObject(root);
    const finalSize = finalBox.getSize(new THREE.Vector3());

    return {
      object: root,
      width: Math.max(finalSize.x, 1.6),
      height: Math.max(finalSize.y, 1.0),
      length: Math.max(finalSize.z, 3.5),
      clonedMaterials,
    };
  }, [scene, config.modelForwardOffsetY, config.targetLength]);

  useEffect(() => {
    return () => {
      for (const mat of normalized.clonedMaterials) {
        mat.dispose();
      }
    };
  }, [normalized]);

  useEffect(() => {
    if (hovered && !isInspecting) {
      document.body.style.cursor = 'pointer';
    } else if (!isInspecting) {
      document.body.style.cursor = 'auto';
    }
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, isInspecting]);

  useEffect(() => {
    if (isInspecting) {
      setHovered(false);
    }
  }, [isInspecting]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      const targetScale = hovered && !isInspecting ? 1.016 : 1.0;
      const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 9 * dt);
      groupRef.current.scale.setScalar(nextScale);

      let targetRotY = config.rotationY;
      if (!isInspecting && !reducedMotion) {
        const scrollTurn = scrollProgress.get() * 0.24;
        const subtleSway = Math.sin(state.clock.elapsedTime * 0.45) * 0.025;
        targetRotY = config.rotationY + scrollTurn + subtleSway;
      }
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        6.5 * dt
      );
    }

    const activeHover = hovered && !isInspecting;

    if (outerRingRef.current) {
      const mat = outerRingRef.current.material as THREE.MeshBasicMaterial;
      const target = isSelected ? 0.34 : activeHover ? 0.45 : 0.22;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, target, 10 * dt);
    }

    if (innerRingRef.current) {
      const mat = innerRingRef.current.material as THREE.MeshBasicMaterial;
      const target = isSelected ? 0.25 : activeHover ? 0.34 : 0.14;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, target, 10 * dt);
    }

    const arcTargetOpacity = isSelected ? 0.85 : activeHover ? 0.92 : 0.62;
    if (arcMat1Ref.current) {
      arcMat1Ref.current.opacity = THREE.MathUtils.lerp(arcMat1Ref.current.opacity, arcTargetOpacity, 10 * dt);
    }
    if (arcMat2Ref.current) {
      arcMat2Ref.current.opacity = THREE.MathUtils.lerp(arcMat2Ref.current.opacity, arcTargetOpacity, 10 * dt);
    }

    if (arcGroupRef.current && !reducedMotion) {
      const speed = activeHover ? 0.52 : 0.22;
      arcGroupRef.current.rotation.y += speed * dt;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (isInspecting) return;
    e.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (isInspecting) return;
    e.stopPropagation();
    setHovered(false);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (isInspecting) return;
    e.stopPropagation();
    setHovered(false);
    onSelect(config);
  };

  const ringRadius = normalized.length * 0.51;

  return (
    <group
      ref={groupRef}
      position={config.position}
      rotation={[0, config.rotationY, 0]}
      name={`car-${config.id}`}
    >
      <primitive object={normalized.object} />

      {/* Fast O(1) invisible hitbox so tap/click & hover stay instant on mobile */}
      {!isInspecting && (
        <mesh
          position={[0, normalized.height * 0.5, 0]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <boxGeometry args={[normalized.width + 0.35, normalized.height + 0.35, normalized.length + 0.35]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}

      {/* Precision Multi-Layer Showroom Turntable Base */}
      <group position={[0, 0.004, 0]}>
        {/* Soft radial studio pedestal aura */}
        {pedestalTexture && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
            <circleGeometry args={[ringRadius * 1.08, 64]} />
            <meshBasicMaterial
              map={pedestalTexture}
              transparent
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Inner precision hairline ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringRadius * 0.89, ringRadius * 0.897, 96]} />
          <meshBasicMaterial color="#A1A1AA" transparent opacity={0.18} depthWrite={false} />
        </mesh>

        {/* Outer crisp perimeter ring */}
        <mesh ref={outerRingRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringRadius, ringRadius * 1.009, 96]} />
          <meshBasicMaterial color="#A1A1AA" transparent opacity={0.28} depthWrite={false} />
        </mesh>

        {/* Opposing rotating titanium accent arcs + cardinal ticks */}
        <group ref={arcGroupRef}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
            <ringGeometry args={[ringRadius * 0.996, ringRadius * 1.016, 64, 1, 0, Math.PI * 0.38]} />
            <meshBasicMaterial ref={arcMat1Ref} color="#E4E4E7" transparent opacity={0.72} depthWrite={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
            <ringGeometry args={[ringRadius * 0.996, ringRadius * 1.016, 64, 1, Math.PI, Math.PI * 0.38]} />
            <meshBasicMaterial ref={arcMat2Ref} color="#E4E4E7" transparent opacity={0.72} depthWrite={false} />
          </mesh>

          {/* Subtle cardinal tick markers */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle) => (
            <mesh
              key={angle}
              position={[Math.cos(angle) * (ringRadius * 0.945), 0.001, Math.sin(angle) * (ringRadius * 0.945)]}
              rotation={[-Math.PI / 2, 0, -angle]}
            >
              <planeGeometry args={[0.14, 0.022]} />
              <meshBasicMaterial color="#A1A1AA" transparent opacity={0.55} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
