import type { MetadataRoute } from "next";

import { analysisPosts } from "./analysis/posts";
import { publishedLessons } from "../content/lesson-registry";
import { learningPaths, publishedHierarchyRoutes } from "../lib/curriculum";
import { smcEnabled } from "../lib/learning-path-visibility";
import { seoEntries, siteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const quizRoutes = learningPaths.flatMap((path) =>
    path.levels.flatMap((level) =>
      level.courses.flatMap((course) =>
        course.modules.flatMap((curriculumModule) =>
          curriculumModule.lessons
            .filter(
              (item) => item.type === "quiz" && item.status === "published",
            )
            .map((item) => item.href),
        ),
      ),
    ),
  );
  const quizRouteSet = new Set<string>(quizRoutes);
  const hierarchyRouteSet = new Set<string>(publishedHierarchyRoutes);
  const lessonRouteSet = new Set(publishedLessons.map(({ href }) => href));
  const smcVisible = smcEnabled();
  const staticRoutes = seoEntries
    .filter(
      ({ path }) =>
        (smcVisible ||
          (path !== "/trading-strategies" && !path.startsWith("/learn/smc"))) &&
        !hierarchyRouteSet.has(path) &&
        !lessonRouteSet.has(path) &&
        !quizRouteSet.has(path),
    )
    .map(({ path }) => ({
      url: new URL(path, siteUrl).href,
    }));
  const articles = analysisPosts.map((post) => ({
    url: new URL(`/analysis/${post.slug}`, siteUrl).href,
    lastModified: new Date(post.reviewedAt),
  }));
  const lessons = publishedLessons.map((lesson) => ({
    url: new URL(lesson.href, siteUrl).href,
    lastModified: new Date(lesson.reviewDate),
  }));
  const hierarchy = publishedHierarchyRoutes.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));

  return [
    ...staticRoutes,
    ...articles,
    ...lessons,
    ...hierarchy,
    ...Array.from(quizRouteSet).map((path) => ({
      url: new URL(path, siteUrl).href,
    })),
  ];
}
