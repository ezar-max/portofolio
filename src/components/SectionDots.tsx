import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS } from '../data/portfolio';
import type { NavSectionId } from '../types/models';
import { PREMIUM_EASE } from './MotionPrimitives';

interface SectionDotsProps {
  visible: boolean;
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

export function SectionDots({ visible, activeSection, onNavigate }: SectionDotsProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key="section-dots"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          transition={{ duration: 0.3, ease: PREMIUM_EASE }}
          aria-label="Navigasi Halaman"
          className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={item.label}
                aria-label={`Pindah ke ${item.label}`}
                className="group relative flex cursor-pointer items-center gap-2 py-0.5"
              >
                <span className="pointer-events-none translate-x-1 rounded-md border border-[#A1A1AA]/22 bg-[#27272A]/45 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-zinc-100 opacity-0 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                  {item.label}
                </span>
                <span
                  className={`block w-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-6 bg-[#A1A1AA] shadow-[0_0_8px_rgba(161,161,170,0.45)]'
                      : 'h-1.5 bg-[#27272A] ring-1 ring-[#A1A1AA]/25 group-hover:bg-[#A1A1AA]'
                  }`}
                />
              </button>
            );
          })}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
