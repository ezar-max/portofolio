import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, MotionConfig, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HeroOverlay } from './components/HeroOverlay';
import { InspectHUD } from './components/InspectHUD';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';
import { ScrollProgress } from './components/ScrollProgress';
import { SectionDots } from './components/SectionDots';
import { CAR_MODELS, HERO_CAR } from './config/models';
import { NAV_ITEMS } from './data/portfolio';
import type { CarConfig, NavSectionId } from './types/models';

const Scene = lazy(() => import('./components/Scene').then((m) => ({ default: m.Scene })));

const SECTION_IDS: NavSectionId[] = NAV_ITEMS.map((item) => item.id);
const NAV_HEIGHT = 64;
const PAGE_EASING = (t: number) => 1 - Math.pow(1 - t, 3.4);

function getSectionIndexInView(): number {
  if (window.scrollY <= 4) {
    return 0;
  }
  const scrollHeight = document.documentElement.scrollHeight;
  if (window.innerHeight + window.scrollY >= scrollHeight - 4) {
    return SECTION_IDS.length - 1;
  }

  const probeY = NAV_HEIGHT + (window.innerHeight - NAV_HEIGHT) * 0.35;
  let bestIdx = 0;
  let bestDistance = Infinity;

  for (let i = 0; i < SECTION_IDS.length; i++) {
    const el = document.getElementById(SECTION_IDS[i]);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom >= probeY) {
      return i;
    }
    const dist = Math.abs(rect.top - (i === 0 ? 0 : NAV_HEIGHT));
    if (dist < bestDistance) {
      bestDistance = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function shouldScrollInsideTallSection(el: HTMLElement, dir: 1 | -1): boolean {
  const rect = el.getBoundingClientRect();
  const topBound = el.id === 'beranda' ? 0 : NAV_HEIGHT;
  const visibleHeight = window.innerHeight - topBound;

  // Allow inner scrolling only for truly multi-screen tall sections (e.g. #proyek on compact screens)
  if (rect.height <= visibleHeight + 140) {
    return false;
  }

  if (dir > 0) {
    return rect.bottom > window.innerHeight + 24;
  }
  return rect.top < topBound - 18;
}

export default function App() {
  const [activeCar, setActiveCar] = useState<CarConfig>(HERO_CAR);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isCarLoading, setIsCarLoading] = useState(false);
  const [isReturningFromInspect, setIsReturningFromInspect] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('beranda');
  const [sceneReady, setSceneReady] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const snapLockUntilRef = useRef(0);
  const navLockTargetRef = useRef<NavSectionId | null>(null);
  const navLockUntilRef = useRef(0);
  const lastWheelEventRef = useRef(0);
  const lastWheelDirRef = useRef<1 | -1>(1);
  const isInspectingRef = useRef(false);
  const prefersReduced = Boolean(useReducedMotion());

  const selectedCar = isInspecting ? activeCar : null;
  const isCanvasElevated = isInspecting || isReturningFromInspect;
  const isHeroInView = useInView(heroRef, { amount: 'some', margin: '-68px 0px 0px 0px' });
  const isCanvasActive = isCanvasElevated || isHeroInView;
  isInspectingRef.current = isInspecting;

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const studioGlowY = useTransform(
    heroScrollProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, 72]
  );
  const studioGlowOpacity = useTransform(
    heroScrollProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1, 0.28]
  );

  const handleNavigate = useCallback(
    (sectionId: NavSectionId) => {
      setActiveSection(sectionId);
      const target = document.getElementById(sectionId);
      if (!target) return;

      const offset = sectionId === 'beranda' ? 0 : -NAV_HEIGHT;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const exactTop =
        sectionId === 'beranda'
          ? 0
          : Math.min(
              maxScroll,
              Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY + offset))
            );

      if (Math.abs(exactTop - window.scrollY) < 2) {
        navLockTargetRef.current = null;
        navLockUntilRef.current = 0;
        return;
      }

      if (lenisRef.current && !prefersReduced) {
        const now = performance.now();
        snapLockUntilRef.current = now + 460;
        navLockTargetRef.current = sectionId;
        navLockUntilRef.current = now + 560;
        lenisRef.current.scrollTo(exactTop, {
          duration: 0.52,
          lock: true,
          easing: PAGE_EASING,
          onComplete: () => {
            snapLockUntilRef.current = 0;
            navLockUntilRef.current = 0;
            navLockTargetRef.current = null;
          },
        });
      } else {
        navLockTargetRef.current = null;
        navLockUntilRef.current = 0;
        window.scrollTo({ top: exactTop, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    },
    [prefersReduced]
  );

  // Initialize Lenis with integrated virtualScroll gate so page snaps never conflict with Lenis wheel physics
  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.35,
      anchors: false,
      virtualScroll: (data) => {
        if (isInspectingRef.current) return false;
        if (performance.now() < snapLockUntilRef.current) return false;

        if (data.event.type === 'wheel') {
          const we = data.event as WheelEvent;
          if (we.ctrlKey || Math.abs(we.deltaY) < 4) return false;
          if (Math.abs(we.deltaX) > Math.abs(we.deltaY)) return false;

          const dir: 1 | -1 = we.deltaY > 0 ? 1 : -1;
          const currentIdx = getSectionIndexInView();
          const currentEl = document.getElementById(SECTION_IDS[currentIdx]);

          // Inside a tall section (#proyek), allow normal smooth Lenis wheel scrolling
          if (currentEl && shouldScrollInsideTallSection(currentEl, dir)) {
            return true;
          }

          // Otherwise prevent raw Lenis scrolling; capture listener triggers crisp page-turn snap
          return false;
        }

        return true;
      },
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  // Pause Lenis & lock scroll while 360° Inspect Mode is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (isInspecting) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isInspecting]);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleSelectCar = useCallback((car: CarConfig) => {
    setActiveCar(car);
    setIsReturningFromInspect(false);
    setIsInspecting(true);
  }, []);

  const handleSwitchCar = useCallback((car: CarConfig) => {
    setActiveCar(car);
  }, []);

  const handleExitInspect = useCallback(() => {
    if (!isInspecting) return;
    setIsReturningFromInspect(true);
    setIsInspecting(false);
  }, [isInspecting]);

  const handleReturnComplete = useCallback(() => {
    setIsReturningFromInspect(false);
  }, []);

  // Page-by-page scroll transition controller (wheel, touchpad, touch swipe, keyboard)
  useEffect(() => {
    if (isInspecting) return;

    const triggerPageStep = (dir: 1 | -1) => {
      const currentIdx = getSectionIndexInView();
      const nextIdx = Math.max(0, Math.min(SECTION_IDS.length - 1, currentIdx + dir));
      if (nextIdx === currentIdx) return;

      handleNavigate(SECTION_IDS[nextIdx]);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < 4) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const dir: 1 | -1 = event.deltaY > 0 ? 1 : -1;
      const now = performance.now();
      const timeSinceLast = now - lastWheelEventRef.current;
      lastWheelEventRef.current = now;

      // Fast-path skip during active snap in same direction without layout reads
      if (now < snapLockUntilRef.current && dir === lastWheelDirRef.current) {
        event.preventDefault();
        return;
      }

      const currentIdx = getSectionIndexInView();
      const currentEl = document.getElementById(SECTION_IDS[currentIdx]);

      if (currentEl && shouldScrollInsideTallSection(currentEl, dir)) {
        return;
      }

      event.preventDefault();

      if (timeSinceLast < 85 && dir === lastWheelDirRef.current && Math.abs(event.deltaY) < 30) {
        return;
      }

      lastWheelDirRef.current = dir;
      snapLockUntilRef.current = now + 460;
      triggerPageStep(dir);
    };

    let touchStartY = 0;
    let touchActive = false;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      touchStartY = event.touches[0].clientY;
      touchActive = true;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!touchActive || event.touches.length !== 1) return;
      const dy = touchStartY - event.touches[0].clientY;
      if (Math.abs(dy) < 10) return;

      const dir: 1 | -1 = dy > 0 ? 1 : -1;
      const currentIdx = getSectionIndexInView();
      const currentEl = document.getElementById(SECTION_IDS[currentIdx]);

      if (currentEl && !shouldScrollInsideTallSection(currentEl, dir)) {
        event.preventDefault();
      }
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!touchActive || event.changedTouches.length === 0) return;
      touchActive = false;

      const dy = touchStartY - event.changedTouches[0].clientY;
      if (Math.abs(dy) < 26) return;

      const now = performance.now();
      const dir: 1 | -1 = dy > 0 ? 1 : -1;
      if (now < snapLockUntilRef.current && dir === lastWheelDirRef.current) return;

      const currentIdx = getSectionIndexInView();
      const currentEl = document.getElementById(SECTION_IDS[currentIdx]);

      if (currentEl && shouldScrollInsideTallSection(currentEl, dir)) {
        return;
      }

      lastWheelDirRef.current = dir;
      snapLockUntilRef.current = now + 440;
      triggerPageStep(dir);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      let dir: 1 | -1 | null = null;
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        dir = 1;
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        dir = -1;
      } else if (event.key === ' ' && target?.tagName !== 'BUTTON' && target?.tagName !== 'A') {
        dir = event.shiftKey ? -1 : 1;
      } else if (event.key === 'Home') {
        event.preventDefault();
        handleNavigate('beranda');
        return;
      } else if (event.key === 'End') {
        event.preventDefault();
        handleNavigate('kontak');
        return;
      }

      if (!dir) return;

      const currentIdx = getSectionIndexInView();
      const currentEl = document.getElementById(SECTION_IDS[currentIdx]);
      if (currentEl && shouldScrollInsideTallSection(currentEl, dir)) {
        return;
      }

      event.preventDefault();
      const now = performance.now();
      if (now < snapLockUntilRef.current && dir === lastWheelDirRef.current) return;

      lastWheelDirRef.current = dir;
      snapLockUntilRef.current = now + 460;
      triggerPageStep(dir);
    };

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove, { capture: true });
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isInspecting, handleNavigate]);

  // ESC shortcut exits Inspect Mode
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isInspecting) {
        handleExitInspect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isInspecting, handleExitInspect]);

  // Sync active navbar underline & page dots deterministically with scroll position
  useEffect(() => {
    if (isInspecting) return;

    let rafId = 0;
    const syncActiveSection = () => {
      rafId = 0;
      if (navLockTargetRef.current && performance.now() < navLockUntilRef.current) {
        return;
      }
      navLockTargetRef.current = null;
      const nextId = SECTION_IDS[getSectionIndexInView()];
      setActiveSection((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(syncActiveSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [isInspecting]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-zinc-100">
        {/* Single seamless unified obsidian studio background across the entire site */}
        <div
          aria-hidden="true"
          className="studio-theme-bg pointer-events-none fixed inset-0 z-0"
        />

        {/* Minimalist titanium top scroll progress indicator */}
        {!isInspecting && <ScrollProgress />}

        {/* Sticky Top Navbar */}
        <Navbar
          visible={!isInspecting}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {/* Minimalist right-edge page dots */}
        <SectionDots
          visible={!isInspecting}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {/* Minimalist loading overlay while Lamborghini .glb loads */}
        <LoadingScreen ready={sceneReady} />

        {/* HERO SECTION (#beranda) */}
        <section
          ref={heroRef}
          id="beranda"
          className="relative h-screen min-h-[540px] w-full overflow-hidden"
        >
          {/* Decorative CSS studio glow with zero heavy filter blur */}
          <motion.div
            style={{ y: studioGlowY, opacity: studioGlowOpacity }}
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div className="absolute -top-32 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(39,39,42,0.52)_0%,transparent_70%)]" />
            <div className="absolute inset-x-0 bottom-[38%] h-px bg-gradient-to-r from-transparent via-[#A1A1AA]/20 to-transparent" />
          </motion.div>

          {/* Single mounted transparent 3D Car Canvas (zero-flash enter & exit) */}
          <div
            className={
              isCanvasElevated
                ? 'fixed inset-0 z-30'
                : 'absolute inset-0 z-10'
            }
          >
            <Suspense fallback={null}>
              <Scene
                activeCar={activeCar}
                isInspecting={isInspecting}
                isCanvasActive={isCanvasActive}
                scrollProgress={heroScrollProgress}
                reducedMotion={prefersReduced}
                onSelectCar={handleSelectCar}
                onSceneReady={handleSceneReady}
                onReturnComplete={handleReturnComplete}
                onCarLoadingChange={setIsCarLoading}
              />
            </Suspense>
          </div>

          {/* Hero Typography, CTAs & Bottom Info Bar */}
          <HeroOverlay
            visible={!isInspecting}
            scrollProgress={heroScrollProgress}
            onNavigate={handleNavigate}
          />
        </section>

        {/* Scrollable Page-Framed Portfolio Sections (fade cleanly when inspecting) */}
        <motion.div
          animate={{ opacity: isInspecting ? 0 : 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <PortfolioSections />
        </motion.div>

        {/* Minimalist Inspect Mode HUD with Car Model Switcher */}
        <InspectHUD
          car={selectedCar}
          cars={CAR_MODELS}
          activeCar={activeCar}
          isCarLoading={isCarLoading}
          onSelectCar={handleSwitchCar}
          onBack={handleExitInspect}
        />
      </div>
    </MotionConfig>
  );
}
