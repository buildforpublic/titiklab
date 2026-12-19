import type { Metadata } from "next";

const PAGE_URL = "https://www.titiklab.org/build-for-public";
const DESCRIPTION = "Build for Public is a volunteer community that builds open-source tech for the public good.";

export const metadata: Metadata = {
  title: "Build for Public — open-source tech for NGOs",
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
    description: "A volunteer community that builds open-source tech for NGOs and the public good.",
    founder: { "@id": "https://www.mfrashad.com/#person" },
    sameAs: ["https://x.com/build4public", "https://instagram.com/build4public", "https://github.com/buildforpublic"],
  },
};

const linkClass =
  "font-semibold text-[var(--color-ocean-deep)] underline decoration-[var(--color-brass)] underline-offset-4";
const h2Class = "mt-10 text-xl font-700 text-[var(--color-ink)]";
const pClass = "mt-3 text-[var(--color-ink-soft)]";

const projects = [
  { href: "https://www.openngo.my", name: "Open NGO Directory", en: "directory of Malaysian NGOs and volunteer roles with an open API", ms: "direktori NGO Malaysia dan peranan sukarelawan dengan API terbuka" },
  { href: "https://bookshelf.buildforpublic.com", name: "Bookshelf", en: "turns your reading library into a shareable poster", ms: "menukarkan perpustakaan bacaan anda menjadi poster yang boleh dikongsi" },
  { href: "https://www.pocketofpink.com", name: "Pocket of Pink", en: "website for a youth-led feminist non-profit", ms: "laman web untuk sebuah organisasi bukan untung feminis yang diterajui belia" },
  { href: "https://www.titiklab.org", name: "TitikLab", self: true, en: "preserving Bajau Tagunggu' kulintangan music", ms: "memelihara muzik kulintangan Tagunggu' Bajau" },
  { href: "https://www.jomjelas.com", name: "Jom Jelas", en: "GE16 youth manifesto campaign site", ms: "laman kempen manifesto belia PRU16" },
  { href: "https://www.clublist.my", name: "Clublist", en: "directory of Malaysian communities and clubs", ms: "direktori komuniti dan kelab di Malaysia" },
  { href: "https://www.voice-nglish.com", name: "VOICE English Initiative", en: "English-learning community in Indonesia", ms: "komuniti pembelajaran bahasa Inggeris di Indonesia" },
];

export default function BuildForPublicPage() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/people/buildforpublic-logo.png" alt="Build for Public" height={40} className="mb-5 h-10 w-auto" />
      <h1 className="text-3xl font-700 text-[var(--color-ink)] sm:text-4xl">Build for Public</h1>
      <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
        <span className="lang-en">Build in public for the public.</span>
        <span className="lang-ms">Bina secara terbuka untuk kebaikan awam.</span>
      </p>

      <p className={pClass}>
        <span className="lang-en">
          Build for Public is a volunteer community that builds open-source tech for the public good. It connects volunteer
          builders (developers, designers, students and advocates) with NGOs, nonprofits and community groups that need
          software but can&apos;t afford to commission it. Projects are free and built in public, and the code stays open.
        </span>
        <span className="lang-ms">
          Build for Public ialah komuniti sukarelawan yang membina teknologi sumber terbuka (open-source) untuk kebaikan awam.
          Komuniti ini menghubungkan pembina sukarelawan (pembangun, pereka, pelajar dan aktivis) dengan NGO, organisasi bukan
          untung dan kumpulan komuniti yang memerlukan perisian tetapi tidak mampu menempahnya. Projek adalah percuma dan
          dibina secara terbuka, dan kodnya kekal terbuka.
        </span>
      </p>

      <p className="mt-5">
        <a href="https://buildforpublic.com" className="btn-pill">
          <span className="lang-en">Visit buildforpublic.com</span>
          <span className="lang-ms">Layari buildforpublic.com</span>
        </a>
      </p>

      <h2 className={h2Class}><span className="lang-en">Why</span><span className="lang-ms">Mengapa</span></h2>
      <p className={pClass}>
        <span className="lang-en">
          Most technology, AI included, is built to capture attention and maximise profit. Build for Public is part of a
          parallel ecosystem that runs on non-commercial incentives, so the tools communities need get built too.
        </span>
        <span className="lang-ms">
          Kebanyakan teknologi, termasuk AI, dibina untuk menarik perhatian dan memaksimumkan keuntungan. Build for Public
          ialah sebahagian daripada ekosistem selari yang digerakkan oleh insentif bukan komersial, supaya alat yang
          diperlukan oleh komuniti turut dibina.
        </span>
      </p>

      <h2 className={h2Class}><span className="lang-en">How it works</span><span className="lang-ms">Cara ia berfungsi</span></h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--color-ink-soft)]">
        <li>
          <span className="lang-en">Volunteer builders form teams and take on real NGO problems.</span>
          <span className="lang-ms">Pembina sukarelawan membentuk pasukan dan menyelesaikan masalah sebenar NGO.</span>
        </li>
        <li>
          <span className="lang-en">NGOs bring a problem and a point of contact for a few short review calls; the tool is free and open source.</span>
          <span className="lang-ms">NGO membawa satu masalah dan seorang pegawai perhubungan untuk beberapa panggilan semakan ringkas; alat ini percuma dan sumber terbuka.</span>
        </li>
        <li>
          <span className="lang-en">A public projects board lists open NGO requests and ideas anyone can pick up.</span>
          <span className="lang-ms">Papan projek awam menyenaraikan permintaan NGO dan idea terbuka yang boleh diambil oleh sesiapa sahaja.</span>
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
          </li>
        ))}
      </ul>
      <p className={pClass}>
        <span className="lang-en">TitikLab is built in public by Build for Public volunteers with Cikgu Rosley and Sulimbag Jawtee.</span>
        <span className="lang-ms">TitikLab dibina secara terbuka oleh sukarelawan Build for Public bersama Cikgu Rosley dan Sulimbag Jawtee.</span>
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
  );
}
