import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PerasmianExperience from "@/components/PerasmianExperience";

export const metadata: Metadata = pageMeta({
  title: "Perasmian Digital",
  description:
    "Pengalaman perasmian digital interaktif TitikLab.",
  path: "/perasmian",
});

export default function PerasmianPage() {
  return <PerasmianExperience />;
}
