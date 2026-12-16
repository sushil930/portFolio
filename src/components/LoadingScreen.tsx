import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { NeuralButterflyEmblem } from './Icons';

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  { threshold: 0, label: 'Preparing canvas' },
  { threshold: 35, label: 'Scattering glyph coordinates' },
  { threshold: 75, label: 'Converging artwork' },
] as const;

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const durationMs = 1150;
    const start = performance.now();
    let rafId = 0;
    let fadeTimer = 0;
    let doneTriggered = false;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!doneTriggered) {
        doneTriggered = true;
        setFading(true);
        document.body.style.overflow = prevOverflow;
        // Wait until the fade-out clears before triggering the inward glyph convergence
        fadeTimer = window.setTimeout(() => {
          onCompleteRef.current();
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const activeStep =
    [...BOOT_STEPS].reverse().find((step) => progress >= step.threshold) ??
    BOOT_STEPS[0];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Kai Vance portfolio"
      className={`unslop-ease fixed inset-0 z-50 flex flex-col items-center justify-center bg-void px-6 transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex w-full max-w-xs flex-col items-center rounded-[14px] border border-hairline bg-charcoal p-6 sm:p-8">
        <NeuralButterflyEmblem className="h-8 w-8 text-ink" />

        <div className="mt-4 text-sm font-medium text-ink">
          {PORTFOLIO_CONFIG.brand.fullName}
        </div>
        <div className="mt-0.5 text-xs text-silver">
          {PORTFOLIO_CONFIG.brand.role}
        </div>

        <div className="mt-6 w-full">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-silver">{activeStep.label}</span>
            <span className="font-mono tabular-nums text-ink">
              {progress}%
            </span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-hairline">
            <div
              className="h-full rounded-full bg-ink transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
