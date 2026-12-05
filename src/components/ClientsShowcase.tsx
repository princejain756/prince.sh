import { useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { CLIENTS_SHOWCASE } from "../data/siteData";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export function ClientsShowcase() {
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="border-b border-line py-14 md:py-[72px]"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">
              Production engagements across Adelev8 &amp; consulting
            </p>
            <h2
              id="clients-heading"
              className="mt-1.5 text-[22px] font-semibold leading-[28px] tracking-[-0.02em] text-ink md:text-[28px] md:leading-[34px]"
            >
              Clients &amp; deployed systems
            </h2>
            <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
              Full-stack storefronts, enterprise ERPs, event ticketing, and campaign builds engineered across automotive, luxury beauty, retail, pharma, and venues.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-pressed={marqueePaused}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-control bg-surface px-3 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover"
          >
            {marqueePaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Resume strip</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                <span>Pause strip</span>
              </>
            )}
          </button>
        </div>
      </Reveal>

      {/* Continuous dual-track logo marquee */}
      <div
        className="relative mt-7 overflow-hidden rounded-[8px] border border-line bg-surface py-5"
        onMouseEnter={() => setMarqueePaused(true)}
        onMouseLeave={() => setMarqueePaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent md:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent md:w-20"
        />

        <div className={`marquee-track flex items-center gap-6 px-4 ${marqueePaused ? "marquee-paused" : ""}`}>
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center gap-6"
            >
              {CLIENTS_SHOWCASE.map((client) => (
                <div
                  key={`${dupIdx}-${client.name}`}
                  className="flex w-[184px] shrink-0 items-center gap-3 rounded-[6px] border border-line bg-canvas px-3.5 py-2.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white p-1">
                    <img
                      src={client.logo}
                      alt={dupIdx === 0 ? `${client.name} logo` : ""}
                      width={40}
                      height={40}
                      decoding="async"
                      className="max-h-8 max-w-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-ink">{client.name}</p>
                    <p className="truncate text-[12px] text-faint">{client.sector}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Selected visual client deliveries */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CLIENTS_SHOWCASE.slice(0, 9).map((client, idx) => (
          <Reveal key={client.name} delayMs={(idx % 3) * 60}>
            <SpotlightCard className="flex h-full flex-col justify-between rounded-[8px] border border-line bg-surface p-4">
              <div>
                {client.previewImage ? (
                  <div className="mb-3.5 aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-line bg-media">
                    <img
                      src={client.previewImage}
                      alt={`${client.name} storefront preview`}
                      width={640}
                      height={400}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="mb-3.5 flex items-center gap-3 border-b border-line pb-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-line bg-white p-1">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        width={44}
                        height={44}
                        decoding="async"
                        className="max-h-9 max-w-9 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold text-ink">{client.name}</p>
                      <p className="text-[12px] font-medium text-accent">{client.sector}</p>
                    </div>
                  </div>
                )}

                {client.previewImage && (
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-ink">{client.name}</h3>
                    <span className="text-[12px] font-medium text-accent">{client.sector}</span>
                  </div>
                )}

                <p className="mt-1.5 text-[14px] leading-[21px] text-muted">
                  {client.deliverable}
                </p>
              </div>

              {client.url && (
                <div className="mt-3 pt-2">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    <span>Visit live platform</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
