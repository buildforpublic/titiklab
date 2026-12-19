type CaseStudyCardProps = {
  url: string;
  image: string;
  titleEn: string;
  titleMs: string;
  taglineEn: string;
  taglineMs: string;
  className?: string;
};

/** Quiet preview card linking to a case study on mfrashad.com. The whole card is one link. */
export default function CaseStudyCard({ url, image, titleEn, titleMs, taglineEn, taglineMs, className = "mt-8" }: CaseStudyCardProps) {
  return (
    <a
      href={url}
      className={`${className} block overflow-hidden rounded-xl border border-[var(--color-border-subtle)] bg-white/60 no-underline transition-colors hover:bg-white`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={titleEn} width={1200} height={750} loading="lazy" className="block h-auto w-full" />
      <span className="block p-4">
        <span className="block text-xs font-600 uppercase tracking-wide text-[var(--color-ink-soft)]">
          <span className="lang-en">Case study</span>
          <span className="lang-ms">Kajian kes</span>
        </span>
        <strong className="mt-1 block text-lg text-[var(--color-ink)]">
          <span className="lang-en">{titleEn}</span>
          <span className="lang-ms">{titleMs}</span>
        </strong>
        <span className="mt-2 block text-sm text-[var(--color-ink-soft)]">
          <span className="lang-en">{taglineEn}</span>
          <span className="lang-ms">{taglineMs}</span>
        </span>
        <span className="mt-3 block text-sm font-600 text-[var(--color-ocean-deep)]">
          <span className="lang-en">Read the case study on mfrashad.com →</span>
          <span className="lang-ms">Baca kajian kes di mfrashad.com →</span>
        </span>
      </span>
    </a>
  );
}
