import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type Variants,
} from 'motion/react';
import {
  ChevronRight,
  ChevronsRight,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import type { NavSectionId } from '../types/models';
import { PREMIUM_EASE } from './MotionPrimitives';

interface HeroOverlayProps {
  visible: boolean;
  scrollProgress: MotionValue<number>;
  onNavigate: (section: NavSectionId) => void;
}

const rootChoreographyVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.12,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const maskedLineVariants: Variants = {
  hidden: {
    y: '112%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.58,
      ease: PREMIUM_EASE,
    },
  },
  exit: {
    y: '-108%',
    opacity: 0,
    transition: {
      duration: 0.34,
      ease: PREMIUM_EASE,
    },
  },
};

const slideFadeVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    x: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: 0.52,
      ease: PREMIUM_EASE,
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    y: -6,
    transition: {
      duration: 0.3,
      ease: PREMIUM_EASE,
    },
  },
};

const ctaButtonVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: PREMIUM_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    scale: 0.97,
    transition: {
      duration: 0.26,
      ease: PREMIUM_EASE,
    },
  },
};

const accentLineVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: 0.24,
      ease: PREMIUM_EASE,
    },
  },
  exit: {
    scaleX: 0,
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: PREMIUM_EASE,
    },
  },
};

const footerBarVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.32,
      ease: PREMIUM_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: 14,
    transition: {
      duration: 0.28,
      ease: PREMIUM_EASE,
    },
  },
};

export function HeroOverlay({
  visible,
  scrollProgress,
  onNavigate,
}: HeroOverlayProps) {
  const prefersReduced = Boolean(useReducedMotion());

  // Multi-layer GPU scroll parallax across Hero texts when transitioning Beranda <-> Tentang Saya
  const titleY = useTransform(scrollProgress, [0, 0.85], prefersReduced ? [0, 0] : [0, -54]);
  const subtitleY = useTransform(scrollProgress, [0, 0.85], prefersReduced ? [0, 0] : [0, -40]);
  const bioY = useTransform(scrollProgress, [0, 0.85], prefersReduced ? [0, 0] : [0, -28]);
  const ctaY = useTransform(scrollProgress, [0, 0.85], prefersReduced ? [0, 0] : [0, -16]);
  const footerY = useTransform(scrollProgress, [0, 0.85], prefersReduced ? [0, 0] : [0, 18]);

  const textScrollOpacity = useTransform(
    scrollProgress,
    [0, 0.72],
    prefersReduced ? [1, 1] : [1, 0]
  );

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="hero-overlay-root"
          variants={rootChoreographyVariants}
          initial={prefersReduced ? 'visible' : 'hidden'}
          animate="visible"
          exit="exit"
          className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-6xl flex-col justify-between pt-[64px]"
        >
          {/* LEFT HERO TYPOGRAPHY & CTAs */}
          <div className="flex flex-1 items-center px-4 sm:px-8">
            <div className="pointer-events-auto max-w-lg pb-8">
              {/* Display Headline with masked editorial line-by-line transition */}
              <motion.h1
                style={{ y: titleY, opacity: textScrollOpacity }}
                className="font-motorsport text-3xl leading-[0.98] tracking-tight text-zinc-100 uppercase sm:text-4xl lg:text-[2.85rem]"
              >
                <span className="block overflow-hidden pr-3 -mr-3">
                  <motion.span variants={maskedLineVariants} className="block">
                    FREDI
                  </motion.span>
                </span>
                <span className="block overflow-hidden pr-3 -mr-3">
                  <motion.span variants={maskedLineVariants} className="block">
                    WAHYU EZAR
                  </motion.span>
                </span>
              </motion.h1>

              {/* Subheadline + expanding titanium accent underline */}
              <motion.div style={{ y: subtitleY, opacity: textScrollOpacity }} className="mt-2.5">
                <motion.p
                  variants={slideFadeVariants}
                  className="font-display text-xs font-extrabold tracking-wide text-[#A1A1AA] uppercase italic sm:text-sm lg:text-base"
                >
                  MERANCANG IDE, MEMBANGUN TEKNOLOGI.
                </motion.p>
                <motion.span
                  variants={accentLineVariants}
                  className="mt-2 block h-[2px] w-14 origin-left rounded-full bg-gradient-to-r from-[#A1A1AA] to-[#27272A]"
                />
              </motion.div>

              {/* Bio text */}
              <motion.div style={{ y: bioY, opacity: textScrollOpacity }} className="mt-2.5">
                <motion.p
                  variants={slideFadeVariants}
                  className="max-w-md text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]"
                >
                  Pelajar Rekayasa Perangkat Lunak |
                  <br />
                  Tertarik pada Full-Stack Web, Mobile, dan 3D Web.
                </motion.p>
              </motion.div>

              {/* 3 Horizontal CTA Buttons with staggered choreography */}
              <motion.div
                style={{ y: ctaY, opacity: textScrollOpacity }}
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                <motion.button
                  variants={ctaButtonVariants}
                  type="button"
                  onClick={() => onNavigate('tentang')}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#A1A1AA]/40 bg-[#A1A1AA]/20 px-3.5 py-2 text-[11px] font-bold tracking-wider text-zinc-100 uppercase shadow-[0_8px_24px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A1A1AA]/70 hover:bg-[#A1A1AA]/30 hover:text-white active:scale-[0.98]"
                >
                  <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
                  <span>KENALI SAYA</span>
                </motion.button>

                <motion.button
                  variants={ctaButtonVariants}
                  type="button"
                  onClick={() => onNavigate('proyek')}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#A1A1AA]/22 bg-[#27272A]/35 px-3.5 py-2 text-[11px] font-bold tracking-wider text-zinc-100 uppercase shadow-[0_6px_20px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A1A1AA]/55 hover:bg-[#27272A]/55 hover:text-white active:scale-[0.98]"
                >
                  <ChevronsRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
                  <span>LIHAT PROYEK</span>
                </motion.button>

                <motion.button
                  variants={ctaButtonVariants}
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#A1A1AA]/22 bg-[#27272A]/35 px-3.5 py-2 text-[11px] font-bold tracking-wider text-zinc-100 uppercase shadow-[0_6px_20px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A1A1AA]/55 hover:bg-[#27272A]/55 hover:text-white active:scale-[0.98]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A1A1AA]" />
                  <span>HUBUNGI SAYA</span>
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* BOTTOM HERO BAR */}
          <motion.div
            style={{ y: footerY, opacity: textScrollOpacity }}
            className="flex flex-wrap items-end justify-between gap-3 px-4 pb-5 pt-4 sm:px-8"
          >
            <motion.div
              variants={footerBarVariants}
              className="pointer-events-auto flex flex-wrap items-center gap-2.5 text-[11px] font-semibold text-[#A1A1AA] sm:gap-4 sm:text-xs"
            >
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#A1A1AA]" />
                <span>Bogor, Indonesia</span>
              </div>
              <span className="text-[#27272A]">|</span>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#A1A1AA]" />
                <span>SMKN 1 Gunung Putri</span>
              </div>
              <span className="text-[#27272A]">|</span>
              <div className="flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5 text-[#A1A1AA]" />
                <span>RPL</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
