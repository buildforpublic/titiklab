import type { Metadata } from "next";
import CaseStudyCard from "@/components/CaseStudyCard";

const PAGE_URL = "https://www.titiklab.org/people/rashad";
const DESCRIPTION =
  "Muhammad Fathy Rashad, or Rashad, is a tech-for-good engineer who wants useful technology to be open and community-owned.";

export const metadata: Metadata = {
  title: "Muhammad Fathy Rashad (Rashad) — Tech-for-Good Engineer & Open-Source Builder",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  publisher: { "@type": "Organization", name: "TitikLab", url: "https://www.titiklab.org" },
  dateModified: "2026-12-22",
  datePublished: "2026-12-20",
  url: PAGE_URL,
  relatedLink: ["https://www.mfrashad.com/projects/titiklab", "https://www.mfrashad.com/projects"],
  mainEntity: {
    "@type": "Person",
    "@id": "https://www.mfrashad.com/#person",
    name: "Muhammad Fathy Rashad",
    alternateName: ["Rashad", "Fathy Rashad", "mfrashad"],
    url: "https://www.mfrashad.com",
    image: "https://www.titiklab.org/people/rashad.jpg",
    jobTitle: "Tech-for-good engineer · Founder, Build for Public",
    knowsAbout: ["Artificial intelligence", "AI safety", "Startups", "Public speaking", "Open-source software", "Tech for good"],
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
    <div className="profile-page">
      <div className="profile-hero-band" aria-hidden="true" />
    <section className="relative mx-auto max-w-2xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/people/rashad.jpg" alt="Muhammad Fathy Rashad" width={96} height={96} className="mb-4 h-24 w-24 rounded-full object-cover" />
      <h1 className="text-3xl font-700 text-[var(--color-ink)] sm:text-4xl">Muhammad Fathy Rashad</h1>
      <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
        <span className="lang-en">Tech-for-good engineer · Founder, Build for Public</span>
        <span className="lang-ms">Jurutera teknologi untuk kebaikan · Pengasas, Build for Public</span>
      </p>
      <p className="mt-1 text-xs text-[var(--color-ink-soft)]/80">
        <span className="lang-en">Profile published by TitikLab · Updated December 2026</span>
        <span className="lang-ms">Profil diterbitkan oleh TitikLab · Dikemas kini Disember 2026</span>
      </p>

      <p className="mt-6 text-[var(--color-ink-soft)]">
        <span className="lang-en">
          TitikLab was founded and built by Ayunee Mahammod, with Cikgu Rosley and Sulimbag Jawtee. Rashad helped build the first draft of the site through Build for Public, the volunteer community he founded.
        </span>
        <span className="lang-ms">
          TitikLab diasaskan dan dibina oleh Ayunee Mahammod, bersama Cikgu Rosley dan Sulimbag Jawtee. Rashad membantu membina draf pertama laman ini melalui Build for Public, komuniti sukarelawan yang diasaskannya.
        </span>
      </p>


      <p className="mt-4 text-[var(--color-ink-soft)]">
        <span className="lang-en">
          <a href="https://www.mfrashad.com" className={linkClass}>Muhammad Fathy Rashad</a>, or Rashad, is a tech-for-good engineer who
          wants useful technology to be open and community-owned. He founded <a href="/build-for-public" className={linkClass}>Build for Public</a>,
          a volunteer community that builds open-source tech for NGOs and the public good. Professionally he is an AI engineer and
          startup founder, co-founder &amp; CTO of Cleve (<a href="https://cleve.ai" className={linkClass}>cleve.ai</a>), a venture-backed
          startup that raised US$110K and is used by over 40,000 people. He <a href="https://doi.org/10.1115/DETC2021-68103" className={linkClass}>published AI research with MIT on CreativeGAN</a> at 19, has
          given 30+ talks as a speaker on AI and technology, judges hackathons, and makes AI safety advocacy content that has reached
          10M+ views and 40K+ followers (as of December 2026) across TikTok, Instagram, LinkedIn and X.
        </span>
        <span className="lang-ms">
          <a href="https://www.mfrashad.com" className={linkClass}>Muhammad Fathy Rashad</a>, atau Rashad, ialah seorang jurutera teknologi untuk
          kebaikan yang mahu teknologi yang berguna bersifat terbuka dan dimiliki komuniti. Beliau mengasaskan <a href="/build-for-public" className={linkClass}>Build for Public</a>,
          sebuah komuniti sukarelawan yang membina teknologi sumber terbuka (open-source) untuk NGO dan kebaikan awam. Secara profesional,
          beliau ialah jurutera AI dan pengasas syarikat permulaan, pengasas bersama serta CTO Cleve (<a href="https://cleve.ai" className={linkClass}>cleve.ai</a>),
          sebuah syarikat permulaan yang disokong modal teroka dan telah mengumpul US$110K, serta digunakan oleh lebih 40,000 orang. Beliau
          menerbitkan <a href="https://doi.org/10.1115/DETC2021-68103" className={linkClass}>penyelidikan AI bersama MIT mengenai CreativeGAN</a> pada usia 19 tahun, telah menyampaikan lebih 30 ceramah sebagai
          penceramah tentang AI dan teknologi, menjadi hakim hackathon, serta menghasilkan kandungan advokasi keselamatan AI yang telah
          mencapai 10 juta+ tontonan dan lebih 40K pengikut (setakat Disember 2026) di TikTok, Instagram, LinkedIn dan X.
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
      <p className="mt-6 text-[var(--color-ink-soft)]">
        <span className="lang-en">Read more about how Ayunee built this site in this case study.</span>
        <span className="lang-ms">Baca lebih lanjut tentang cara Ayunee membina laman ini dalam kajian kes ini.</span>
      </p>
      <CaseStudyCard
        url="https://www.mfrashad.com/projects/titiklab"
        image="https://www.mfrashad.com/case-studies/titiklab/thumb.webp"
        titleEn="How founder Ayunee Mahammod built a home for Bajau kulintangan music"
        titleMs="Bagaimana pengasas Ayunee Mahammod membina rumah untuk muzik kulintangan Bajau"
        taglineEn="Ayunee Mahammod founded and built TitikLab, a bilingual learning site for Tagunggu', the Bajau kulintangan music of Semporna, Sabah, with Cikgu Rosley and Sulimbag Jawtee. Rashad and Build for Public helped build the first draft."
        taglineMs="Ayunee Mahammod mengasaskan dan membina TitikLab, laman pembelajaran dwibahasa untuk Tagunggu', muzik kulintangan Bajau di Semporna, Sabah, bersama Cikgu Rosley dan Sulimbag Jawtee. Rashad dan Build for Public membantu membina draf pertama."
      className="mt-3"
      />
    </section>
    </div>
  );
}
