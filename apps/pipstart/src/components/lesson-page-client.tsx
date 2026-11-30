"use client";

import Link from "next/link";
import { LessonBookmarkButton } from "./lesson-bookmark-button";
import { ProgressSyncStatus } from "./progress-sync-status";
import { LessonSidebar, SteppedLessonArticle } from "./SteppedLessonArticle";
import type { LessonPageData } from "../lib/lesson-page-data";
import type { LessonBlock, LessonSection } from "../content/lesson-content";
import { usePermanentProgress } from "../lib/use-permanent-progress";
import {
  FOREX_LEVEL_ONE_PROGRESS_KEY,
  FOREX_PROGRESS_CHANGE_EVENT,
  parseLessonProgress,
  serializeLessonProgress,
} from "../app/learn/forex/level-1/progress";
import {
  CRYPTO_LEVEL_ONE_PROGRESS_KEY,
  CRYPTO_PROGRESS_CHANGE_EVENT,
  parseCryptoLessonProgress,
  serializeCryptoLessonProgress,
} from "../app/learn/crypto/level-1/progress";
import type { LessonPageClientProps } from "../lib/lesson-page-data";
import styles from "./lesson-page.module.css";

// Existing flat lessons also use the same visual and interaction pattern.
// Group their blocks at real headings, keeping examples and tables intact.
function sectionsFor(lesson: LessonPageData): LessonSection[] {
  if (lesson.sections?.length) return lesson.sections;
  const sections: LessonSection[] = [];
  let current: LessonSection = { title: "Getting started", blocks: [] };
  for (const block of lesson.blocks) {
    if (block.type === "heading" && block.level !== 3) {
      if (current.blocks.length) sections.push(current);
      current = { title: block.children, blocks: [] };
    } else {
      current.blocks.push(block);
    }
  }
  if (current.blocks.length) sections.push(current);
  if (!sections.length)
    sections.push({ title: lesson.title, blocks: lesson.blocks });
  return sections;
}

const learningPathLabels = {
  forex: "Forex",
  crypto: "Crypto",
  smc: "SMC",
} as const;

export function LessonPageClient({
  path,
  lesson,
  lessons,
  contextTitle,
  contextHref,
  progressKey,
  quizTarget,
  registeredQuiz,
}: LessonPageClientProps) {
  const level = /^level-(\d+)$/.exec(lesson.level)?.[1] ?? lesson.level;
  const isForex = path === "forex";
  // Smart Money Concepts lessons keep progress in the Forex format, under their own keys.
  const forexFormat = path !== "crypto";
  const pathLabel = learningPathLabels[path];
  const progress = usePermanentProgress({
    courseId: lesson.course,
    eventName: forexFormat
      ? FOREX_PROGRESS_CHANGE_EVENT
      : CRYPTO_PROGRESS_CHANGE_EVENT,
    lessonId: lesson.id,
    parse: forexFormat ? parseLessonProgress : parseCryptoLessonProgress,
    serialize: forexFormat
      ? serializeLessonProgress
      : serializeCryptoLessonProgress,
    storageKey:
      progressKey ??
      (forexFormat
        ? FOREX_LEVEL_ONE_PROGRESS_KEY
        : CRYPTO_LEVEL_ONE_PROGRESS_KEY),
    validIds: lessons.map((item) => item.id),
  });
  const currentIndex = lessons.findIndex((item) => item.id === lesson.id);
  const next = lessons[currentIndex + 1];
  const isComplete = progress.completedIds.includes(lesson.id);
  const sections = sectionsFor(lesson);
  const resolvedQuizTarget = registeredQuiz
    ? { href: registeredQuiz.href, label: `Take the ${registeredQuiz.title}` }
    : quizTarget;
  const endOfLevel = next
    ? undefined
    : {
        message:
          lesson.level === "level-0" && isForex
            ? "You're ready to continue to Level 1 with a safety-first foundation — still without opening or funding a live trading account."
            : "You've finished the lessons in this level. Review what you learned before continuing.",
        ctaLabel:
          lesson.level === "level-0" && isForex
            ? "You've finished Level 0 — start Level 1"
            : (resolvedQuizTarget?.label ?? `Return to ${pathLabel} levels`),
        ctaHref:
          lesson.level === "level-0" && isForex
            ? "/learn/forex/level-1"
            : (resolvedQuizTarget?.href ?? `/learn/${path}`),
      };

  return (
    <main className={styles.page} data-learning-path={path}>
      <a className="pipstart-skip-link" href="#pipstart-skip-heading">
        Skip to content
      </a>
      {/* A streamed loading boundary normally relies on JavaScript to reveal
          the resolved article. With scripting disabled, reveal only hidden
          containers holding this static lesson and hide its obsolete loader.
          This uses semantic markers rather than React's internal stream IDs. */}
      <noscript
        dangerouslySetInnerHTML={{
          // Tailwind v4 hides [hidden] with !important inside @layer base.
          // Important rules in a layer beat unlayered important rules, so these
          // overrides must join the same layer and win on specificity.
          __html: `<style>
            @layer base {
              [hidden]:has(article[data-enhanced="false"]) {
                display: block !important;
              }
              body:has(article[data-enhanced="false"]) [data-route-loading] {
                display: none !important;
              }
            }
          </style>`,
        }}
      />
      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          PipStart
        </Link>
        <Link className={styles.allLevels} href={`/learn/${path}`}>
          <span aria-hidden="true">‹</span> All {pathLabel} levels
        </Link>
        <span className={styles.headerContext}>
          Level {level} · {contextTitle}
        </span>
      </header>
      <div className={`${styles.layout} ${styles.forexLayout}`}>
        <LessonSidebar
          levelTitle={contextTitle}
          levelHref={contextHref}
          lessons={lessons.map((item) => ({
            title: item.title,
            href: item.href,
            complete: progress.completedIds.includes(item.id),
            current: item.id === lesson.id,
          }))}
          quiz={
            registeredQuiz
              ? {
                  title: registeredQuiz.title,
                  href: registeredQuiz.href,
                  complete: Boolean(
                    progress.snapshot?.assessments?.some(
                      (item) => item.assessmentId === registeredQuiz.id,
                    ),
                  ),
                  current: false,
                }
              : undefined
          }
        />
        <SteppedLessonArticle
          key={lesson.id}
          lessonId={lesson.id}
          levelLabel={`Level ${level}`}
          lessonPosition={currentIndex + 1}
          lessonTotal={lessons.length}
          title={lesson.title}
          sections={sections}
          nextLesson={next ? { title: next.title, href: next.href } : undefined}
          endOfLevel={endOfLevel}
          onMarkComplete={() => progress.toggle(lesson.id)}
          isComplete={isComplete}
          completionDisabled={progress.syncState === "saving"}
          footerControls={
            <div className={styles.footer}>
              <p>
                Published {lesson.publishedDate} · Reviewed {lesson.reviewDate}{" "}
                · {lesson.estimatedMinutes}-minute read
              </p>
              <p>Written, checked and approved by the PipStart team</p>
              <LessonBookmarkButton
                lessonHref={lesson.href}
                lessonId={lesson.id}
                lessonPage
              />
              <ProgressSyncStatus
                state={progress.syncState}
                message={progress.message}
                retry={progress.retry}
              />
              {lesson.keyTerms?.length ? (
                <details>
                  <summary>Key terms in this lesson</summary>
                  <ul>
                    {lesson.keyTerms.map((term) => (
                      <li key={term.href}>
                        <Link href={term.href}>{term.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
              {lesson.objectives.length ? (
                <details>
                  <summary>Learning objectives</summary>
                  <ul>
                    {lesson.objectives.map((objective) => (
                      <li key={objective}>{objective}</li>
                    ))}
                  </ul>
                </details>
              ) : null}
              {!sections.some((section) =>
                section.blocks.some(
                  (block: LessonBlock) => block.type === "references",
                ),
              ) && lesson.sources.length ? (
                <details>
                  <summary>Sources and further reading</summary>
                  <ul>
                    {lesson.sources.map((source) => (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {source.title} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </div>
          }
        />
      </div>
    </main>
  );
}
