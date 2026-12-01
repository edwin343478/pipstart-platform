import { afterEach, describe, expect, it, vi } from "vitest";

import {
  hiddenStoreIds,
  learningPathVisible,
  smcEnabled,
  visibleStoreRows,
} from "./learning-path-visibility";

describe("SMC-a visibility switch", () => {
  it("is off unless PIPSTART_SMC_ENABLED is exactly true", () => {
    expect(smcEnabled({})).toBe(false);
    expect(smcEnabled({ PIPSTART_SMC_ENABLED: "1" })).toBe(false);
    expect(smcEnabled({ PIPSTART_SMC_ENABLED: "true" })).toBe(true);
  });

  it("hides only the smc path", () => {
    for (const path of ["forex", "crypto", null])
      expect(learningPathVisible(path, {})).toBe(true);
    expect(learningPathVisible("smc", {})).toBe(false);
    expect(learningPathVisible("smc", { PIPSTART_SMC_ENABLED: "true" })).toBe(
      true,
    );
  });

  it("drops hidden store rows and the quiz versions of hidden quizzes", () => {
    const rows = [
      { id: "forex-quiz", learningPath: "forex" },
      { id: "smc-orientation-quiz", learningPath: "smc" },
      { id: "analysis:post", learningPath: null },
    ];
    expect(visibleStoreRows(rows, {}).map((row) => row.id)).toEqual([
      "forex-quiz",
      "analysis:post",
    ]);
    expect([...hiddenStoreIds(rows, {})]).toEqual(["smc-orientation-quiz"]);
    expect(
      visibleStoreRows(rows, { PIPSTART_SMC_ENABLED: "true" }),
    ).toHaveLength(3);
  });
});

async function loadSite(enabled: boolean) {
  vi.resetModules();
  vi.stubEnv("PIPSTART_SMC_ENABLED", enabled ? "true" : "");
  const curriculum = await import("./curriculum");
  const registry = await import("../content/lesson-registry");
  const assessments = await import("./assessment-registry");
  const { createPathLevelRouting } = await import("./path-level-routing");
  return {
    curriculum,
    registry,
    assessments,
    routing: createPathLevelRouting("smc"),
  };
}

// Each case reloads the whole site registry with a different switch setting.
describe("SMC-a path", { timeout: 60_000 }, () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("stays out of the curriculum, lessons and quizzes while hidden", async () => {
    const site = await loadSite(false);
    expect(site.curriculum.getLearningPath("smc")).toBeUndefined();
    expect(
      site.registry.publishedLessons.some(
        (lesson) => lesson.learningPath === "smc",
      ),
    ).toBe(false);
    expect(
      site.assessments.getCurrentPublishedAssessment("smc-orientation-quiz"),
    ).toBeUndefined();
    expect(site.routing.levelParams()).toEqual([]);
    expect(site.routing.levelPageContext("level-0")).toBeUndefined();
  });

  it("serves Level 0 at the Forex-style routes when visible", async () => {
    const site = await loadSite(true);
    const path = site.curriculum.getLearningPath("smc");
    expect(path?.levels).toHaveLength(11);
    expect(site.routing.levelParams()).toEqual([
      { level: "level-0" },
      { level: "level-1" },
      { level: "level-2" },
      { level: "level-3" },
      { level: "level-4" },
      { level: "level-5" },
      { level: "level-6" },
      { level: "level-7" },
      { level: "level-8" },
      { level: "level-9" },
      { level: "level-10" },
    ]);

    const levelPage = site.routing.levelPageContext("level-0");
    expect(levelPage?.lesson.href).toBe("/learn/smc/level-0");
    expect(levelPage?.lessons.map((lesson) => lesson.href)).toEqual([
      "/learn/smc/level-0",
      "/learn/smc/level-0/smc-how-price-really-moves",
      "/learn/smc/level-0/smc-risks-myths-and-path-map",
    ]);
    expect(levelPage?.contextTitle).toBe("Orientation and Honest Limits");
    expect(levelPage?.progressKey).toBe(
      "pipstart:learn:smc:level-0:smc-orientation:progress",
    );
    expect(levelPage?.quizTarget?.href).toBe("/learn/smc/level-0/quiz");

    expect(
      site.routing.segmentParams().filter(({ level }) => level === "level-0"),
    ).toEqual([
      { level: "level-0", segment: "smc-orientation" },
      { level: "level-0", segment: "quiz" },
      { level: "level-0", segment: "smc-how-price-really-moves" },
      { level: "level-0", segment: "smc-risks-myths-and-path-map" },
    ]);
    expect(site.routing.resolveSegment("level-0", "quiz")?.kind).toBe("quiz");
    expect(
      site.assessments.getCurrentPublishedAssessment("smc-orientation-quiz")
        ?.questions,
    ).toHaveLength(8);
  });

  it("keeps the published lessons sectioned and every diagram in the SMC image folder", async () => {
    const site = await loadSite(true);
    const lessons = site.registry.publishedLessons.filter(
      (lesson) => lesson.learningPath === "smc",
    );
    expect(lessons).toHaveLength(50);
    for (const lesson of lessons) {
      expect(lesson.sections?.length).toBeGreaterThanOrEqual(6);
      for (const block of lesson.blocks)
        if (block.type === "diagram")
          expect(block.src.startsWith("/images/lessons/smc/")).toBe(true);
    }
  });
});

// SMC-b onwards: written levels follow the Forex Level 1 lesson format.
describe("SMC levels 1 onwards", { timeout: 60_000 }, () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("serves both levels with their lessons and quizzes", async () => {
    const site = await loadSite(true);
    for (const [level, count, quizId, questions] of [
      ["level-1", 5, "smc-structure-quiz", 10],
      ["level-2", 4, "smc-inducement-quiz", 10],
      ["level-3", 6, "smc-liquidity-quiz", 10],
      ["level-4", 4, "smc-imbalance-quiz", 10],
      ["level-5", 5, "smc-order-block-quiz", 10],
      ["level-6", 4, "smc-pd-array-quiz", 10],
      ["level-7", 3, "smc-dealing-range-quiz", 10],
      ["level-8", 5, "smc-bias-quiz", 10],
      ["level-9", 6, "smc-entry-quiz", 10],
      ["level-10", 5, "smc-risk-plan-quiz", 10],
    ] as const) {
      const page = site.routing.levelPageContext(level);
      expect(page?.lessons).toHaveLength(count);
      expect(page?.quizTarget?.href).toBe(`/learn/smc/${level}/quiz`);
      expect(site.routing.resolveSegment(level, "quiz")?.kind).toBe("quiz");
      expect(
        site.assessments.getCurrentPublishedAssessment(quizId)?.questions,
      ).toHaveLength(questions);
    }
  });

  it("uses section prose, the Forex practice format and a final checklist", async () => {
    const site = await loadSite(true);
    // Every written level from Level 1 on uses this format.
    const lessons = site.registry.publishedLessons.filter(
      (lesson) => lesson.learningPath === "smc" && lesson.level !== "level-0",
    );
    expect(lessons).toHaveLength(47);
    for (const lesson of lessons) {
      const types = new Set(lesson.blocks.map((block) => block.type));
      expect(types.has("paragraph")).toBe(false);
      expect(types.has("list")).toBe(false);
      expect(types.has("practice")).toBe(false);
      const sections = lesson.sections ?? [];
      expect(sections.length).toBeLessThanOrEqual(7);
      expect(sections.at(-2)?.title).toBe("Practice and answers");
      expect(sections.at(-1)?.title).toBe("Before moving on");
      // Fuller sections: every teaching section has at least two blocks.
      for (const section of sections.slice(0, -2))
        expect(section.blocks.length).toBeGreaterThanOrEqual(2);
    }
  });
});
