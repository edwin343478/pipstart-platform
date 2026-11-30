import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { analysisPosts } from "../../app/analysis/posts";
import {
  cryptoGlossaryEntries,
  publishedLessons,
} from "../../content/lesson-registry";
import { assessmentRegistry } from "../assessment-registry";
import { learningPaths } from "../curriculum";
import {
  codeCurriculumPresentation,
  curriculumPresentation,
} from "../curriculum-presentation";
import { buildImportManifest, type ManifestItem } from "./import/manifest";
import { newQuizBody, parseQuizCreation } from "./quiz-draft-contract";
import {
  buildContentSnapshot,
  type SnapshotItem,
  type SnapshotQuizVersion,
} from "./source";

type Item = Omit<SnapshotItem, "state" | "bodySha256">;

const asItems = (manifest: ManifestItem[]): Item[] =>
  manifest.map(({ id, family, learningPath, parentId, body }) => ({
    id,
    family,
    learningPath,
    parentId,
    revisionNo: 1,
    body,
  }));

// Loads the switched modules in a fresh module graph with the snapshot source on.
async function underSnapshot(
  items: Item[],
  quizVersions: Omit<SnapshotQuizVersion, "bodySha256">[] = [],
) {
  const file = join(
    mkdtempSync(join(tmpdir(), "pipstart-snapshot-")),
    "s.json",
  );
  writeFileSync(
    file,
    JSON.stringify(
      buildContentSnapshot(items, "2026-10-30T00:00:00.000Z", quizVersions),
    ),
  );
  vi.resetModules();
  vi.stubEnv("PIPSTART_CONTENT_SOURCE", "snapshot");
  vi.stubEnv("PIPSTART_CONTENT_SNAPSHOT", file);
  vi.stubEnv("VERCEL_ENV", "");
  return {
    registry: await import("../../content/lesson-registry"),
    curriculum: await import("../curriculum"),
    assessments: await import("../assessment-registry"),
    posts: await import("../../app/analysis/posts"),
    presentation: await import("../curriculum-presentation"),
    crypto: await import("../crypto-level-routing"),
    forex: await import("../forex-level-routing"),
  };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/** A new course, module, later lesson and module quiz in one level, cloned from real items. */
function newItems(
  manifest: ManifestItem[],
  path: "crypto" | "forex",
  level: string,
): Item[] {
  const lesson = manifest.find(
    (item) =>
      item.family === "lesson" &&
      item.learningPath === path &&
      (item.body.metadata as { level: string }).level === level,
  )!;
  const quiz = manifest.find(
    (item) =>
      item.family === "quiz" &&
      item.learningPath === path &&
      (item.body.metadata as { placement: { route?: string } }).placement
        .route === "level" &&
      manifest.find((m) => m.id === item.parentId)!.parentId ===
        (lesson.body.metadata as { course: string }).course,
  )!;
  const course = `x-${path}-new-course`;
  const moduleId = `x-${path}-new-module`;
  const lessonBody = clone(lesson.body) as {
    metadata: Record<string, unknown>;
  };
  Object.assign(lessonBody.metadata, {
    slug: `x-${path}-new-lesson`,
    title: "A New Lesson From The Store",
    course,
    module: moduleId,
    position: 40,
    placement: { order: 1 },
  });
  const quizBody = clone(quiz.body) as { metadata: Record<string, unknown> };
  delete quizBody.metadata.presentation;
  Object.assign(quizBody.metadata, {
    assessmentId: `x-${path}-new-quiz`,
    title: "A New Module Quiz",
    courseId: course,
    moduleId,
    placement: { ...(quizBody.metadata.placement as object), order: 2 },
  });
  delete (quizBody.metadata.placement as { route?: string }).route;
  return [
    {
      id: course,
      family: "course",
      learningPath: path,
      parentId: null,
      revisionNo: 1,
      body: {
        metadata: {
          title: "A New Course",
          description: "A course created in the editorial store.",
          level,
          status: "published",
          placement: { order: 9 },
        },
      },
    },
    {
      id: moduleId,
      family: "module",
      learningPath: path,
      parentId: course,
      revisionNo: 1,
      body: {
        metadata: {
          title: "A New Module",
          description: "A module created in the editorial store.",
          status: "published",
          placement: { order: 1 },
        },
      },
    },
    {
      id: `x-${path}-new-lesson`,
      family: "lesson",
      learningPath: path,
      parentId: moduleId,
      revisionNo: 1,
      body: lessonBody,
    },
    {
      id: `x-${path}-new-quiz`,
      family: "quiz",
      learningPath: path,
      parentId: moduleId,
      revisionNo: 1,
      body: quizBody,
    },
  ];
}

// Each test reloads the switched modules and rebuilds the catalogue: allow for a loaded machine.
describe("M22 MP05c-2 snapshot content source", { timeout: 60_000 }, () => {
  it("serves exactly today's content from a snapshot of today's manifest", async () => {
    const manifest = await buildImportManifest();
    const snap = await underSnapshot(asItems(manifest));
    expect(snap.registry.publishedLessons).toEqual(publishedLessons);
    expect(snap.registry.cryptoGlossaryEntries).toEqual(cryptoGlossaryEntries);
    expect(snap.curriculum.learningPaths).toEqual(learningPaths);
    expect(snap.assessments.assessmentRegistry).toEqual(assessmentRegistry);
    expect(snap.posts.analysisPosts).toEqual(analysisPosts);
    expect(snap.presentation.curriculumPresentation).toEqual(
      curriculumPresentation,
    );
    // The lesson order rule follows the curriculum's path order (a hidden path is left out).
    expect(
      snap.registry.lessonPathOrder.filter((path) =>
        learningPaths.some((entry) => entry.id === path),
      ),
    ).toEqual(learningPaths.map((path) => path.id));
    // Every presentation entry belongs to a real item, so none is lost in the store.
    const ids = new Set(manifest.map((item) => item.id));
    for (const id of Object.keys(codeCurriculumPresentation))
      expect(ids.has(id), id).toBe(true);
  });

  it("exposes requested drafts only from the delivered curriculum generation", async () => {
    const manifest = await buildImportManifest();
    const additions = newItems(manifest, "crypto", "level-2");
    for (const item of additions) {
      const m = item.body.metadata as Record<string, unknown>;
      if (item.family === "lesson") {
        item.body.learnerPublicationRequest = {
          author: m.author,
          reviewer: m.reviewer,
          publishedDate: m.publishedDate,
          reviewDate: m.reviewDate,
        };
        Object.assign(m, {
          status: "draft",
          approved: false,
          author: "Editorial draft",
          reviewer: "Review pending",
          publishedDate: "",
          reviewDate: "",
        });
      } else if (item.family === "quiz") {
        m.status = "draft";
        item.body.learnerPublicationRequest = true;
      }
    }
    const items = [...asItems(manifest), ...additions];
    const review = await underSnapshot(items);
    expect(
      review.crypto.resolveCryptoSegment("level-2", "x-crypto-new-lesson"),
    ).toBeUndefined();
    expect(
      review.assessments.getCurrentPublishedAssessment("x-crypto-new-quiz"),
    ).toBeUndefined();
    vi.stubEnv("PIPSTART_CONTENT_SOURCE", "code");
    vi.stubEnv("PIPSTART_STORE_FAMILIES", "curriculum");
    let snapshot = JSON.stringify(
      buildContentSnapshot(items, "2026-11-19T00:00:00Z"),
    );
    vi.doMock("./live-generation", async (importOriginal) => ({
      ...(await importOriginal<typeof import("./live-generation")>()),
      liveGeneration: () => ({ snapshot, groups: ["curriculum"] }),
    }));
    try {
      vi.resetModules();
      const live = await import("../crypto-level-routing");
      expect(
        live.resolveCryptoSegment("level-2", "x-crypto-new-lesson")?.kind,
      ).toBe("lesson");
      expect(
        live.resolveCryptoModuleQuiz(
          "level-2",
          "x-crypto-new-course",
          "x-crypto-new-module",
        )?.quiz.id,
      ).toBe("x-crypto-new-quiz");
      // The next delivered generation withdraws these exact items.
      snapshot = JSON.stringify(
        buildContentSnapshot(asItems(manifest), "2026-11-19T01:00:00Z"),
      );
      vi.resetModules();
      const withdrawn = await import("../crypto-level-routing");
      expect(
        withdrawn.resolveCryptoSegment("level-2", "x-crypto-new-lesson"),
      ).toBeUndefined();
      expect(
        withdrawn.resolveCryptoModuleQuiz(
          "level-2",
          "x-crypto-new-course",
          "x-crypto-new-module",
        ),
      ).toBeUndefined();
    } finally {
      vi.doUnmock("./live-generation");
    }
  });

  it("keeps draft lesson and quiz routes hidden even when their parents are published", async () => {
    const manifest = await buildImportManifest();
    const additions = newItems(manifest, "crypto", "level-2");
    for (const item of additions) {
      if (item.family === "lesson" || item.family === "quiz") {
        Object.assign(item.body.metadata as object, { status: "draft" });
        if (item.family === "lesson") {
          Object.assign(item.body.metadata as object, { approved: false });
        }
      }
    }
    const { crypto, assessments } = await underSnapshot([
      ...asItems(manifest),
      ...additions,
    ]);
    expect(
      crypto.resolveCryptoSegment("level-2", "x-crypto-new-course")?.kind,
    ).toBe("course");
    expect(
      crypto.resolveCryptoSegment("level-2", "x-crypto-new-lesson"),
    ).toBeUndefined();
    expect(
      crypto.resolveCryptoModuleQuiz(
        "level-2",
        "x-crypto-new-course",
        "x-crypto-new-module",
      ),
    ).toBeUndefined();
    expect(
      assessments.getCurrentPublishedAssessment("x-crypto-new-quiz"),
    ).toBeUndefined();
  });

  it("resolves a new Crypto course, module, lesson and module quiz without a code edit", async () => {
    const manifest = await buildImportManifest();
    const snap = await underSnapshot([
      ...asItems(manifest),
      ...newItems(manifest, "crypto", "level-2"),
    ]);
    const { crypto } = snap;
    expect(
      crypto.resolveCryptoSegment("level-2", "x-crypto-new-course"),
    ).toMatchObject({
      kind: "course",
      course: { href: "/learn/crypto/level-2/x-crypto-new-course" },
    });
    expect(
      crypto.resolveCryptoSegment("level-2", "x-crypto-new-lesson"),
    ).toMatchObject({
      kind: "lesson",
      lesson: { href: "/learn/crypto/level-2/x-crypto-new-lesson" },
    });
    expect(
      crypto.cryptoLessonContext("level-2", "x-crypto-new-course"),
    ).toMatchObject({
      contextTitle: "A New Course",
      contextHref: "/learn/crypto/level-2/x-crypto-new-course",
      progressKey: "pipstart:learn:crypto:level-2:x-crypto-new-course:progress",
    });
    expect(
      crypto.resolveCryptoModuleQuiz(
        "level-2",
        "x-crypto-new-course",
        "x-crypto-new-module",
      )?.quiz,
    ).toMatchObject({
      id: "x-crypto-new-quiz",
      href: "/learn/crypto/level-2/x-crypto-new-course/x-crypto-new-module/quiz",
    });
    expect(crypto.cryptoModuleQuizParams("level-2")).toEqual([
      { lesson: "x-crypto-new-course", module: "x-crypto-new-module" },
    ]);
    expect(
      snap.assessments.getCurrentPublishedAssessment("x-crypto-new-quiz"),
    ).toMatchObject({ courseId: "x-crypto-new-course" });
    // The existing level quiz keeps its URL.
    expect(crypto.cryptoLevelQuiz("level-2")?.quiz.href).toBe(
      "/learn/crypto/level-2/quiz",
    );
  });

  it("resolves a new Forex course, module, lesson and module quiz without a code edit", async () => {
    const manifest = await buildImportManifest();
    const snap = await underSnapshot([
      ...asItems(manifest),
      ...newItems(manifest, "forex", "level-2"),
    ]);
    const { forex } = snap;
    expect(
      forex.getGenericForexSecondSegment("level-2", "x-forex-new-course"),
    ).toMatchObject({ kind: "course" });
    expect(
      forex.getGenericForexSecondSegment("level-2", "x-forex-new-lesson"),
    ).toMatchObject({
      kind: "lesson",
      contextTitle: "X Forex New Module",
      progressKey: "pipstart:learn:forex:level-2:x-forex-new-course:progress",
      quizTarget: {
        href: "/learn/forex/level-2/x-forex-new-course/x-forex-new-module/quiz",
        label: "A New Module Quiz",
      },
    });
    expect(
      forex.getGenericForexModuleQuiz(
        "level-2",
        "x-forex-new-course",
        "x-forex-new-module",
      )?.quiz.id,
    ).toBe("x-forex-new-quiz");
    expect(forex.getGenericForexSecondSegmentParams()).toContainEqual({
      level: "level-2",
      segment: "x-forex-new-course",
    });
    // The existing level quiz keeps its URL and stays the level's quiz segment.
    expect(forex.forexLevelQuiz("level-2")?.quiz.id).toBe(
      "broker-foundations-quiz",
    );
  });

  it("keeps an older approved quiz version for grading, and starts new attempts on the current one (MP07a)", async () => {
    const manifest = await buildImportManifest();
    const items = asItems(manifest);
    const at = items.findIndex((item) => item.family === "quiz");
    const v1 = items[at]!;
    const meta = v1.body.metadata as { assessmentId: string; version: number };
    expect(meta.version).toBe(1);
    const v2 = clone(v1);
    Object.assign(v2.body.metadata as object, {
      version: 2,
      title: "The Second Version",
    });
    v2.revisionNo = 2;
    items[at] = v2;
    const { assessments } = await underSnapshot(items, [
      { id: v1.id, version: 1, revisionNo: 1, body: v1.body },
      { id: v2.id, version: 2, revisionNo: 2, body: v2.body },
    ]);
    const id = meta.assessmentId;
    expect(assessments.getCurrentPublishedAssessment(id)).toMatchObject({
      version: 2,
      title: "The Second Version",
      status: "published",
    });
    // Version 1 is still there to finish and grade, but no longer starts.
    expect(assessments.getContinuableAssessment(id, 1)).toMatchObject({
      version: 1,
      status: "retired",
      title: (v1.body.metadata as { title: string }).title,
    });
    expect(assessments.getContinuableAssessment(id, 2)?.status).toBe(
      "published",
    );
    const own = assessments.assessmentRegistry.filter((a) => a.id === id);
    expect(own.map((a) => [a.version, a.status])).toEqual([
      [1, "retired"],
      [2, "published"],
    ]);
    // Every other quiz is unchanged.
    expect(assessments.assessmentRegistry.filter((a) => a.id !== id)).toEqual(
      assessmentRegistry.filter((a) => a.id !== id),
    );
  });

  it("serves today's registry unchanged from today's quiz versions (MP07a)", async () => {
    const manifest = await buildImportManifest();
    const items = asItems(manifest);
    const versions = items
      .filter((item) => item.family === "quiz")
      .map((item) => ({
        id: item.id,
        version: (item.body.metadata as { version: number }).version,
        revisionNo: 1,
        body: item.body,
      }));
    const { assessments } = await underSnapshot(items, versions);
    expect(assessments.assessmentRegistry).toEqual(assessmentRegistry);
  });
});

// M22 audit Package 5: a quiz made by the staff create flow loads into the learner build without
// breaking it, and stays out of learner pages while its status is draft (as new lessons do).
describe("Package 5 created quiz in a snapshot", { timeout: 60_000 }, () => {
  it("loads a created module quiz as a draft that learners do not see", async () => {
    const manifest = await buildImportManifest();
    const items = asItems(manifest);
    const mod = items.find(
      (item) =>
        item.family === "module" &&
        item.learningPath === "crypto" &&
        !items.some(
          (q) =>
            q.family === "quiz" &&
            q.parentId === item.id &&
            (q.body.metadata as { placement?: { route?: string } }).placement
              ?.route !== "level",
        ),
    )!;
    const command = parseQuizCreation({
      kind: "create",
      id: "p5-created-quiz",
      path: "crypto",
      parent: mod.id,
      fields: {
        title: "Created quiz",
        passingPercentage: 70,
        retakeCooldownSeconds: 0,
      },
      questions: [
        {
          sourceIndex: null,
          id: "question-1",
          type: "true-false",
          prompt: "A wallet seed phrase should be shared?",
          explanation: "Never share a seed phrase.",
          choices: [
            { id: "true", label: "True" },
            { id: "false", label: "False" },
          ],
          correctChoiceIds: ["false"],
        },
      ],
      sources: ["PipStart: Wallet security"],
      reason: "Practice",
    })!;
    const body = newQuizBody(
      command,
      mod.parentId!,
      99,
      new Date("2026-11-18T00:00:00Z"),
    )!;
    const snap = await underSnapshot([
      ...items,
      {
        id: "p5-created-quiz",
        family: "quiz",
        learningPath: "crypto",
        parentId: mod.id,
        revisionNo: 1,
        body,
      },
    ]);
    const own = snap.assessments.assessmentRegistry.filter(
      (a) => a.id === "p5-created-quiz",
    );
    expect(own.map((a) => [a.version, a.status, a.moduleId])).toEqual([
      [1, "draft", mod.id],
    ]);
    expect(
      snap.assessments.getCurrentPublishedAssessment("p5-created-quiz"),
    ).toBeUndefined();
    const lessons = snap.curriculum.learningPaths
      .flatMap((p) => p.levels)
      .flatMap((l) => l.courses)
      .flatMap((c) => c.modules)
      .flatMap((m) => m.lessons);
    expect(lessons.some((l) => l.id === "p5-created-quiz")).toBe(false);
  });
});
