import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';

export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;
export const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

export type CardEnterDirection = 'left' | 'right' | 'center';

export const SECTION_VIEWPORT = {
  once: false,
  amount: 'some' as const,
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.44,
      ease: LUXURY_EASE,
    },
  },
};

const cardDirectionVariants: Record<CardEnterDirection, Variants> = {
  left: {
    hidden: { opacity: 0, x: -34, y: 10 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.52, ease: LUXURY_EASE },
    },
  },
  right: {
    hidden: { opacity: 0, x: 34, y: 10 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.52, ease: LUXURY_EASE },
    },
  },
  center: {
    hidden: { opacity: 0, x: 0, y: 22 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.52, ease: LUXURY_EASE },
    },
  },
};

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.08 });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      animate={
        prefersReduced
          ? { opacity: 1, y: 0 }
          : inView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 24 }
      }
      transition={{ duration: 0.46, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className = '' }: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.08 });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      variants={staggerContainerVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      animate={prefersReduced || inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  direction?: CardEnterDirection;
}

export function MotionCard({
  children,
  className = '',
  direction = 'center',
}: MotionCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={cardDirectionVariants[direction]}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: PREMIUM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollLiftStageProps {
  children: ReactNode;
  className?: string;
}

export function ScrollLiftStage({ children, className = '' }: ScrollLiftStageProps) {
  return <div className={className}>{children}</div>;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function AnimatedSectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.12 });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      variants={staggerContainerVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      animate={prefersReduced || inView ? 'visible' : 'hidden'}
      className="mb-5 max-w-2xl"
    >
      <motion.span
        variants={staggerItemVariants}
        className="block text-[10.5px] font-bold tracking-[0.18em] text-[#A1A1AA] uppercase"
      >
        {eyebrow}
      </motion.span>

      <motion.h2
        variants={staggerItemVariants}
        className="font-motorsport mt-1.5 text-xl tracking-tight text-zinc-100 uppercase sm:text-2xl lg:text-[1.85rem]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={staggerItemVariants}
          className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

interface ParallaxAccentProps {
  className?: string;
  distance?: number;
}

export function ParallaxAccent({ className = '' }: ParallaxAccentProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={className} />
    </div>
  );
}
