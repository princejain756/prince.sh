import { useEffect, useState } from "react";
import { ArrowUpRight, BadgeCheck, X, ZoomIn } from "lucide-react";
import {
  CREDENTIALS_LIST,
  KDP_BOOKS,
  LINKEDIN_POSTS,
  SITE_META,
  type CredentialItem,
} from "../data/siteData";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export function CredentialsAndSocialSection() {
  const [activeCert, setActiveCert] = useState<CredentialItem | null>(null);
  const [loadedEmbeds, setLoadedEmbeds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert]);

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-line py-14 md:py-[72px]"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">
              Verified AI evaluation credentials, LinkedIn activity &amp; published titles
            </p>
            <h2
              id="credentials-heading"
              className="mt-1.5 text-[22px] font-semibold leading-[28px] tracking-[-0.02em] text-ink md:text-[28px] md:leading-[34px]"
            >
              Mercor, micro1, LinkedIn &amp; books
            </h2>
          </div>

          <a
            href={SITE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-control bg-surface px-3 py-1.5 text-[13px] font-medium text-ink hover:bg-row-hover"
          >
            <span>LinkedIn profile (657 followers)</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      {/* 1. Mercor, micro1 & Technical Credentials */}
      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CREDENTIALS_LIST.map((cert, idx) => (
          <Reveal key={cert.id} delayMs={idx * 50} className="h-full">
            <SpotlightCard className="flex h-full items-start gap-4 rounded-[8px] border border-line bg-surface p-4">
              {cert.image && (
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="group aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-[6px] border border-line bg-media sm:w-32"
                  aria-label={`Inspect certificate: ${cert.name}`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.issuer} certificate: ${cert.name}`}
                    width={320}
                    height={240}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[13px] font-medium text-accent">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{cert.issuer}</span>
                </div>
                <h3 className="mt-1 text-[16px] font-semibold leading-[22px] text-ink">
                  {cert.name}
                </h3>
                <p className="numeral mt-1 font-mono text-[12px] text-faint">
                  {cert.code} · {cert.date}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px]">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-1 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                  >
                    <ZoomIn className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    <span>Inspect certificate</span>
                  </button>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4"
                    >
                      <span>Verify on Mercor</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* 2. LinkedIn Posts + Optional Live Iframe Embeds */}
      <div className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[17px] font-semibold text-ink">Featured LinkedIn posts</h3>
          <a
            href={SITE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-accent underline underline-offset-4"
          >
            View all activity
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {LINKEDIN_POSTS.map((post) => {
            const embedded = !!loadedEmbeds[post.urn];
            return (
              <SpotlightCard
                key={post.urn}
                className="flex flex-col justify-between rounded-[8px] border border-line bg-surface p-5"
              >
                {embedded ? (
                  <div>
                    <div className="overflow-hidden rounded-[6px] border border-line bg-white">
                      <iframe
                        src={`https://www.linkedin.com/embed/feed/update/${post.urn}`}
                        title={post.title}
                        height={460}
                        width="100%"
                        loading="lazy"
                        className="w-full border-0"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px]">
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4"
                      >
                        <span>Open post on LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setLoadedEmbeds((prev) => ({ ...prev, [post.urn]: false }))
                        }
                        className="text-muted underline underline-offset-4 hover:text-ink"
                      >
                        Show summary card
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-mono font-medium text-accent">LinkedIn · Prince Jain</span>
                        <span className="numeral text-faint">{post.dateLabel}</span>
                      </div>
                      <h4 className="mt-1.5 text-[16px] font-semibold leading-[22px] text-ink">
                        {post.title}
                      </h4>
                      <p className="mt-2 text-[14px] leading-[22px] text-muted">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-3 text-[13px]">
                      <button
                        type="button"
                        onClick={() =>
                          setLoadedEmbeds((prev) => ({ ...prev, [post.urn]: true }))
                        }
                        className="inline-flex min-h-[36px] items-center rounded-md border border-control bg-canvas px-3 py-1.5 font-medium text-ink transition-colors hover:bg-row-hover"
                      >
                        Load live LinkedIn embed
                      </button>
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-medium text-accent underline underline-offset-4"
                      >
                        <span>Read on LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </>
                )}
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* 3. Published Amazon KDP Books */}
      <div className="mt-10 border-t border-line pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[17px] font-semibold text-ink">
            Published books on Amazon KDP (7 live titles, Kindle &amp; Paperback)
          </h3>
          <a
            href={SITE_META.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] text-accent underline underline-offset-4"
          >
            <span>108 Medium stories</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {KDP_BOOKS.slice(0, 4).map((book) => (
            <a
              key={book.title}
              href={book.kindleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-[8px] border border-line bg-surface p-3 transition-colors hover:bg-row-hover"
            >
              {book.cover && (
                <div className="aspect-[2/3] w-full overflow-hidden rounded-[4px] border border-line bg-media">
                  <img
                    src={book.cover}
                    alt={`${book.title} book cover`}
                    width={300}
                    height={450}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <p className="mt-2.5 text-[14px] font-semibold leading-[19px] text-ink group-hover:text-accent">
                {book.title}
              </p>
              <p className="mt-1 line-clamp-2 text-[12px] text-muted">{book.subtitle}</p>
            </a>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          {KDP_BOOKS.slice(4).map((book) => (
            <a
              key={book.title}
              href={book.kindleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-ink hover:bg-row-hover"
            >
              <span>{book.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox */}
      {activeCert && activeCert.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-hidden rounded-[10px] border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="text-[12px] font-medium text-accent">
                  {activeCert.issuer} · {activeCert.code}
                </p>
                <h3 className="text-[16px] font-semibold text-ink">{activeCert.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink hover:bg-row-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75dvh] overflow-auto bg-black/5 p-4">
              <img
                src={activeCert.image}
                alt={activeCert.name}
                className="mx-auto max-h-[68dvh] w-auto rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
