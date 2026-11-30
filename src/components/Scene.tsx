import { Suspense, useEffect, useRef, useState } from 'react';
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { MotionValue } from 'motion/react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { HERO_CAR } from '../config/models';
import type { CarConfig } from '../types/models';
import { CarModel } from './CarModel';

// Preload the featured Lamborghini Aventador model
useGLTF.preload(HERO_CAR.url);

type CameraPhase = 'hero' | 'entering' | 'orbiting' | 'returning';

const HERO_FOV = 42;
const INSPECT_FOV = 38;
const TRANSITION_DURATION = 0.95;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface CameraFlight {
  elapsed: number;
  duration: number;
  startLookAt: THREE.Vector3;
  endLookAt: THREE.Vector3;
  startSpherical: THREE.Spherical;
  endSpherical: THREE.Spherical;
  deltaTheta: number;
  startFov: number;
  endFov: number;
}

interface CameraRigProps {
  activeCar: CarConfig;
  isInspecting: boolean;
  scrollProgress: MotionValue<number>;
  reducedMotion: boolean;
  onReturnComplete: () => void;
}

function getHeroTargets(aspect: number) {
  const isPortrait = aspect < 1.05;
  const zDist = isPortrait
    ? THREE.MathUtils.clamp(5.65 / Math.max(aspect, 0.42), 6.6, 12.2)
    : 6.05;
  const xShift = isPortrait ? 0 : -1.95;
  const pos = new THREE.Vector3(xShift, isPortrait ? 1.48 : 1.24, zDist);
  const lookAt = new THREE.Vector3(xShift, isPortrait ? 0.84 : 0.64, 0);
  return { pos, lookAt };
}

function createFlight(
  camPos: THREE.Vector3,
  camLookAt: THREE.Vector3,
  camFov: number,
  endPos: THREE.Vector3,
  endLookAt: THREE.Vector3,
  endFov: number,
  duration: number
): CameraFlight {
  const startOffset = camPos.clone().sub(camLookAt);
  const endOffset = endPos.clone().sub(endLookAt);

  const startSpherical = new THREE.Spherical().setFromVector3(startOffset);
  const endSpherical = new THREE.Spherical().setFromVector3(endOffset);
  const deltaTheta = Math.atan2(
    Math.sin(endSpherical.theta - startSpherical.theta),
    Math.cos(endSpherical.theta - startSpherical.theta)
  );

  return {
    elapsed: 0,
    duration,
    startLookAt: camLookAt.clone(),
    endLookAt: endLookAt.clone(),
    startSpherical,
    endSpherical,
    deltaTheta,
    startFov: camFov,
    endFov,
  };
}

function CameraRig({
  activeCar,
  isInspecting,
  scrollProgress,
  reducedMotion,
  onReturnComplete,
}: CameraRigProps) {
  const { camera, pointer, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [orbitActive, setOrbitActive] = useState(false);

  const aspect = size.width / Math.max(size.height, 1);
  const aspectRef = useRef(aspect);
  aspectRef.current = aspect;
  const activeCarRef = useRef(activeCar);
  activeCarRef.current = activeCar;
  const phaseRef = useRef<CameraPhase>('hero');
  const currentLookAt = useRef(getHeroTargets(aspect).lookAt.clone());
  const parallaxPos = useRef(getHeroTargets(aspect).pos.clone());
  const scrollLookAt = useRef(getHeroTargets(aspect).lookAt.clone());
  const flightRef = useRef<CameraFlight | null>(null);
  const tempSpherical = useRef(new THREE.Spherical());
  const tempOffset = useRef(new THREE.Vector3());

  useEffect(() => {
    const perspCam = camera as THREE.PerspectiveCamera;
    const duration = reducedMotion ? 0.01 : TRANSITION_DURATION;
    const currentAspect = aspectRef.current;
    const car = activeCarRef.current;

    if (isInspecting) {
      const [cx, , cz] = car.position;
      const carCenter = new THREE.Vector3(cx, 0.55, cz);
      const inspectDist =
        currentAspect < 1.0
          ? THREE.MathUtils.clamp(3.45 / Math.max(currentAspect, 0.42), 5.0, 8.2)
          : 4.95;
      const approachAngle = car.rotationY + 0.45;
      const startOffset = new THREE.Vector3(
        Math.sin(approachAngle) * inspectDist,
        1.52,
        Math.cos(approachAngle) * inspectDist
      );
      const targetPos = carCenter.clone().add(startOffset);

      flightRef.current = createFlight(
        camera.position,
        currentLookAt.current,
        perspCam.fov,
        targetPos,
        carCenter,
        INSPECT_FOV,
        duration
      );
      phaseRef.current = 'entering';
      setOrbitActive(false);
    } else if (phaseRef.current === 'entering' || phaseRef.current === 'orbiting') {
      const hero = getHeroTargets(currentAspect);
      const progress = reducedMotion ? 0 : scrollProgress.get();
      const targetHeroPos = hero.pos.clone().add(
        new THREE.Vector3(-progress * 0.18, progress * 0.24, progress * 0.65)
      );
      const targetHeroLookAt = hero.lookAt.clone().add(new THREE.Vector3(0, progress * 0.14, 0));

      // Read live lookAt from OrbitControls if orbiting
      if (phaseRef.current === 'orbiting' && controlsRef.current) {
        currentLookAt.current.copy(controlsRef.current.target);
      }

      flightRef.current = createFlight(
        camera.position,
        currentLookAt.current,
        perspCam.fov,
        targetHeroPos,
        targetHeroLookAt,
        HERO_FOV,
        duration
      );
      phaseRef.current = 'returning';
      setOrbitActive(false);
    }
  }, [isInspecting, camera, reducedMotion, scrollProgress]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const phase = phaseRef.current;
    const perspCam = camera as THREE.PerspectiveCamera;

    if ((phase === 'entering' || phase === 'returning') && flightRef.current) {
      const flight = flightRef.current;
      flight.elapsed += dt;
      const rawT = Math.min(1, flight.elapsed / Math.max(flight.duration, 0.001));
      const u = easeInOutCubic(rawT);

      // Smooth S-curve spherical arc (avoids straight-line clipping through car body)
      currentLookAt.current.lerpVectors(flight.startLookAt, flight.endLookAt, u);

      tempSpherical.current.set(
        THREE.MathUtils.lerp(flight.startSpherical.radius, flight.endSpherical.radius, u),
        THREE.MathUtils.lerp(flight.startSpherical.phi, flight.endSpherical.phi, u),
        flight.startSpherical.theta + flight.deltaTheta * u
      );
      tempOffset.current.setFromSpherical(tempSpherical.current);
      camera.position.copy(currentLookAt.current).add(tempOffset.current);
      camera.lookAt(currentLookAt.current);

      const nextFov = THREE.MathUtils.lerp(flight.startFov, flight.endFov, u);
      if (Math.abs(perspCam.fov - nextFov) > 0.005) {
        perspCam.fov = nextFov;
        perspCam.updateProjectionMatrix();
      }

      if (rawT >= 1) {
        flightRef.current = null;
        if (phase === 'entering') {
          if (controlsRef.current) {
            controlsRef.current.target.copy(currentLookAt.current);
            controlsRef.current.update();
          }
          phaseRef.current = 'orbiting';
          setOrbitActive(true);
        } else {
          phaseRef.current = 'hero';
          onReturnComplete();
        }
      }
      return;
    }

    if (phase === 'orbiting') {
      if (controlsRef.current) {
        currentLookAt.current.copy(controlsRef.current.target);
      }
      return;
    }

    // Hero View: gentle mouse parallax + smooth scroll-linked camera glide
    const hero = getHeroTargets(aspect);
    const progress = reducedMotion ? 0 : scrollProgress.get();
    const mouseFactor = reducedMotion ? 0 : 1;

    parallaxPos.current.set(
      hero.pos.x + pointer.x * 0.22 * mouseFactor - progress * 0.18,
      hero.pos.y + pointer.y * 0.09 * mouseFactor + progress * 0.24,
      hero.pos.z + progress * 0.65
    );
    scrollLookAt.current.set(
      hero.lookAt.x,
      hero.lookAt.y + progress * 0.14,
      hero.lookAt.z
    );

    camera.position.lerp(parallaxPos.current, 1 - Math.exp(-4.5 * dt));
    currentLookAt.current.lerp(scrollLookAt.current, 1 - Math.exp(-5.0 * dt));
    camera.lookAt(currentLookAt.current);
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={orbitActive}
      enableRotate={orbitActive}
      enableZoom={orbitActive}
      enablePan={false}
      enableDamping
      dampingFactor={0.065}
      rotateSpeed={0.85}
      zoomSpeed={0.9}
      minDistance={2.8}
      maxDistance={9.5}
      minPolarAngle={0.18}
      maxPolarAngle={Math.PI / 2 - 0.04}
    />
  );
}

function ReadyNotifier({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

function PedestalLoader({
  position,
  rotationY,
  reducedMotion,
  onLoadingChange,
}: {
  position: [number, number, number];
  rotationY: number;
  reducedMotion: boolean;
  onLoadingChange?: (loading: boolean) => void;
}) {
  const spinRef = useRef<THREE.Group>(null);

  useEffect(() => {
    onLoadingChange?.(true);
    return () => {
      onLoadingChange?.(false);
    };
  }, [onLoadingChange]);

  useFrame((_, delta) => {
    if (spinRef.current && !reducedMotion) {
      spinRef.current.rotation.y += Math.min(delta, 0.05) * 1.4;
    }
  });

  const ringRadius = 2.78;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <group position={[0, 0.004, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringRadius, ringRadius * 1.009, 96]} />
          <meshBasicMaterial color="#A1A1AA" transparent opacity={0.28} depthWrite={false} />
        </mesh>
        <group ref={spinRef}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
            <ringGeometry args={[ringRadius * 0.996, ringRadius * 1.016, 64, 1, 0, Math.PI * 0.48]} />
            <meshBasicMaterial color="#E4E4E7" transparent opacity={0.85} depthWrite={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
            <ringGeometry args={[ringRadius * 0.996, ringRadius * 1.016, 64, 1, Math.PI, Math.PI * 0.48]} />
            <meshBasicMaterial color="#E4E4E7" transparent opacity={0.85} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

interface SceneProps {
  activeCar: CarConfig;
  isInspecting: boolean;
  isCanvasActive?: boolean;
  scrollProgress: MotionValue<number>;
  reducedMotion: boolean;
  onSelectCar: (car: CarConfig) => void;
  onSceneReady: () => void;
  onReturnComplete: () => void;
  onCarLoadingChange?: (loading: boolean) => void;
}

export function Scene({
  activeCar,
  isInspecting,
  isCanvasActive = true,
  scrollProgress,
  reducedMotion,
  onSelectCar,
  onSceneReady,
  onReturnComplete,
  onCarLoadingChange,
}: SceneProps) {

  return (
    <Canvas
      frameloop={isCanvasActive ? 'always' : 'never'}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.36,
      }}
      camera={{
        position: [-1.95, 1.24, 6.05],
        fov: HERO_FOV,
        near: 0.1,
        far: 50,
      }}
      style={{ touchAction: isInspecting ? 'none' : 'pan-y' }}
      className="h-full w-full select-none"
    >
      {/* Obsidian Studio Environment via Lightformers (sculpts dark carbon curves cleanly) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#ffffff"
          scale={[14, 6, 1]}
          position={[0, 7, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.1}
          color="#e4e4e7"
          scale={[12, 3, 1]}
          position={[-7, 3.5, 4]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.1}
          color="#e4e4e7"
          scale={[12, 3, 1]}
          position={[7, 3.5, 4]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.9}
          color="#f4f4f5"
          scale={[14, 3.5, 1]}
          position={[0, 2.5, 9]}
          rotation={[0, Math.PI, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#d4d4d8"
          scale={[13, 3.5, 1]}
          position={[0, 2.8, -8]}
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#52525b"
          scale={[16, 16, 1]}
          position={[0, -3, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      {/* Dramatic rim-lit monochrome studio lighting */}
      <ambientLight intensity={0.95} color="#f4f4f5" />
      <hemisphereLight args={['#f4f4f5', '#27272a', 1.25]} />
      <directionalLight position={[5, 8, 7]} intensity={2.7} color="#ffffff" />
      <directionalLight position={[-6, 5, 6]} intensity={1.6} color="#e4e4e7" />
      <directionalLight position={[0, 4, -7]} intensity={2.2} color="#a1a1aa" />

      <Suspense
        fallback={
          <PedestalLoader
            position={activeCar.position}
            rotationY={activeCar.rotationY}
            reducedMotion={reducedMotion}
            onLoadingChange={onCarLoadingChange}
          />
        }
      >
        <CarModel
          key={activeCar.id}
          config={activeCar}
          isSelected={isInspecting}
          isInspecting={isInspecting}
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
          onSelect={onSelectCar}
        />

        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.75}
          scale={11}
          blur={2.0}
          far={2.8}
          resolution={512}
          frames={3}
          color="#000000"
        />

        <ReadyNotifier onReady={onSceneReady} />
      </Suspense>

      <CameraRig
        activeCar={activeCar}
        isInspecting={isInspecting}
        scrollProgress={scrollProgress}
        reducedMotion={reducedMotion}
        onReturnComplete={onReturnComplete}
      />
    </Canvas>
  );
}
