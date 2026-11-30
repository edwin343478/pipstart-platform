import "server-only";

import { notFound } from "next/navigation";

import { CurriculumPage } from "../../../components/curriculum-page";
import { LessonPage } from "../../../components/lesson-page";
import type { PublishedLesson } from "../../../content/lesson-registry";
import { toPublicAssessment } from "../../../lib/assessment";
import { getCurrentPublishedAssessment } from "../../../lib/assessment-registry";
import type {
  CurriculumCourse,
  CurriculumLevel,
  CurriculumModule,
} from "../../../lib/curriculum";
import { getLearningPath } from "../../../lib/curriculum";
import { getLearningQuizClientContext } from "../../../lib/learning-quiz-context";
import type { PathLevelRouteContext } from "../../../lib/path-level-routing";
import { ForexFoundationsQuiz } from "../forex/level-1/quiz/quiz-client";

export function SmcLesson({
  context,
  lesson,
}: {
  context: PathLevelRouteContext;
  lesson: PublishedLesson;
}) {
  return (
    <LessonPage
      path="smc"
      lesson={lesson}
      lessons={context.lessons}
      contextHref={context.course.href}
      contextTitle={context.contextTitle}
      progressKey={context.progressKey}
      quizTarget={context.quizTarget}
    />
  );
}

export function SmcCurriculumPage({
  course,
  level,
  module,
}: {
  course: CurriculumCourse;
  level: CurriculumLevel;
  module?: CurriculumModule;
}) {
  const learningPath = getLearningPath("smc");
  if (!learningPath) notFound();
  return module ? (
    <CurriculumPage
      course={course}
      kind="module"
      learningPath={learningPath}
      level={level}
      module={module}
    />
  ) : (
    <CurriculumPage
      course={course}
      kind="course"
      learningPath={learningPath}
      level={level}
    />
  );
}

/** The shared quiz page, with SMC progress and labels. */
export function smcQuizPage(assessmentId: string) {
  const assessment = getCurrentPublishedAssessment(assessmentId);
  const context =
    assessment &&
    assessment.learningPath === "smc" &&
    getLearningQuizClientContext(
      "smc",
      assessment.courseId,
      assessment.moduleId,
    );
  if (!assessment || !context) notFound();
  return (
    <ForexFoundationsQuiz
      assessment={toPublicAssessment(assessment)}
      context={context}
    />
  );
}
