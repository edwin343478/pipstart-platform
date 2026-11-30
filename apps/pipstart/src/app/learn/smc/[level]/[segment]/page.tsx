import { notFound } from "next/navigation";

import {
  quizItemMetadata,
  curriculumItemMetadata,
} from "../../../../../lib/path-level-routing";
import { createDynamicMetadata } from "../../../../../lib/seo";
import { SmcCurriculumPage, SmcLesson, smcQuizPage } from "../../smc-pages";
import { smcRouting } from "../../smc-routing";

// Published curriculum resolvers below remain the authority for valid routes.
export const dynamicParams = true;

export function generateStaticParams() {
  return smcRouting.segmentParams();
}

type SmcSegmentPageProps = {
  params: Promise<{ level: string; segment: string }>;
};

export async function generateMetadata({ params }: SmcSegmentPageProps) {
  const { level, segment } = await params;
  const route = smcRouting.resolveSegment(level, segment);
  if (!route) return {};
  if (route.kind === "quiz")
    return quizItemMetadata(
      `/learn/smc/${route.level.id}/quiz`,
      route.quizTarget!.label,
      route.module,
    );
  if (route.kind === "lesson")
    return createDynamicMetadata({
      path: route.lesson.href,
      title: route.lesson.seoTitle,
      description: route.lesson.seoDescription,
    });
  return curriculumItemMetadata(route.course);
}

export default async function SmcSegmentPage({ params }: SmcSegmentPageProps) {
  const { level, segment } = await params;
  const route = smcRouting.resolveSegment(level, segment);
  if (!route) notFound();
  if (route.kind === "quiz") {
    const found = smcRouting.levelQuiz(route.level.id);
    if (!found) notFound();
    return smcQuizPage(found.quiz.id);
  }
  if (route.kind === "lesson")
    return <SmcLesson context={route} lesson={route.lesson} />;
  return <SmcCurriculumPage course={route.course} level={route.level} />;
}
