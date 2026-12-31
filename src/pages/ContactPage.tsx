import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Globe, Mail, MessageSquare, Phone } from "lucide-react";
import { BrandMark } from "../components/BrandMark";
import { InquiryBuilder } from "../components/InquiryBuilder";
import { CONTACT_PAGE_DATA, ENTITY_IDENTITY, SOLUTIONS_DATA } from "../data/seoPages";
import { SITE_META } from "../data/siteData";

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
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
          {ENTITY_IDENTITY.city}, {ENTITY_IDENTITY.country} · IST (UTC+5:30)
        </span>
      </div>

      <article className="space-y-10">
        <header className="space-y-4 border-b border-line pb-8">
          <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
            Direct Project Scoping &amp; Engineering Inquiries
          </p>
          <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
            {CONTACT_PAGE_DATA.h1}
          </h1>
          <p className="prose-measure text-[16px] leading-[26px] text-muted md:text-[17px] md:leading-[27px]">
            {CONTACT_PAGE_DATA.leadParagraph}
          </p>
        </header>

        <section aria-label="Direct contact channels" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${SITE_META.email}`}
            className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-control hover:bg-subtle"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-[11.5px] uppercase tracking-wider text-faint">Email</p>
            <p className="mt-1 font-mono text-[15px] font-semibold text-ink">{SITE_META.email}</p>
            <p className="mt-1 text-[13px] text-muted">Scoped briefs &amp; architecture notes</p>
          </a>

          <a
            href={`tel:${SITE_META.phone.replace(/\s+/g, "")}`}
            className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-control hover:bg-subtle"
          >
            <div className="flex items-center justify-between">
              <Phone className="h-4 w-4 text-muted" aria-hidden="true" />
              <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-[11.5px] uppercase tracking-wider text-faint">Phone &amp; Call</p>
            <p className="numeral mt-1 font-mono text-[15px] font-semibold text-ink">{SITE_META.phone}</p>
            <p className="mt-1 text-[13px] text-muted">Direct voice line (Bengaluru, India)</p>
          </a>

          <a
            href="https://wa.me/918005634678"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-control hover:bg-subtle"
          >
            <div className="flex items-center justify-between">
              <MessageSquare className="h-4 w-4 text-muted" aria-hidden="true" />
              <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-[11.5px] uppercase tracking-wider text-faint">WhatsApp</p>
            <p className="mt-1 text-[15px] font-semibold text-ink">Chat on WhatsApp</p>
            <p className="mt-1 text-[13px] text-muted">Fast async scoping &amp; site links</p>
          </a>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <Clock className="h-4 w-4 text-muted" aria-hidden="true" />
              <Globe className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-[11.5px] uppercase tracking-wider text-faint">Timezone &amp; Coverage</p>
            <p className="mt-1 text-[15px] font-semibold text-ink">IST (UTC+5:30) · Global</p>
            <p className="mt-1 text-[13px] text-muted">Remote overlap with IN, UK/EU, US, SG &amp; UAE</p>
          </div>
        </section>

        <section aria-label="Interactive inquiry builder">
          <InquiryBuilder />
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href={SITE_META.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-control hover:bg-subtle"
          >
            <div className="flex items-center gap-3">
              <BrandMark id="upwork" size={20} />
              <div>
                <p className="text-[15px] font-semibold text-ink">Upwork Freelancer Profile</p>
                <p className="text-[13px] text-muted">Verified engineer profile &amp; project catalogs</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
          </a>

          <a
            href={SITE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-control hover:bg-subtle"
          >
            <div className="flex items-center gap-3">
              <BrandMark id="linkedin" size={20} />
              <div>
                <p className="text-[15px] font-semibold text-ink">LinkedIn (in/princejainai)</p>
                <p className="text-[13px] text-muted">Engineering roles &amp; direct messages</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
          </a>

          <a
            href="/solutions"
            onClick={(e) => go(e, "/solutions")}
            className="flex items-center justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-control hover:bg-subtle"
          >
            <div>
              <p className="text-[15px] font-semibold text-ink">Browse all {SOLUTIONS_DATA.length} service scopes</p>
              <p className="text-[13px] text-muted">Websites, mobile apps, marketing/SEO, creative, AI &amp; ERP</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          </a>
        </section>

        <section aria-labelledby="contact-faq-heading">
          <h2 id="contact-faq-heading" className="mb-4 text-[22px] font-semibold tracking-tight text-ink">
            Engagement &amp; Scoping FAQs
          </h2>
          <div className="space-y-3">
            {CONTACT_PAGE_DATA.faqs.map((faq) => (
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
