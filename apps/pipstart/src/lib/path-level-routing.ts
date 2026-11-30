import "server-only";

// SMC-a: course, module, lesson and quiz routes for a learning path whose levels all use the
// generic [level] route tree, resolved from the curriculum and lesson registry. It follows the
// same rules as lib/forex-level-routing.ts (which keeps serving Forex unchanged): a level's
// position-1 lesson is the level page; the segment after the level is a course, the level quiz
// or a later lesson; a module quiz lives under its module.
import type { Metadata } from "next";

import {
  getPublishedLessons,
  type PublishedLesson,
} from "../content/lesson-registry";
import {
  getCurriculumLevel,
  getLearningPath,
  type CurriculumCourse,
  type CurriculumLevel,
  type CurriculumModule,
  type LearningPath,
} from "./curriculum";
import { curriculumPresentation } from "./curriculum-presentation";
import { getLearningProgressStorageKey } from "./learning-progress-storage";
import {
  createDynamicPageMetadata,
  createPageMetadata,
  seoEntries,
} from "./seo";

export type PathLevelRouteContext = {
  contextTitle: string;
  course: CurriculumCourse;
  level: CurriculumLevel;
  lessons: PublishedLesson[];
  module: CurriculumModule;
  progressKey: string;
  quizTarget: { href: string; label: string } | null;
};

const quizItems = (found: CurriculumModule) =>
  found.lessons.filter((item) => item.type === "quiz");

/** A central SEO entry wins; otherwise the item's own title and description. */
export function curriculumItemMetadata(
  item: CurriculumCourse | CurriculumModule,
): Metadata {
  if (seoEntries.some((entry) => entry.path === item.href))
    return createPageMetadata(item.href);
  return createDynamicPageMetadata({
    path: item.href,
    title: item.title,
    description: item.description,
  });
}

export function quizItemMetadata(
  path: `/${string}`,
  label: string,
  found: CurriculumModule,
) {
  return createDynamicPageMetadata({
    path,
    title: label,
    description: `Review the ${found.title} lessons with a module quiz.`,
  });
}

export function createPathLevelRouting(pathId: LearningPath["id"]) {
  const pathLevel = (levelId: string) => getCurriculumLevel(pathId, levelId);
  const courseLessons = (levelId: string, courseId: string) =>
    getPublishedLessons({
      learningPath: pathId,
      level: levelId,
      course: courseId,
    });
  const levelPageLesson = (levelId: string) =>
    getPublishedLessons({ learningPath: pathId, level: levelId }).find(
      (lesson) => lesson.position === 1,
    );

  function moduleContext(
    level: CurriculumLevel,
    course: CurriculumCourse,
    found: CurriculumModule,
  ): PathLevelRouteContext | undefined {
    const lessons = courseLessons(level.id, course.id);
    if (!lessons.length) return undefined;
    const quiz = quizItems(found)[0];
    return {
      contextTitle:
        curriculumPresentation[found.id]?.lessonContextTitle ?? found.title,
      course,
      level,
      lessons,
      module: found,
      progressKey: getLearningProgressStorageKey(pathId, level.id, course.id),
      quizTarget: quiz
        ? {
            href: quiz.href,
            label:
              curriculumPresentation[quiz.id]?.lessonQuizLabel ?? quiz.title,
          }
        : null,
    };
  }

  function lessonContext(level: CurriculumLevel, lesson: PublishedLesson) {
    const course = level.courses.find((entry) => entry.id === lesson.course);
    const found = course?.modules.find((entry) => entry.id === lesson.module);
    return course && found ? moduleContext(level, course, found) : undefined;
  }

  const laterLessons = (level: CurriculumLevel) =>
    level.courses.flatMap((course) =>
      courseLessons(level.id, course.id).filter(
        (lesson) => lesson.position !== 1,
      ),
    );

  function levelPageContext(levelId: string) {
    const level = pathLevel(levelId);
    const lesson = levelPageLesson(levelId);
    const context = level && lesson ? lessonContext(level, lesson) : undefined;
    return context && lesson ? { ...context, lesson } : undefined;
  }

  function levelQuiz(levelId: string) {
    const href = `/learn/${pathId}/${levelId}/quiz`;
    for (const course of pathLevel(levelId)?.courses ?? [])
      for (const found of course.modules)
        for (const quiz of quizItems(found))
          if (quiz.href === href) return { course, module: found, quiz };
    return undefined;
  }

  function resolveSegment(levelId: string, segment: string) {
    const level = pathLevel(levelId);
    if (!level) return undefined;
    if (segment === "quiz") {
      const found = levelQuiz(levelId);
      const context = found && moduleContext(level, found.course, found.module);
      return context ? { ...context, kind: "quiz" as const } : undefined;
    }
    const course = level.courses.find((entry) => entry.id === segment);
    const lesson = laterLessons(level).find((entry) => entry.slug === segment);
    if (course && lesson)
      throw new Error(
        `Ambiguous ${pathId} route segment: ${levelId}/${segment}`,
      );
    if (course) {
      const first = course.modules[0];
      const context = first && moduleContext(level, course, first);
      return context ? { ...context, kind: "course" as const } : undefined;
    }
    const context = lesson && lessonContext(level, lesson);
    return context && lesson
      ? { ...context, kind: "lesson" as const, lesson }
      : undefined;
  }

  function segmentParams(levelId: string) {
    const level = pathLevel(levelId);
    if (!level) return [];
    const segments = [
      ...level.courses.map((course) => course.id),
      ...(levelQuiz(levelId) ? ["quiz"] : []),
      ...laterLessons(level).map((lesson) => lesson.slug),
    ];
    if (new Set(segments).size !== segments.length)
      throw new Error(`Ambiguous ${pathId} route segment in ${levelId}`);
    return segments;
  }

  function resolveModule(levelId: string, courseId: string, moduleId: string) {
    const level = pathLevel(levelId);
    const course = level?.courses.find((entry) => entry.id === courseId);
    const found = course?.modules.find((entry) => entry.id === moduleId);
    return level && course && found
      ? moduleContext(level, course, found)
      : undefined;
  }

  function moduleParams(levelId: string) {
    return (pathLevel(levelId)?.courses ?? []).flatMap((course) =>
      course.modules.map((entry) => ({ segment: course.id, module: entry.id })),
    );
  }

  function resolveModuleQuiz(
    levelId: string,
    courseId: string,
    moduleId: string,
  ) {
    const context = resolveModule(levelId, courseId, moduleId);
    const quiz =
      context &&
      quizItems(context.module).find(
        (item) => item.href === `${context.module.href}/quiz`,
      );
    return context && quiz ? { ...context, quiz } : undefined;
  }

  const levelParams = () =>
    getLearningPath(pathId)
      ?.levels.filter((level) => Boolean(levelPageContext(level.id)))
      .map((level) => ({ level: level.id })) ?? [];

  return {
    levelPageContext,
    levelQuiz,
    resolveSegment,
    resolveModule,
    resolveModuleQuiz,
    levelParams,
    segmentParams: () =>
      levelParams().flatMap(({ level }) =>
        segmentParams(level).map((segment) => ({ level, segment })),
      ),
    moduleParams: () =>
      levelParams().flatMap(({ level }) =>
        moduleParams(level).map((params) => ({ level, ...params })),
      ),
    moduleQuizParams: () =>
      levelParams().flatMap(({ level }) =>
        moduleParams(level)
          .filter(({ segment, module }) =>
            resolveModuleQuiz(level, segment, module),
          )
          .map((params) => ({ level, ...params })),
      ),
  };
}
