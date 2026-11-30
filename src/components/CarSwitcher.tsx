import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import type { CarConfig } from '../types/models';

interface CarSwitcherProps {
  cars: CarConfig[];
  activeCar: CarConfig;
  isLoading?: boolean;
  compact?: boolean;
  onSelectCar: (car: CarConfig) => void;
}

export function CarSwitcher({
  cars,
  activeCar,
  isLoading = false,
  compact = false,
  onSelectCar,
}: CarSwitcherProps) {
  if (cars.length <= 1) return null;

  const activeIndex = Math.max(
    0,
    cars.findIndex((car) => car.id === activeCar.id)
  );

  const stepCar = (dir: -1 | 1) => {
    const nextIndex = (activeIndex + dir + cars.length) % cars.length;
    onSelectCar(cars[nextIndex]);
  };

  return (
    <div
      className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#A1A1AA]/22 bg-[#27272A]/35 p-1 shadow-[0_8px_28px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl backdrop-saturate-150"
      role="group"
      aria-label="Pilih Desain Mobil 3D"
    >
      <button
        type="button"
        onClick={() => stepCar(-1)}
        aria-label="Mobil Sebelumnya"
        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-transparent text-[#A1A1AA] transition-colors hover:border-[#A1A1AA]/25 hover:bg-[#27272A]/60 hover:text-zinc-100"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>

      {/* Mobile compact label + counter */}
      <div className="flex items-center gap-1.5 px-2 text-[10.5px] font-semibold text-zinc-100 sm:hidden">
        {isLoading && <Loader2 className="h-3 w-3 animate-spin text-[#A1A1AA]" />}
        <span>{activeCar.brand}</span>
        <span className="font-mono text-[9.5px] text-[#A1A1AA]">
          {activeIndex + 1}/{cars.length}
        </span>
      </div>

      {/* Tablet / Desktop interactive brand pills */}
      <div className="hidden items-center gap-1 sm:flex">
        {cars.map((car) => {
          const isActive = car.id === activeCar.id;
          return (
            <button
              key={car.id}
              type="button"
              onClick={() => onSelectCar(car)}
              title={car.name}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full transition-all duration-200 ${
                compact ? 'px-2.5 py-1 text-[10px]' : 'px-2.5 py-1 text-[10.5px]'
              } font-semibold tracking-wide ${
                isActive
                  ? 'border border-[#A1A1AA]/45 bg-[#A1A1AA]/22 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                  : 'border border-transparent text-[#A1A1AA] hover:border-[#A1A1AA]/20 hover:bg-[#27272A]/45 hover:text-zinc-100'
              }`}
            >
              {isActive && isLoading && (
                <Loader2 className="h-2.5 w-2.5 animate-spin text-zinc-100" />
              )}
              <span>{car.brand}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => stepCar(1)}
        aria-label="Mobil Berikutnya"
        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-transparent text-[#A1A1AA] transition-colors hover:border-[#A1A1AA]/25 hover:bg-[#27272A]/60 hover:text-zinc-100"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
