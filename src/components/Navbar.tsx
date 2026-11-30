import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import type { NavSectionId } from '../types/models';
import { PREMIUM_EASE } from './MotionPrimitives';

interface NavbarProps {
  visible: boolean;
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 36 28"
        className="h-6 w-8 drop-shadow-sm"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 25L12.5 3H21L17.5 11.5H12.5L10.5 16.5H16.5L14.2 22H8.2L7 25H4Z"
          fill="#A1A1AA"
        />
        <path
          d="M17.5 25L26 3H33L29.2 12.8L25.5 25H21.2L24.5 15.5L21 25H17.5Z"
          fill="#F4F4F5"
        />
      </svg>
      <span className="font-motorsport text-[19px] tracking-wide text-zinc-100">
        FREDI<span className="text-[#A1A1AA]">.DEV</span>
      </span>
    </div>
  );
}

interface IndicatorState {
  left: number;
  width: number;
  ready: boolean;
}

function NavbarContent({
  activeSection,
  onNavigate,
}: Omit<NavbarProps, 'visible'>) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);
  const [indicator, setIndicator] = useState<IndicatorState>({
    left: 0,
    width: 0,
    ready: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<Partial<Record<NavSectionId, HTMLButtonElement | null>>>({});
  const prefersReduced = Boolean(useReducedMotion());
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  const measureIndicator = useCallback(() => {
    const btn = buttonRefs.current[activeSection];
    if (!btn) return;
    const nextLeft = btn.offsetLeft;
    const nextWidth = btn.offsetWidth;
    if (nextWidth <= 0) return;

    setIndicator((prev) => {
      if (prev.ready && prev.left === nextLeft && prev.width === nextWidth) {
        return prev;
      }
      return { left: nextLeft, width: nextWidth, ready: true };
    });
  }, [activeSection]);

  // Measure immediately on activeSection changes; enable spring animation only after first snap
  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    if (!indicator.ready || canAnimate) return;
    const raf = requestAnimationFrame(() => setCanAnimate(true));
    return () => cancelAnimationFrame(raf);
  }, [indicator.ready, canAnimate]);

  useEffect(() => {
    const navEl = navRef.current;
    const observer =
      typeof ResizeObserver !== 'undefined' && navEl
        ? new ResizeObserver(() => measureIndicator())
        : null;
    if (observer && navEl) {
      observer.observe(navEl);
    }

    window.addEventListener('resize', measureIndicator, { passive: true });
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) measureIndicator();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', measureIndicator);
    };
  }, [measureIndicator]);

  return (
    <motion.header
      key="site-navbar"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.32, ease: PREMIUM_EASE }}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-[#27272A] bg-[#09090B]/92 shadow-lg shadow-black/40'
          : 'border-[#27272A]/70 bg-[#09090B]/75'
      }`}
    >
      <div className="mx-auto flex h-[64px] w-full max-w-6xl items-center justify-between px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="cursor-pointer transition-opacity hover:opacity-85"
        >
          <BrandLogo />
        </button>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-4 xl:flex"
          aria-label="Navigasi Utama"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  buttonRefs.current[item.id] = el;
                }}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative cursor-pointer py-1.5 text-[12.5px] font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-zinc-100'
                    : 'text-[#A1A1AA] hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {indicator.ready && (
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                x: indicator.left,
                width: indicator.width,
              }}
              transition={
                prefersReduced || !canAnimate
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 420, damping: 36, mass: 0.75 }
              }
              className="pointer-events-none absolute -bottom-0.5 left-0 h-[2.5px] rounded-full bg-[#A1A1AA]"
            />
          )}
        </nav>

        <div className="flex items-center gap-2.5 xl:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#A1A1AA]/22 bg-[#27272A]/35 text-zinc-100 shadow-[0_4px_16px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl backdrop-saturate-150 transition-colors hover:border-[#A1A1AA]/45 hover:bg-[#27272A]/55"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: PREMIUM_EASE }}
            className="border-t border-[#A1A1AA]/15 bg-[#09090B]/85 px-4 py-3 shadow-xl backdrop-blur-md xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-semibold transition-all backdrop-blur-md ${
                      isActive
                        ? 'border border-[#A1A1AA]/35 bg-[#27272A]/50 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                        : 'border border-transparent text-[#A1A1AA] hover:border-[#A1A1AA]/20 hover:bg-[#27272A]/35 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Navbar({ visible, activeSection, onNavigate }: NavbarProps) {
  return (
    <AnimatePresence>
      {visible && (
        <NavbarContent
          activeSection={activeSection}
          onNavigate={onNavigate}
        />
      )}
    </AnimatePresence>
  );
}
