import { useEffect, useRef, useState } from 'react';
import {
  PORTFOLIO_CONFIG,
  type AsciiRenderMode,
  type AsciiSceneId,
} from '../data/portfolio';
import { AsciiCanvas } from './AsciiCanvas';
import { HeroAsciiCanvas, type HeroIntroPhase } from './HeroAsciiCanvas';
import { ArrowUpRightIcon, TerminalIcon } from './Icons';

interface HeroSectionProps {
  mode: AsciiRenderMode;
  heroScene: AsciiSceneId;
  introPhase?: HeroIntroPhase;
  useThreadBridge?: boolean;
  staticMode?: boolean;
  onAssemblyComplete?: () => void;
  onOpenTerminal: () => void;
}

const HeroLineClass = 'block';

export function HeroSection({
  mode,
  heroScene,
  introPhase = 'done',
  useThreadBridge = false,
  staticMode = false,
  onAssemblyComplete,
  onOpenTerminal,
}: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isWideStage, setIsWideStage] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 640px)').matches
      : true
  );

  useEffect(() => {
    const mqWide = window.matchMedia('(min-width: 640px)');
    setIsWideStage(mqWide.matches);
    const onWideChange = (e: MediaQueryListEvent) => setIsWideStage(e.matches);
    mqWide.addEventListener('change', onWideChange);
    return () => mqWide.removeEventListener('change', onWideChange);
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden border-b border-hairline bg-void"
    >
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden bg-void"
      >
        {/* Full-Width Interactive ASCII Stage + Calm Editorial Lockup */}
        <div className="relative flex flex-col sm:min-h-[620px] lg:min-h-[700px] xl:min-h-[740px] sm:justify-end">
          <div className="relative h-[190px] w-full sm:absolute sm:inset-0 sm:h-full">
            {heroScene === 'creationHands' ? (
              useThreadBridge ? (
                <div
                  id="hero-ascii-stage"
                  role="img"
                  aria-label="Interactive full-width ASCII artwork of a robotic hand and human hand reaching toward one another"
                  className="h-full w-full"
                />
              ) : (
                <HeroAsciiCanvas
                  verticalAlign={isWideStage ? 'upper' : 'center'}
                  introPhase={introPhase}
                  staticMode={staticMode}
                  onAssemblyComplete={onAssemblyComplete}
                  pointerSourceRef={stageRef}
                  ariaLabel="Interactive full-width ASCII artwork of a robotic hand and human hand reaching toward one another"
                />
              )
            ) : (
              <AsciiCanvas
                scene={heroScene}
                mode={mode}
                paused={staticMode}
                cellSize={isWideStage ? 10 : 8}
                aspectBias={isWideStage ? 1.18 : 1.05}
                verticalOffset={isWideStage ? -0.17 : 0}
                pointerSourceRef={stageRef}
                ariaLabel="Interactive full-width procedural ASCII artwork"
              />
            )}

            <div
              aria-hidden="true"
              className="hero-stage-scrim pointer-events-none hidden sm:block absolute inset-0 z-[3]"
            />
          </div>

          <div
            className={`relative z-10 border-t border-hairline bg-void sm:border-t-0 sm:bg-transparent ${
              staticMode
                ? 'opacity-100 translate-y-0'
                : `unslop-ease transition-[opacity,transform] duration-700 ${
                    introPhase === 'loading'
                      ? 'opacity-0 translate-y-2'
                      : 'opacity-100 translate-y-0 delay-300'
                  }`
            }`}
          >
            <div className="mx-auto max-w-[84rem] px-4 py-6 sm:px-6 sm:pb-12 sm:pt-36 lg:px-8 lg:pb-16">
              <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                <div className="lg:col-span-7">
                  <div className="mb-2.5 sm:mb-3 flex items-center gap-2 text-xs font-medium text-silver">
                    <span
                      className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-telemetry"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">
                      {PORTFOLIO_CONFIG.brand.role} · {PORTFOLIO_CONFIG.brand.location}
                    </span>
                  </div>

                  <h1
                    id="hero-heading"
                    className="font-display text-[2rem] font-medium tracking-[-0.03em] text-ink sm:text-[3.375rem] lg:text-[4rem] leading-[1.06]"
                  >
                    <span className={HeroLineClass}>
                      {PORTFOLIO_CONFIG.hero.titleLine1}
                    </span>
                    {PORTFOLIO_CONFIG.hero.titleLine2 && (
                      <span className={HeroLineClass}>
                        {PORTFOLIO_CONFIG.hero.titleLine2}
                      </span>
                    )}
                    {PORTFOLIO_CONFIG.hero.titleLine3 && (
                      <span className={`${HeroLineClass} text-silver`}>
                        {PORTFOLIO_CONFIG.hero.titleLine3}
                      </span>
                    )}
                  </h1>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-5">
                  <p className="max-w-prose text-[15px] text-silver leading-relaxed">
                    {PORTFOLIO_CONFIG.hero.description}
                  </p>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <a
                      href="#work"
                      className="unslop-ease inline-flex h-11 w-full justify-center sm:w-auto items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-void hover:opacity-90 transition-opacity"
                    >
                      <span>{PORTFOLIO_CONFIG.hero.ctaPrimary}</span>
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={onOpenTerminal}
                      className="unslop-ease inline-flex h-11 w-full justify-center sm:w-auto items-center gap-2 rounded-[8px] border border-hairline bg-charcoal px-4 text-sm font-medium text-ink hover:border-hud transition-colors cursor-pointer"
                    >
                      <TerminalIcon className="h-4 w-4 shrink-0 text-silver" />
                      <span>{PORTFOLIO_CONFIG.hero.ctaSecondary}</span>
                      <kbd className="hidden sm:inline-block ml-1 rounded border border-hairline bg-void px-1.5 py-0.5 font-mono text-xs text-ash">
                        /
                      </kbd>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
