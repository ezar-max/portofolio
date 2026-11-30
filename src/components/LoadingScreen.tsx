import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PREMIUM_EASE } from './MotionPrimitives';

interface LoadingScreenProps {
  ready: boolean;
}

export function LoadingScreen({ ready }: LoadingScreenProps) {
  const { active } = useProgress();
  const prefersReduced = useReducedMotion();
  const [initialDone, setInitialDone] = useState(false);

  useEffect(() => {
    if (ready && !active && !initialDone) {
      setInitialDone(true);
    }
  }, [ready, active, initialDone]);

  // Only cover fullscreen on initial boot; switching cars later swaps cleanly on stage
  const visible = !initialDone;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-loader"
          role="status"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.6, ease: PREMIUM_EASE }}
          className="studio-theme-bg fixed inset-0 z-[70] flex flex-col items-center justify-center px-6 select-none"
        >
          {/* Ambient studio halo */}
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#27272A]/65 blur-[76px]" />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: PREMIUM_EASE }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Precision multi-ring rotating loader */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              {/* Outer subtle studio dial bezel */}
              <div className="pointer-events-none absolute inset-0 rounded-full border border-[#27272A] shadow-[0_0_40px_rgba(161,161,170,0.08)]" />

              {/* Primary clockwise sweeping arc */}
              <motion.svg
                viewBox="0 0 96 96"
                className="pointer-events-none absolute inset-0 h-full w-full"
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={{ duration: 1.25, ease: 'linear', repeat: Infinity }}
              >
                <defs>
                  <linearGradient
                    id="loader-arc-primary"
                    x1="69"
                    y1="84.37"
                    x2="48"
                    y2="6"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#27272A" stopOpacity="0" />
                    <stop offset="48%" stopColor="#A1A1AA" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#F4F4F5" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke="rgba(161, 161, 170, 0.14)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 69 84.37 A 42 42 0 1 1 48 6"
                  fill="none"
                  stroke="url(#loader-arc-primary)"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="6" r="2.2" fill="#F4F4F5" />
              </motion.svg>

              {/* Inner counter-rotating precision ring */}
              <motion.svg
                viewBox="0 0 96 96"
                className="pointer-events-none absolute inset-0 h-full w-full"
                animate={prefersReduced ? undefined : { rotate: -360 }}
                transition={{ duration: 2.1, ease: 'linear', repeat: Infinity }}
              >
                <circle
                  cx="48"
                  cy="48"
                  r="31"
                  fill="none"
                  stroke="rgba(161, 161, 170, 0.16)"
                  strokeWidth="1"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="31"
                  fill="none"
                  stroke="rgba(161, 161, 170, 0.55)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="34 63"
                />
              </motion.svg>

              {/* Center glassmorphic core & subtle pulse beacon */}
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#27272A]/85 shadow-[0_6px_22px_rgba(0,0,0,0.45)] ring-1 ring-[#A1A1AA]/25 backdrop-blur-md">
                <motion.span
                  animate={
                    prefersReduced
                      ? undefined
                      : { scale: [0.85, 1.14, 0.85], opacity: [0.68, 1, 0.68] }
                  }
                  transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
                  className="h-2.5 w-2.5 rounded-full bg-[#A1A1AA] shadow-[0_0_12px_rgba(161,161,170,0.65)]"
                />
              </div>
            </div>

            {/* Strictly "Loading" text only */}
            <motion.span
              animate={prefersReduced ? undefined : { opacity: [0.52, 1, 0.52] }}
              transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
              className="pl-[0.42em] text-[11px] font-semibold tracking-[0.42em] text-[#A1A1AA] uppercase"
            >
              Loading
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
