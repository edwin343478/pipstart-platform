import { notFound } from "next/navigation";

import { createDynamicMetadata } from "../../../../lib/seo";
import { SmcLesson } from "../smc-pages";
import { smcRouting } from "../smc-routing";

// Published curriculum resolvers below remain the authority for valid routes.
export const dynamicParams = true;

export function generateStaticParams() {
  return smcRouting.levelParams();
}

type SmcLevelPageProps = { params: Promise<{ level: string }> };

export async function generateMetadata({ params }: SmcLevelPageProps) {
  const { level } = await params;
  const route = smcRouting.levelPageContext(level);
  if (!route) return {};
  return createDynamicMetadata({
    path: route.lesson.href,
    title: route.lesson.seoTitle,
    description: route.lesson.seoDescription,
  });
}

export default async function SmcLevelPage({ params }: SmcLevelPageProps) {
  const { level } = await params;
  const route = smcRouting.levelPageContext(level);
  if (!route) notFound();
  return <SmcLesson context={route} lesson={route.lesson} />;
}
