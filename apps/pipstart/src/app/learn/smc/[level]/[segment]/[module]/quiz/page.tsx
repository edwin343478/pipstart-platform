import { notFound } from "next/navigation";

import { quizItemMetadata } from "../../../../../../../lib/path-level-routing";
import { smcQuizPage } from "../../../../smc-pages";
import { smcRouting } from "../../../../smc-routing";

// A quiz added under its module; modules without one return not found.
export const dynamicParams = true;

export function generateStaticParams() {
  return smcRouting.moduleQuizParams();
}

type SmcModuleQuizPageProps = {
  params: Promise<{ level: string; module: string; segment: string }>;
};

export async function generateMetadata({ params }: SmcModuleQuizPageProps) {
  const { level, module, segment } = await params;
  const route = smcRouting.resolveModuleQuiz(level, segment, module);
  if (!route) return {};
  return quizItemMetadata(route.quiz.href, route.quiz.title, route.module);
}

export default async function SmcModuleQuizPage({
  params,
}: SmcModuleQuizPageProps) {
  const { level, module, segment } = await params;
  const route = smcRouting.resolveModuleQuiz(level, segment, module);
  if (!route) notFound();
  return smcQuizPage(route.quiz.id);
}
