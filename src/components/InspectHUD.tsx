import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Move3d, RotateCw } from 'lucide-react';
import type { CarConfig } from '../types/models';
import { CarSwitcher } from './CarSwitcher';
import { PREMIUM_EASE } from './MotionPrimitives';

interface InspectHUDProps {
  car: CarConfig | null;
  cars: CarConfig[];
  activeCar: CarConfig;
  isCarLoading: boolean;
  onSelectCar: (car: CarConfig) => void;
  onBack: () => void;
}

export function InspectHUD({
  car,
  cars,
  activeCar,
  isCarLoading,
  onSelectCar,
  onBack,
}: InspectHUDProps) {
  return (
    <AnimatePresence>
      {car && (
        <motion.div
          key="inspect-hud"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.34, ease: PREMIUM_EASE }}
          className="pointer-events-none fixed inset-0 z-[60] flex flex-col justify-between p-4 sm:p-8 lg:p-10"
        >
          {/* Top Bar: Car Identity (Left) + Back Button (Right) */}
          <div className="flex items-start justify-between gap-3">
            <motion.div
              initial={{ opacity: 0, x: -24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.45, delay: 0.22, ease: PREMIUM_EASE }}
              className="pointer-events-auto rounded-xl border border-[#A1A1AA]/22 bg-[#27272A]/35 px-3.5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150 sm:px-5 sm:py-3.5"
            >
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#A1A1AA] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A1A1AA]" />
                <span>
                  {car.brand} · {car.year}
                </span>
              </div>
              <h2 className="font-motorsport mt-1 text-base tracking-wide text-zinc-100 uppercase sm:text-2xl">
                {car.name}
              </h2>
              <p className="mt-0.5 text-[11px] font-medium text-[#A1A1AA] sm:text-xs">
                {car.spec}
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={onBack}
              initial={{ opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.98 }}
              transition={{ duration: 0.45, delay: 0.22, ease: PREMIUM_EASE }}
              className="pointer-events-auto group flex cursor-pointer items-center gap-2 rounded-xl border border-[#A1A1AA]/25 bg-[#27272A]/35 px-3.5 py-2 text-[11px] font-bold tracking-wider text-zinc-100 uppercase shadow-[0_6px_20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:border-[#A1A1AA]/55 hover:bg-[#27272A]/55 hover:text-white active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-xs"
            >
              <ArrowLeft className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:-translate-x-0.5 group-hover:text-white" />
              <span>Kembali</span>
              <kbd className="hidden rounded border border-[#A1A1AA]/20 bg-[#09090B]/45 px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA] group-hover:border-[#A1A1AA]/35 group-hover:text-zinc-100 sm:inline-block">
                ESC
              </kbd>
            </motion.button>
          </div>

          {/* Bottom Bar: Compact Frosted Glass Orbit Guidance (Left) + Car Switcher (Right) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.45, delay: 0.28, ease: PREMIUM_EASE }}
            className="flex flex-wrap items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2 rounded-full border border-[#A1A1AA]/22 bg-[#27272A]/35 px-2.5 py-1 text-[10px] font-medium text-zinc-200 shadow-[0_6px_20px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl backdrop-saturate-150 sm:gap-2.5 sm:px-3 sm:py-1.5">
              <span className="flex items-center gap-1">
                <RotateCw className="h-3 w-3 text-[#A1A1AA]" />
                <span>Geser untuk Putar 360°</span>
              </span>
              <span className="text-[#A1A1AA]/55">•</span>
              <span className="flex items-center gap-1">
                <Move3d className="h-3 w-3 text-[#A1A1AA]" />
                <span>Cubitan / Scroll Zoom</span>
              </span>
            </div>

            <CarSwitcher
              cars={cars}
              activeCar={activeCar}
              isLoading={isCarLoading}
              compact
              onSelectCar={onSelectCar}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
