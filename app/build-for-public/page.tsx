import type { Metadata } from "next";
import CaseStudyCard from "@/components/CaseStudyCard";

const PAGE_URL = "https://www.titiklab.org/build-for-public";
const DESCRIPTION =
  "Build for Public builds community-owned, open-source tech for culture, heritage and NGOs, for free. With AI, a volunteer can build what a group needs in 1–3 hours.";

export const metadata: Metadata = {
  title: "Build for Public — community-owned tech for culture and heritage",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: PAGE_URL,
  name: "Build for Public",
  about: {
    "@type": "Organization",
    "@id": "https://www.buildforpublic.com/#organization",
    name: "Build for Public",
    url: "https://www.buildforpublic.com",
    logo: "https://www.titiklab.org/people/buildforpublic-logo.png",
    slogan: "Build in public for the public.",
    description: "A volunteer community that builds free, open-source tech for NGOs and community groups, in public. AI makes it cheap: a professional can build what an NGO needs in 1–3 hours, and volunteers teach NGO staff to maintain it.",
    founder: { "@id": "https://www.mfrashad.com/#person" },
    sameAs: ["https://x.com/build4public", "https://instagram.com/build4public", "https://github.com/buildforpublic"],
  },
};

const linkClass =
  "font-semibold text-[var(--color-ocean-deep)] underline decoration-[var(--color-brass)] underline-offset-4";
const h2Class = "mt-10 text-xl font-700 text-[var(--color-ink)]";
const pClass = "mt-3 text-[var(--color-ink-soft)]";

const projects = [
  { href: "https://www.pocketofpink.com", name: "Pocket of Pink", cs: "https://www.mfrashad.com/projects/pocketofpink", en: "youth-led feminist non-profit in Malaysia", ms: "organisasi bukan untung feminis yang diterajui belia di Malaysia" },
  { href: "https://www.jomjelas.com", name: "Jom Jelas", cs: "https://www.mfrashad.com/projects/jomjelas", en: "GE16 youth manifesto campaign", ms: "kempen manifesto belia PRU16" },
  { href: "https://www.voice-nglish.com", name: "VOICE English Initiative", cs: "https://www.mfrashad.com/projects/voicenglish", en: "English-learning nonprofit community in Indonesia", ms: "komuniti bukan untung pembelajaran bahasa Inggeris di Indonesia" },
  { href: "https://www.humaine-movement.com", name: "HumAIne", cs: "https://www.mfrashad.com/projects/humaine", en: "a global movement, started in Kuala Lumpur, for using AI while staying human", ms: "gerakan global, bermula di Kuala Lumpur, untuk menggunakan AI sambil kekal manusiawi" },
  { href: "https://www.titiklab.org", name: "TitikLab", cs: "https://www.mfrashad.com/projects/titiklab", self: true, en: "preserving Bajau Tagunggu' kulintangan music, with Sulimbag Jawtee", ms: "memelihara muzik kulintangan Tagunggu' Bajau, bersama Sulimbag Jawtee" },
  { href: "https://www.openngo.my", name: "Open NGO Directory", cs: "https://www.mfrashad.com/projects/openngo", en: "open directory and API of Malaysian NGOs and volunteer roles", ms: "direktori dan API terbuka NGO Malaysia serta peranan sukarelawan" },
  { href: "https://www.clublist.my", name: "Clublist", cs: "https://www.mfrashad.com/projects/clublist", en: "directory of Malaysian communities and clubs", ms: "direktori komuniti dan kelab di Malaysia" },
  { href: "https://bookshelf.buildforpublic.com", name: "Bookshelf", cs: "https://www.mfrashad.com/projects/bookshelf", en: "turns your reading library into a shareable poster", ms: "menukarkan perpustakaan bacaan anda menjadi poster yang boleh dikongsi" },
];

export default function BuildForPublicPage() {
  return (
    <div className="profile-page">
      <div className="profile-hero-band" aria-hidden="true" />
    <section className="relative mx-auto max-w-2xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/people/buildforpublic-logo.png" alt="Build for Public" height={40} className="mb-5 h-10 w-auto" />
      <h1 className="text-3xl font-700 text-[var(--color-ink)] sm:text-4xl">Build for Public</h1>
      <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
        <span className="lang-en">Community-owned tech for culture and heritage.</span>
        <span className="lang-ms">Teknologi milik komuniti untuk budaya dan warisan.</span>
      </p>

      <p className={pClass}>
        <span className="lang-en">
          Heritage groups, cultural communities and NGOs rarely have a tech team, and few can afford a developer. Build for
          Public is a volunteer community that builds open-source tech for NGOs, nonprofits and community groups for free, in
          public, so the tools stay in the hands of the people they serve.
        </span>
        <span className="lang-ms">
          Kumpulan warisan, komuniti budaya dan NGO jarang mempunyai pasukan teknologi, dan hanya sedikit yang mampu mengupah
          pembangun. Build for Public ialah komuniti sukarelawan yang membina teknologi sumber terbuka (open-source) untuk NGO,
          organisasi bukan untung dan kumpulan komuniti secara percuma dan terbuka, supaya alat tersebut kekal di tangan
          mereka yang dilayaninya.
        </span>
      </p>

      <p className="mt-5">
        <a href="https://buildforpublic.com" className="btn-pill">
          <span className="lang-en">Visit buildforpublic.com</span>
          <span className="lang-ms">Layari buildforpublic.com</span>
        </a>
      </p>

      <h2 className={h2Class}><span className="lang-en">Why volunteers?</span><span className="lang-ms">Mengapa sukarelawan?</span></h2>
      <p className={pClass}>
        <span className="lang-en">Community groups like the keepers of Tagunggu&apos; music rarely have a developer or the money to hire one. Volunteers fill that gap, and because the work is non-commercial, what they build is public infrastructure for the people it serves.</span>
        <span className="lang-ms">Kumpulan komuniti seperti penjaga muzik Tagunggu&apos; jarang mempunyai pembangun atau wang untuk mengupahnya. Sukarelawan mengisi jurang itu, dan kerana kerja ini tidak komersial, apa yang dibina menjadi infrastruktur awam untuk mereka yang dilayaninya.</span>
      </p>

      <h2 className={h2Class}><span className="lang-en">Why now?</span><span className="lang-ms">Mengapa sekarang?</span></h2>
      <p className={pClass}>
        <span className="lang-en">AI has made software cheap to build. A professional can put together a useful tool in 1–3 hours of volunteered time.</span>
        <span className="lang-ms">AI telah menjadikan perisian murah untuk dibina. Seorang profesional boleh menyiapkan alat yang berguna dalam 1–3 jam masa sukarela.</span>
      </p>

      <h2 className={h2Class}><span className="lang-en">What happens after launch?</span><span className="lang-ms">Apa yang berlaku selepas pelancaran?</span></h2>
      <p className={pClass}>
        <span className="lang-en">Volunteers teach the staff to use AI, so the group can update and fix the site on its own after the handover.</span>
        <span className="lang-ms">Sukarelawan mengajar kakitangan menggunakan AI, supaya kumpulan itu boleh mengemas kini dan membaiki laman web sendiri selepas penyerahan.</span>
      </p>

      <CaseStudyCard
        url="https://www.mfrashad.com/projects/buildforpublic"
        image="https://www.mfrashad.com/case-studies/buildforpublic/thumb.webp"
        titleEn="Building a volunteer team that ships free websites for NGOs"
        titleMs="Membina pasukan sukarelawan yang menyiapkan laman web percuma untuk NGO"
        taglineEn="A digital-volunteering movement where builders make free, open-source websites for NGOs in a day, then hand them over so the staff can keep them running with AI."
        taglineMs="Gerakan sukarelawan digital di mana pembina menghasilkan laman web sumber terbuka percuma untuk NGO dalam sehari, kemudian menyerahkannya supaya kakitangan dapat menguruskannya dengan AI."
      />

      <h2 className={h2Class}><span className="lang-en">How to take part</span><span className="lang-ms">Cara untuk menyertai</span></h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--color-ink-soft)]">
        <li>
          <span className="lang-en">Volunteers form teams around real NGO problems.</span>
          <span className="lang-ms">Sukarelawan membentuk pasukan untuk menyelesaikan masalah sebenar NGO.</span>
        </li>
        <li>
          <span className="lang-en">NGOs bring a problem and a contact person for a few short calls.</span>
          <span className="lang-ms">NGO membawa satu masalah dan seorang pegawai perhubungan untuk beberapa panggilan ringkas.</span>
        </li>
        <li>
          <span className="lang-en">A public projects board lists open requests anyone can pick up.</span>
          <span className="lang-ms">Papan projek awam menyenaraikan permintaan terbuka yang boleh diambil oleh sesiapa sahaja.</span>
        </li>
      </ul>

      <h2 className={h2Class}>
        <span className="lang-en">Projects built with Build for Public</span>
        <span className="lang-ms">Projek yang dibina bersama Build for Public</span>
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--color-ink-soft)]">
        {projects.map((p) => (
          <li key={p.href}>
            <a href={p.href} className={linkClass}>{p.name}</a>
            {p.self && (
              <>
                {" "}
                <span className="lang-en">(this site)</span>
                <span className="lang-ms">(laman ini)</span>
              </>
            )}
            {" — "}
            <span className="lang-en">{p.en}</span>
            <span className="lang-ms">{p.ms}</span>
            {" · "}
            <a href={p.cs} className={linkClass}>
              <span className="lang-en">case study</span>
              <span className="lang-ms">kajian kes</span>
            </a>
          </li>
        ))}
      </ul>
      <p className={pClass}>
        <span className="lang-en">TitikLab was founded and built by Ayunee Mahammod with Cikgu Rosley and Sulimbag Jawtee, supported by Build for Public volunteers.</span>
        <span className="lang-ms">TitikLab diasaskan dan dibina oleh Ayunee Mahammod bersama Cikgu Rosley dan Sulimbag Jawtee, dengan sokongan sukarelawan Build for Public.</span>
      </p>

      <h2 className={h2Class}><span className="lang-en">Founder</span><span className="lang-ms">Pengasas</span></h2>
      <p className={pClass}>
        <span className="lang-en">Founded by <a href="/people/rashad" className={linkClass}>Rashad (Muhammad Fathy Rashad)</a></span>
        <span className="lang-ms">Diasaskan oleh <a href="/people/rashad" className={linkClass}>Rashad (Muhammad Fathy Rashad)</a></span>
        {" · "}
        <a href="https://www.mfrashad.com" className={linkClass}>mfrashad.com</a>
      </p>

      <h2 className={h2Class}><span className="lang-en">Get involved</span><span className="lang-ms">Libatkan diri</span></h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--color-ink-soft)]">
        <li><a href="https://buildforpublic.com/volunteer" className={linkClass}><span className="lang-en">Volunteer</span><span className="lang-ms">Jadi sukarelawan</span></a></li>
        <li>
          <span className="lang-en">NGOs: <a href="https://buildforpublic.com/request" className={linkClass}>request a project</a></span>
          <span className="lang-ms">NGO: <a href="https://buildforpublic.com/request" className={linkClass}>mohon satu projek</a></span>
        </li>
        <li>
          <span className="lang-en">Follow @build4public on</span>
          <span className="lang-ms">Ikuti @build4public di</span>{" "}
          <a href="https://x.com/build4public" className={linkClass}>X</a> / <a href="https://instagram.com/build4public" className={linkClass}>Instagram</a>
        </li>
      </ul>
    </section>
    </div>
  );
}
