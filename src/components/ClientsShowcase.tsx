import { ArrowUpRight } from "lucide-react";
import { CLIENTS_SHOWCASE } from "../data/siteData";
import { BrandMark } from "./BrandMark";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export function ClientsShowcase() {
  const featured = CLIENTS_SHOWCASE.filter((c) => c.previewImage).slice(0, 3);
  const directory = CLIENTS_SHOWCASE.filter((c) => !featured.some((f) => f.name === c.name));

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="border-b border-line py-14 md:py-[72px]"
    >
      <Reveal>
        <div>
          <p className="text-[13px] font-medium text-accent">
            Production client systems across Adelev8, Maninfini &amp; independent consulting
          </p>
          <h2
            id="clients-heading"
            className="font-display mt-1.5 text-[34px] leading-[38px] text-ink md:text-[44px] md:leading-[46px]"
          >
            Clients &amp; deployed platforms
          </h2>
          <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
            Storefronts, multi-warehouse ERPs, event ticketing, automotive production sites, and automation systems shipped with verifiable client marks.
          </p>
        </div>
      </Reveal>

      {/* Featured live storefront previews */}
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        {featured.map((client, idx) => (
          <Reveal key={client.name} delayMs={idx * 60} className="h-full">
            <SpotlightCard className="flex h-full flex-col justify-between rounded-[10px] border border-line bg-surface p-4">
              <div>
                <div className="mb-3.5 aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-line bg-media">
                  <img
                    src={client.previewImage}
                    alt={`${client.name} live storefront preview`}
                    width={640}
                    height={400}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <BrandMark id={client.brandId} size={36} framed />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="truncate text-[16px] font-semibold text-ink">{client.name}</h3>
                      {client.credit && (
                        <span className="shrink-0 font-mono text-[11px] text-faint">
                          {client.credit}
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] font-medium text-accent">{client.sector}</p>
                  </div>
                </div>

                <p className="mt-2.5 text-[14px] leading-[21px] text-muted">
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

      {/* Structured directory for all remaining clients with verified brand marks */}
      <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {directory.map((client, idx) => (
          <Reveal key={client.name} delayMs={(idx % 2) * 40} className="h-full">
            <SpotlightCard className="flex h-full items-start gap-3.5 rounded-[10px] border border-line bg-surface p-4">
              <BrandMark id={client.brandId} size={44} framed />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-[15px] font-semibold text-ink">{client.name}</h3>
                    <span className="text-[12px] font-medium text-accent">{client.sector}</span>
                  </div>
                  {client.credit && (
                    <span className="font-mono text-[11px] text-faint">{client.credit}</span>
                  )}
                </div>

                <p className="mt-1 text-[13px] leading-[20px] text-muted">{client.deliverable}</p>

                {client.url && (
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    <span>{client.url.replace(/^https?:\/\//, "")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
