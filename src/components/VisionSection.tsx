import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { CapabilitiesAsciiCanvas } from './CapabilitiesAsciiCanvas';

interface VisionSectionProps {
  renderEmbeddedArt?: boolean;
  staticMode?: boolean;
}

export function VisionSection({
  renderEmbeddedArt = true,
  staticMode = false,
}: VisionSectionProps) {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="border-b border-hairline bg-charcoal py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 flex flex-col gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-silver">
              02 · Capabilities
            </p>
            <h2
              id="vision-heading"
              className="mt-2 font-display text-3xl sm:text-[2.25rem] font-medium tracking-[-0.025em] text-ink"
            >
              Perception &amp; engineering stack
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-silver">
            Inference kernels, multimodal grounding, agent verification, and
            client-side retrieval across production builds.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive ASCII artwork target box (filled by AsciiThreadBridge or fallback canvas) */}
          <div
            id="vision-flower-stage"
            role={renderEmbeddedArt ? undefined : 'img'}
            aria-label={
              renderEmbeddedArt
                ? undefined
                : 'Interactive ASCII art of reaching hands assembled from hero thread'
            }
            className="lg:col-span-5 relative min-h-[26rem] sm:min-h-[34rem] lg:min-h-0 overflow-hidden rounded-[14px] border border-hairline bg-void"
          >
            {renderEmbeddedArt && (
              <CapabilitiesAsciiCanvas
                staticMode={staticMode}
                ariaLabel="Interactive ASCII art of reaching hands"
              />
            )}
          </div>

          {/* 4 Engineering Domains */}
          <div className="relative z-10 lg:col-span-7 flex flex-col justify-between gap-4">
            {PORTFOLIO_CONFIG.capabilities.map((cap) => (
              <div
                key={cap.code}
                className="unslop-ease rounded-[14px] border border-hairline bg-void p-5 sm:p-6 transition-colors hover:border-hud"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-ash">
                      {cap.code}
                    </span>
                    <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
                      {cap.title}
                    </h3>
                  </div>
                  <span className="rounded-[6px] border border-hairline bg-charcoal px-2.5 py-0.5 font-mono text-xs tabular-nums text-silver">
                    {cap.latencyTarget}
                  </span>
                </div>

                <p className="mt-2.5 text-sm sm:text-[15px] text-silver leading-relaxed">
                  {cap.description}
                </p>

                <ul
                  aria-label={`${cap.title} tools`}
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {cap.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-[6px] border border-hairline bg-charcoal px-2.5 py-1 font-mono text-xs text-silver"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
