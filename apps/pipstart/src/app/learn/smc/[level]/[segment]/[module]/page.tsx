import { notFound } from "next/navigation";

import { curriculumItemMetadata } from "../../../../../../lib/path-level-routing";
import { SmcCurriculumPage } from "../../../smc-pages";
import { smcRouting } from "../../../smc-routing";

// Published curriculum resolvers below remain the authority for valid routes.
export const dynamicParams = true;

export function generateStaticParams() {
  return smcRouting.moduleParams();
}

type SmcModulePageProps = {
  params: Promise<{ level: string; module: string; segment: string }>;
};

export async function generateMetadata({ params }: SmcModulePageProps) {
  const { level, module, segment } = await params;
  const route = smcRouting.resolveModule(level, segment, module);
  if (!route) return {};
  return curriculumItemMetadata(route.module);
}

export default async function SmcModulePage({ params }: SmcModulePageProps) {
  const { level, module, segment } = await params;
  const route = smcRouting.resolveModule(level, segment, module);
  if (!route) notFound();
  return (
    <SmcCurriculumPage
      course={route.course}
      level={route.level}
      module={route.module}
    />
  );
}
