import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import ScreenHeader from "@/components/shell/ScreenHeader";
import SectionLayout from "@/components/misc/SectionLayout";
import CircleMatch from "@/components/misc/CircleMatch";
import StartupLaunch from "@/components/misc/StartupLaunch";
import MindNutrients from "@/components/misc/MindNutrients";
import ImpactBrand from "@/components/misc/ImpactBrand";
import { MISC_SECTIONS } from "@/lib/routes";
import { CIRCLE_MATCH, STARTUP_LAUNCH, MIND_NUTRIENTS, IMPACT_BRAND } from "@/lib/content";

// All params are known at build time (generateStaticParams), so blocking on them is fine.
export const instant = false;

export function generateStaticParams() {
  return MISC_SECTIONS.map((s) => ({ slug: s.slug }));
}

const SECTIONS: Record<string, { title: string; line: string; Body: ComponentType }> = {
  "circle-match": { title: CIRCLE_MATCH.title, line: "Three questions. One circle that fits.", Body: CircleMatch },
  "startup-launch": { title: STARTUP_LAUNCH.title, line: STARTUP_LAUNCH.line, Body: StartupLaunch },
  "mind-nutrients": { title: MIND_NUTRIENTS.title, line: MIND_NUTRIENTS.line, Body: MindNutrients },
  "impact-brand": { title: IMPACT_BRAND.title, line: IMPACT_BRAND.line, Body: ImpactBrand },
};

export default async function MiscSection({ params }: PageProps<"/misc/[slug]">) {
  const { slug } = await params;
  const idx = MISC_SECTIONS.findIndex((x) => x.slug === slug);
  const sec = SECTIONS[slug];
  if (idx < 0 || !sec) notFound();
  return (
    <>
      <ScreenHeader eyebrow={`MORE / ${String(idx + 1).padStart(2, "0")}`} />
      <SectionLayout title={sec.title} line={sec.line}>
        <sec.Body />
      </SectionLayout>
    </>
  );
}
