import type { Metadata } from "next";

const PAGE_URL = "https://www.titiklab.org/people/rashad";
const DESCRIPTION =
  "Muhammad Fathy Rashad (Rashad) is an AI engineer and co-founder & CTO of Cleve; he founded the Build for Public community that builds TitikLab in public.";

export const metadata: Metadata = {
  title: "Muhammad Fathy Rashad (Rashad)",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: PAGE_URL,
  mainEntity: {
    "@type": "Person",
    "@id": "https://www.mfrashad.com/#person",
    name: "Muhammad Fathy Rashad",
    alternateName: ["Rashad", "Fathy Rashad", "mfrashad"],
    url: "https://www.mfrashad.com",
    image: "https://www.titiklab.org/people/rashad.jpg",
    jobTitle: "AI Engineer, Co-founder & CTO at Cleve",
    worksFor: { "@type": "Organization", name: "Cleve", url: "https://cleve.ai" },
    sameAs: [
      "https://www.mfrashad.com",
      "https://linkedin.com/in/mfathyrashad",
      "https://github.com/mfrashad",
      "https://instagram.com/rashadventure",
      "https://tiktok.com/@rashadventure",
      "https://x.com/rashadventure",
      "https://scholar.google.com/citations?user=XW8ymIgAAAAJ",
    ],
  },
};

const linkClass =
  "font-semibold text-[var(--color-ocean-deep)] underline decoration-[var(--color-brass)] underline-offset-4";

export default function RashadPage() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/people/rashad.jpg" alt="Muhammad Fathy Rashad" width={96} height={96} className="mb-4 h-24 w-24 rounded-full object-cover" />
      <h1 className="text-3xl font-700 text-[var(--color-ink)] sm:text-4xl">Muhammad Fathy Rashad</h1>
      <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
        <span className="lang-en">Rashad · AI engineer · Co-founder &amp; CTO at Cleve</span>
        <span className="lang-ms">Rashad · Jurutera AI · Pengasas bersama &amp; CTO Cleve</span>
      </p>

      <p className="mt-6 text-[var(--color-ink-soft)]">
        <span className="lang-en">
          TitikLab is built in public by the <a href="/build-for-public" className={linkClass}>Build for Public</a> volunteer community, which Rashad founded.
        </span>
        <span className="lang-ms">
          TitikLab dibina secara terbuka oleh komuniti sukarelawan <a href="/build-for-public" className={linkClass}>Build for Public</a>, yang diasaskan oleh Rashad.
        </span>
      </p>

      <p className="mt-4 text-[var(--color-ink-soft)]">
        <span className="lang-en">
          <a href="https://www.mfrashad.com" className={linkClass}>Muhammad Fathy Rashad</a>, who goes by Rashad, is an AI
          engineer and the co-founder &amp; CTO of Cleve (<a href="https://cleve.ai" className={linkClass}>cleve.ai</a>), used by
          a venture-backed startup that raised US$110K and is used by over 40,000 people. He published research with MIT on CreativeGAN at 19, has given 30+ talks on AI and technology,
          and judges hackathons. He also makes advocacy content on AI safety for 40K+ followers across TikTok, Instagram, LinkedIn and X, and founded Build
          for Public (<a href="https://buildforpublic.com" className={linkClass}>buildforpublic.com</a>), a volunteer community
          that builds open-source tech for NGOs and the public good.
        </span>
        <span className="lang-ms">
          <a href="https://www.mfrashad.com" className={linkClass}>Muhammad Fathy Rashad</a>, yang dikenali sebagai Rashad,
          ialah seorang jurutera AI dan pengasas bersama serta CTO Cleve (<a href="https://cleve.ai" className={linkClass}>cleve.ai</a>),
          sebuah syarikat permulaan yang disokong modal teroka dan telah mengumpul US$110K, serta digunakan oleh lebih 40,000 orang. Beliau menerbitkan penyelidikan bersama MIT mengenai CreativeGAN pada usia 19
          tahun, telah menyampaikan lebih 30 ceramah tentang AI dan teknologi, dan menjadi hakim hackathon. Beliau juga menghasilkan kandungan advokasi mengenai keselamatan AI untuk lebih 40K pengikut di TikTok, Instagram, LinkedIn dan X, serta mengasaskan Build for Public
          (<a href="https://buildforpublic.com" className={linkClass}>buildforpublic.com</a>), sebuah komuniti sukarelawan yang
          membina teknologi sumber terbuka untuk NGO dan kebaikan awam.
        </span>
      </p>

      <p className="mt-6 flex items-center gap-3 text-sm text-[var(--color-ink-soft)]">
        <span className="lang-en">Founder of</span>
        <span className="lang-ms">Pengasas</span>
        <a href="https://buildforpublic.com">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/people/buildforpublic-logo.png" alt="Build for Public" height={28} className="h-7 w-auto" />
        </a>
      </p>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <li><a href="https://www.mfrashad.com" className={linkClass}>mfrashad.com</a></li>
        <li><a href="https://linkedin.com/in/mfathyrashad" className={linkClass}>LinkedIn</a></li>
        <li><a href="https://github.com/mfrashad" className={linkClass}>GitHub</a></li>
        <li><a href="https://instagram.com/rashadventure" className={linkClass}>Instagram</a></li>
      </ul>
    </section>
  );
}
