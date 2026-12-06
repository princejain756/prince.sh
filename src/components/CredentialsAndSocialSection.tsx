import { useEffect, useState } from "react";
import { ArrowUpRight, X, ZoomIn } from "lucide-react";
import {
  CREDENTIALS_LIST,
  KDP_BOOKS,
  LINKEDIN_POSTS,
  SITE_META,
  type CredentialItem,
} from "../data/siteData";
import { BrandMark } from "./BrandMark";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export function CredentialsAndSocialSection() {
  const [loadedEmbeds, setLoadedEmbeds] = useState<Record<string, boolean>>({});
  const [activeCert, setActiveCert] = useState<CredentialItem | null>(null);
  const [showElevenLabsModal, setShowElevenLabsModal] = useState(false);

  useEffect(() => {
    if (!activeCert && !showElevenLabsModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
        setShowElevenLabsModal(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert, showElevenLabsModal]);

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
              className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
            >
              Mercor, micro1, LinkedIn &amp; books
            </h2>
          </div>

          <a
            href={SITE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-control/70 bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-accent hover:bg-row-hover"
          >
            <BrandMark id="linkedin" size={16} />
            <span>LinkedIn profile (657 followers)</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      {/* 1. Mercor, micro1 & Technical Credentials */}
      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CREDENTIALS_LIST.map((cert) => (
          <SpotlightCard
            key={cert.id}
            className="flex h-full items-start gap-4 rounded-[10px] border border-line bg-surface p-4"
          >
            {(cert.thumb || cert.image) && (
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="group aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-[6px] border border-line bg-white sm:w-32"
                aria-label={`Inspect certificate: ${cert.name}`}
              >
                <img
                  src={cert.thumb || cert.image}
                  alt={`${cert.issuer} certificate: ${cert.name}`}
                  width={360}
                  height={270}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[13px] font-medium text-accent">
                <BrandMark id={cert.brandId} size={20} framed />
                <span className="truncate">{cert.issuer}</span>
              </div>
              <h3 className="mt-1.5 text-[16px] font-semibold leading-[22px] text-ink">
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
                    <span>{cert.verifyLabel || "Verify credential"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* 2. LinkedIn Posts + Optional Live Iframe Embeds */}
      <div className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="inline-flex items-center gap-2 text-[17px] font-semibold text-ink">
            <BrandMark id="linkedin" size={18} />
            <span>Featured LinkedIn posts</span>
          </h3>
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
                className="flex flex-col justify-between rounded-[10px] border border-line bg-surface p-5"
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
                        <span className="inline-flex items-center gap-1.5 font-mono font-medium text-accent">
                          <BrandMark id="linkedin" size={14} />
                          <span>LinkedIn · Prince Jain</span>
                        </span>
                        <span className="numeral text-faint">{post.dateLabel}</span>
                      </div>
                      <h4 className="mt-2 text-[16px] font-semibold leading-[22px] text-ink">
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
                        className="inline-flex min-h-[36px] items-center rounded-md border border-control/70 bg-canvas px-3 py-1.5 font-medium text-ink transition-colors hover:border-accent hover:bg-row-hover"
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

      {/* 3. All 7 Published Amazon KDP Books */}
      <div className="mt-10 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="inline-flex items-center gap-2.5 text-[17px] font-semibold text-ink">
            <BrandMark id="amazon" size={26} />
            <span>Published books on Amazon KDP (7 Kindle &amp; Paperback titles)</span>
          </h3>
          <a
            href={SITE_META.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent underline underline-offset-4"
          >
            <BrandMark id="medium" size={14} />
            <span>108 Medium stories</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {KDP_BOOKS.map((book) => (
            <div
              key={book.title}
              className="group flex flex-col justify-between rounded-[8px] border border-line bg-surface p-2.5 transition-colors hover:border-control"
            >
              <div>
                <a
                  href={book.kindleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[2/3] w-full overflow-hidden rounded-[4px] border border-line bg-media"
                >
                  <img
                    src={book.cover}
                    alt={`${book.title} book cover`}
                    width={300}
                    height={450}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>
                <a
                  href={book.kindleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-[13px] font-semibold leading-[17px] text-ink hover:text-accent"
                >
                  {book.title}
                </a>
              </div>

              <div className="mt-2 flex items-center gap-2 border-t border-line pt-1.5 font-mono text-[11px]">
                <a
                  href={book.kindleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2"
                >
                  Kindle
                </a>
                {book.paperbackUrl && (
                  <>
                    <span className="text-faint">/</span>
                    <a
                      href={book.paperbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted underline underline-offset-2 hover:text-ink"
                    >
                      Paperback
                    </a>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 4. Writing, Research & Licensed ElevenLabs Voices */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={SITE_META.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-3 text-[13px] transition-colors hover:border-control hover:bg-row-hover"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-line/70 bg-canvas text-ink">
                <BrandMark id="medium" size={18} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-ink">Medium</p>
                <p className="truncate font-mono text-[12px] text-faint">108 stories · @prince.sh</p>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
          </a>

          <a
            href={SITE_META.devtoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-3 text-[13px] transition-colors hover:border-control hover:bg-row-hover"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-line/70 bg-canvas text-ink">
                <BrandMark id="devto" size={18} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-ink">Dev.to</p>
                <p className="truncate font-mono text-[12px] text-faint">22 technical articles</p>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
          </a>

          <a
            href={SITE_META.substackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-3 text-[13px] transition-colors hover:border-control hover:bg-row-hover"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-line/70 bg-canvas text-ink">
                <BrandMark id="substack" size={16} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-ink">Substack</p>
                <p className="truncate font-mono text-[12px] text-faint">Engineering essays</p>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
          </a>

          <div className="flex items-center justify-between gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-3 text-[13px]">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-line/70 bg-canvas text-ink">
                <BrandMark id="elevenlabs" size={18} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-ink">ElevenLabs</p>
                <p className="font-mono text-[12px] text-faint">2 licensed voices</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setShowElevenLabsModal(true)}
                className="font-medium text-accent underline underline-offset-4"
              >
                Proof
              </button>
              <a
                href={SITE_META.elevenLabsVoice1Url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open ElevenLabs licensed voice"
                className="text-muted hover:text-ink"
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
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

      {/* ElevenLabs Proof Lightbox */}
      {showElevenLabsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ElevenLabs Marketplace Licensed Voice"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setShowElevenLabsModal(false)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-hidden rounded-[10px] border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="text-[12px] font-medium text-accent">ElevenLabs Voice Library</p>
                <h3 className="text-[16px] font-semibold text-ink">2 Licensed Marketplace Voices</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowElevenLabsModal(false)}
                aria-label="Close ElevenLabs preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink hover:bg-row-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75dvh] overflow-auto bg-black/5 p-4">
              <img
                src="/media/elevenlabs-voice.webp"
                alt="ElevenLabs commercial licensed voice proof"
                className="mx-auto max-h-[60dvh] w-auto rounded object-contain"
              />
              <div className="mt-3 flex flex-wrap gap-4 text-[13px]">
                <a
                  href={SITE_META.elevenLabsVoice1Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4"
                >
                  <span>Open Voice 1 on ElevenLabs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_META.elevenLabsVoice2Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4"
                >
                  <span>Open Voice 2 on ElevenLabs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
