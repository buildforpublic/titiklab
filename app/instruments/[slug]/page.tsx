import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import KulintanganSoundboard from "@/components/KulintanganSoundboard";
import {
  getAllInstruments,
  getInstrument,
  type Instrument,
} from "@/lib/content";

function italicizeTerms(text: string, terms: string[] = []) {
  if (terms.length === 0) return text;
  const escaped = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const matcher = new RegExp(`(${escaped.join("|")})`, "gi");
  return text.split(matcher).map((part, index) =>
    terms.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <em key={`${part}-${index}`}>{part}</em>
    ) : (
      part
    ),
  );
}

export function generateStaticParams() {
  return getAllInstruments().map((instrument) => ({ slug: instrument.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const instrument = getInstrument(slug);
  if (!instrument) return { title: "Instrument not found" };
  return pageMeta({
    title: `${instrument.name}: Tagunggu' instrument`,
    description: instrument.description,
    path: `/instruments/${slug}`,
  });
}

function InstrumentContent({
  instrument,
  language,
}: {
  instrument: Instrument;
  language: "en" | "ms";
}) {
  function NoteGallery({ note }: { note: string }) {
    const gallery = instrument.noteGalleries?.find((item) => note.includes(item.noteIncludes));
    if (!gallery) return null;

    return (
      <details className="group mt-3 border-t border-[var(--color-border)] pt-3">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full bg-[var(--color-ocean-deep)] px-3 py-1.5 text-xs font-700 text-white transition hover:-translate-y-0.5 group-open:bg-[var(--color-ocean)]">
          <span aria-hidden="true">＋</span>
          {gallery.buttonLabel}
        </summary>
        <div className="mt-3 flex max-w-2xl flex-wrap gap-3">
          {gallery.images.map((image) => (
            <figure
              key={image.src}
              className={`w-full overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] p-2 ${
                image.orientation === "portrait" ? "max-w-[11rem]" : "max-w-[18rem]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                className="h-auto w-full rounded-md object-contain"
              />
              {image.caption && (
                <figcaption className="px-1 pb-1 pt-2 text-xs leading-5 text-[var(--color-ink-soft)]">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </details>
    );
  }

  return (
    <div className={`lang-${language}`}>
      <Link href="/instruments" className="text-sm text-[var(--color-ocean-deep)] hover:underline">
        {language === "ms" ? "← Semua instrumen" : "← All instruments"}
      </Link>

      <div className="mt-7 grid items-start gap-10 lg:grid-cols-[18rem_1fr]">
        <aside className="card-hard overflow-hidden p-5">
          {instrument.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={instrument.image}
              alt={instrument.name}
              className="aspect-square w-full rounded-full border border-[var(--color-border)] bg-[var(--color-sand)] object-contain p-5"
            />
          )}
          <p className="mt-5 text-xs font-700 uppercase tracking-[0.14em] text-[var(--color-brass)]">
            {instrument.role}
          </p>
        </aside>

        <article>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-700 text-[var(--color-ink)]">
            {instrument.name}
          </h1>
          {instrument.malayName && instrument.malayName !== instrument.name && (
            <p className="mt-1 italic text-[var(--color-ink-faint)]">{instrument.malayName}</p>
          )}
          <p className="mt-5 text-lg leading-8 text-[var(--color-ink-soft)]">
            {instrument.description}
          </p>

          <div className="mt-8 space-y-4">
            {instrument.detailedNotes?.map((note) => (
              <div key={`${note.text}-${note.source}`} className="rounded-xl border border-[var(--color-border)] bg-white/55 p-4 leading-7 text-[var(--color-ink-soft)]">
                <p>
                  {italicizeTerms(note.text, instrument.italicTerms)}{" "}
                  <span className="text-xs italic text-[var(--color-ink-faint)]">
                    ({note.source})
                  </span>
                </p>
                <NoteGallery note={note.text} />
              </div>
            ))}
            {instrument.noteGroups?.map((group) => (
              <section
                key={group.heading}
                className="rounded-xl border border-[var(--color-border)] bg-white/65 p-5 leading-7 text-[var(--color-ink-soft)]"
              >
                <h2 className="font-700 text-[var(--color-ink)]">{group.heading}</h2>
                <p className="mt-2">
                  {italicizeTerms(group.intro, instrument.italicTerms)}{" "}
                  {group.introSource && (
                    <span className="text-xs italic text-[var(--color-ink-faint)]">
                      ({group.introSource})
                    </span>
                  )}
                </p>
                <ol className="mt-4 space-y-4 pl-6 [list-style-type:decimal] marker:font-bold marker:text-[var(--color-brass)]">
                  {group.items.map((item) => (
                    <li key={item.text} className="pl-1">
                      {italicizeTerms(item.text, instrument.italicTerms)}{" "}
                      {item.source && (
                        <span className="text-xs italic text-[var(--color-ink-faint)]">
                          ({item.source})
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            {!instrument.detailedNotes && (
              <>
            {instrument.researchNotes?.map((note) => (
              <div key={note} className="rounded-xl border border-[var(--color-border)] bg-white/55 p-4 leading-7 text-[var(--color-ink-soft)]">
                <p>
                  {italicizeTerms(note, instrument.italicTerms)}{" "}
                  <span className="text-xs italic text-[var(--color-ink-faint)]">
                    {language === "ms" ? "(Kajian Cikgu Rosley)" : "(Cikgu Rosley’s research)"}
                  </span>
                </p>
                <NoteGallery note={note} />
              </div>
            ))}
            {instrument.interviewNotes?.map((note) => (
              <div key={note} className="rounded-xl border border-[var(--color-border)] bg-white/55 p-4 leading-7 text-[var(--color-ink-soft)]">
                <p>
                  {italicizeTerms(note, instrument.italicTerms)}{" "}
                  <span className="text-xs italic text-[var(--color-ink-faint)]">
                    {language === "ms" ? "(Pengasas TitikLab)" : "(TitikLab founder)"}
                  </span>
                </p>
                <NoteGallery note={note} />
              </div>
            ))}
              </>
            )}
          </div>

          {instrument.soundSamples && instrument.soundSamples.length > 0 && (
            <KulintanganSoundboard
              sounds={instrument.soundSamples}
              language={language}
              title={instrument.soundboardTitle}
              description={instrument.soundboardDescription}
            />
          )}
        </article>
      </div>
    </div>
  );
}

export default async function InstrumentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const instrument = getInstrument(slug);
  const malayInstrument = getInstrument(slug, "ms");
  if (!instrument || !malayInstrument) notFound();

  return (
    <Section>
      <InstrumentContent instrument={instrument} language="en" />
      <InstrumentContent instrument={malayInstrument} language="ms" />
    </Section>
  );
}
