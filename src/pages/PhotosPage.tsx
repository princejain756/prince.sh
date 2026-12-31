import { ArrowLeft, ArrowUpRight, Copy, Check, Download, Mail } from "lucide-react";
import { useState } from "react";
import { ENTITY_IDENTITY, OFFICIAL_PHOTOS, PHOTOS_PAGE_DATA } from "../data/seoPages";
import { SITE_META } from "../data/siteData";

interface PhotosPageProps {
  onNavigate: (path: string) => void;
}

export function PhotosPage({ onNavigate }: PhotosPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback intentionally silent if clipboard API unavailable
    }
  };

  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <a
          href="/about"
          onClick={(e) => go(e, "/about")}
          className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to About</span>
        </a>
        <span className="font-mono text-[13px] text-faint">
          Press Kit &amp; Canonical Entity Identity · {ENTITY_IDENTITY.city}, {ENTITY_IDENTITY.country}
        </span>
      </div>

      <article className="space-y-12">
        <header className="space-y-4 border-b border-line pb-8">
          <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
            Official Press Assets &amp; Entity Disambiguation
          </p>
          <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
            {PHOTOS_PAGE_DATA.h1}
          </h1>
          <p className="prose-measure text-[16px] leading-[26px] text-muted md:text-[17px] md:leading-[27px]">
            {PHOTOS_PAGE_DATA.leadParagraph}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="/media/prince-jain-full-stack-ai-engineer-bengaluru.jpg"
              download="prince-jain-full-stack-ai-engineer-bengaluru.jpg"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download portrait (JPG)</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => go(e, "/contact")}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
            >
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>Media &amp; project inquiries</span>
            </a>
            <a
              href="/solutions"
              onClick={(e) => go(e, "/solutions")}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
            >
              <span>Service scopes</span>
              <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>
          </div>
        </header>

        <section aria-labelledby="photos-gallery-heading">
          <h2 id="photos-gallery-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Approved Portraits &amp; Press Clippings
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {OFFICIAL_PHOTOS.map((photo) => {
              const webpPath = photo.webpUrl.replace("https://www.prince.sh", "");
              const jpgPath = photo.jpgUrl.replace("https://www.prince.sh", "");
              const fileStem = jpgPath.split("/").pop() || "prince-jain.jpg";
              return (
                <figure
                  key={photo.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <div className="aspect-square w-full overflow-hidden bg-media">
                    <img
                      src={webpPath}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading={photo.id === "portrait" ? "eager" : "lazy"}
                      decoding={photo.id === "portrait" ? "sync" : "async"}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="space-y-1.5">
                      <p className="text-[15px] font-semibold text-ink">{photo.title}</p>
                      <p className="text-[13.5px] leading-[21px] text-muted">{photo.caption}</p>
                      <p className="numeral pt-1 font-mono text-[12px] text-faint">
                        {photo.width}x{photo.height} px · Credit: {photo.credit} · {photo.date}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={jpgPath}
                        download={fileStem}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
                      >
                        <Download className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                        <span>JPG (IPTC)</span>
                      </a>
                      <a
                        href={webpPath}
                        download={fileStem.replace(/\.jpg$/, ".webp")}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
                      >
                        <Download className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                        <span>WebP</span>
                      </a>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="bios-heading">
          <h2 id="bios-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Copy-Ready Verified Bios
          </h2>
          <div className="space-y-4">
            {PHOTOS_PAGE_DATA.bios.map((bio) => {
              const copied = copiedId === bio.label;
              return (
                <div key={bio.label} className="rounded-2xl border border-line bg-surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-mono text-[12.5px] font-medium uppercase tracking-wider text-faint">
                      {bio.label}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleCopy(bio.label, bio.text)}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-[12.5px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      )}
                      <span>{copied ? "Copied" : "Copy bio"}</span>
                    </button>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[24px] text-ink">{bio.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="disambiguation-heading">
          <h2 id="disambiguation-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Entity Disambiguation Facts
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-line text-[12px] uppercase tracking-wider text-faint">
                  <th className="px-4 py-3 font-medium">Field</th>
                  <th className="px-4 py-3 font-medium">Canonical Value</th>
                </tr>
              </thead>
              <tbody>
                {PHOTOS_PAGE_DATA.disambiguation.map((row) => (
                  <tr key={row.label} className="border-b border-line/70 last:border-b-0">
                    <td className="px-4 py-3 font-semibold text-ink">{row.label}</td>
                    <td className="px-4 py-3 text-muted">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13.5px] text-muted">
            Direct email:{" "}
            <a
              href={`mailto:${SITE_META.email}`}
              className="font-mono text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {SITE_META.email}
            </a>{" "}
            · Full experience timeline:{" "}
            <a
              href="/about"
              onClick={(e) => go(e, "/about")}
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              prince.sh/about
            </a>
          </p>
        </section>

        <section aria-labelledby="photos-faq-heading">
          <h2 id="photos-faq-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Press Kit &amp; Attribution FAQs
          </h2>
          <div className="space-y-3">
            {PHOTOS_PAGE_DATA.faqs.map((faq) => (
              <details key={faq.question} open className="rounded-2xl border border-line bg-surface p-5">
                <summary className="cursor-pointer text-[16px] font-semibold text-ink">
                  {faq.question}
                </summary>
                <p className="mt-2.5 text-[15px] leading-[24px] text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
