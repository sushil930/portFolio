import { PORTFOLIO_CONFIG } from '../data/portfolio';
import {
  PROFILE_ASCII_COLS,
  PROFILE_ASCII_LINES,
  PROFILE_ASCII_LUMS,
  PROFILE_ASCII_ROWS,
} from '../ascii/profileArt';
import { CapabilitiesAsciiCanvas } from './CapabilitiesAsciiCanvas';

interface ManifestoSectionProps {
  staticMode?: boolean;
}

export function ManifestoSection({ staticMode = false }: ManifestoSectionProps) {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      className="relative z-10 border-b border-hairline bg-void py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[16px] border border-hairline bg-charcoal">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Typography Block */}
            <div className="relative z-10 flex flex-col justify-between gap-8 sm:gap-10 p-5 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="space-y-6">
                <p className="text-xs font-medium text-silver">
                  03 · {PORTFOLIO_CONFIG.manifesto.kicker}
                </p>

                <div>
                  <h2
                    id="manifesto-heading"
                    className="font-display text-3xl sm:text-[2.25rem] font-medium tracking-[-0.025em] text-ink leading-[1.12]"
                  >
                    {PORTFOLIO_CONFIG.manifesto.title}
                  </h2>
                  <p className="mt-2 text-base text-silver">
                    {PORTFOLIO_CONFIG.manifesto.subtitle}
                  </p>
                </div>

                <div className="space-y-4 max-w-prose text-[15px] text-silver leading-relaxed">
                  {PORTFOLIO_CONFIG.manifesto.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Impact Telemetry Strip */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-[10px] border border-hairline bg-hairline">
                {PORTFOLIO_CONFIG.manifesto.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-3 bg-void px-4 py-3 sm:block sm:p-4"
                  >
                    <dt className="text-xs text-silver">
                      {stat.label}
                    </dt>
                    <dd className="sm:mt-1 font-mono text-lg sm:text-2xl font-medium tabular-nums text-ink shrink-0">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right ASCII Portrait generated from profile1.jpeg */}
            <div className="relative min-h-[26rem] sm:min-h-[32rem] lg:min-h-0 lg:col-span-6 overflow-hidden border-t lg:border-t-0 lg:border-l border-hairline bg-void">
              <CapabilitiesAsciiCanvas
                cols={PROFILE_ASCII_COLS}
                rows={PROFILE_ASCII_ROWS}
                lines={PROFILE_ASCII_LINES}
                lums={PROFILE_ASCII_LUMS}
                fit="cover"
                fill={1}
                staticMode={staticMode}
                ariaLabel="Interactive stippled ASCII portrait generated from profile1.jpeg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
