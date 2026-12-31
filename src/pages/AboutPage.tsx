import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { ABOUT_PAGE_DATA, ENTITY_IDENTITY } from "../data/seoPages";
import { SITE_META } from "../data/siteData";

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <a
          href="/"
          onClick={(e) => go(e, "/")}
          className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </a>
        <span className="font-mono text-[13px] text-faint">
          {ENTITY_IDENTITY.jobTitle} · {ENTITY_IDENTITY.city}, {ENTITY_IDENTITY.country}
        </span>
      </div>

      <article className="space-y-12">
        <header className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
              Official Engineering Profile
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[50px]">
              {ABOUT_PAGE_DATA.h1}
            </h1>
            <p className="prose-measure text-[16px] leading-[26px] text-muted md:text-[17px] md:leading-[27px]">
              {ABOUT_PAGE_DATA.leadParagraph}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/contact"
                onClick={(e) => go(e, "/contact")}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Start a project</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <span>{SITE_META.email}</span>
              </a>
              <a
                href="/solutions"
                onClick={(e) => go(e, "/solutions")}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <span>Solutions</span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
              <a
                href="/evidence"
                onClick={(e) => go(e, "/evidence")}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <span>Evidence Registry</span>
              </a>
              <a
                href="/photos"
                onClick={(e) => go(e, "/photos")}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <span>Official photos &amp; press kit</span>
              </a>
            </div>
          </div>
          <figure className="lg:col-span-4">
            <img
              src="/media/prince-jain-full-stack-ai-engineer-bengaluru.webp"
              alt="Prince Jain, Full-Stack and AI Systems Engineer at Adelev8 in Bengaluru, India"
              width={480}
              height={480}
              className="aspect-square w-full max-w-[320px] rounded-2xl border border-line bg-media object-cover object-top"
            />
            <figcaption className="mt-2 max-w-[320px] text-[12.5px] text-faint">
              Official portrait ·{" "}
              <a
                href="/photos"
                onClick={(e) => go(e, "/photos")}
                className="underline decoration-line underline-offset-4 hover:text-ink"
              >
                Download press kit
              </a>
            </figcaption>
          </figure>
        </header>

        <section aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Verified Engineering Facts
          </h2>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PAGE_DATA.highlights.map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-surface p-5">
                <dt className="font-mono text-[12px] uppercase tracking-wider text-faint">{item.label}</dt>
                <dd className="mt-1.5 text-[15px] font-medium text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="timeline-heading">
          <h2 id="timeline-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Engineering Experience
          </h2>
          <div className="space-y-4">
            {ABOUT_PAGE_DATA.timeline.map((row) => (
              <div key={`${row.org}-${row.period}`} className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-semibold text-ink">
                    {row.role} · {row.org}
                  </h3>
                  <span className="font-mono text-[13px] text-faint">{row.period}</span>
                </div>
                <p className="mt-2 text-[15px] leading-[24px] text-muted">{row.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-faq-heading">
          <h2 id="about-faq-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Common Questions
          </h2>
          <div className="space-y-3">
            {ABOUT_PAGE_DATA.faqs.map((faq) => (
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
