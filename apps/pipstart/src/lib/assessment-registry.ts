import "server-only";
import { cryptoOrientationQuizV1 } from "./crypto-orientation-assessment";
import { cryptoBitcoinQuizV1 } from "./crypto-bitcoin-assessment";
import { cryptoWalletQuizV1 } from "./crypto-wallet-assessment";
import { cryptoAdvancedGraduationQuizV1 } from "./crypto-advanced-and-graduation-assessment";
import { cryptoPlanningPracticeQuizV1 } from "./crypto-planning-and-practice-assessment";
import { cryptoRiskPortfoliosQuizV1 } from "./crypto-risk-and-portfolios-assessment";
import { cryptoChartsEvidenceQuizV1 } from "./crypto-charts-and-evidence-assessment";
import { cryptoDefiQuizV1 } from "./crypto-defi-foundations-assessment";
import { cryptoTokenResearchQuizV1 } from "./crypto-token-research-assessment";
import { cryptoEthereumQuizV1 } from "./crypto-ethereum-assessment";
import { cryptoExchangeQuizV1 } from "./crypto-exchange-assessment";

import { advancedForexFoundationsQuizV1 } from "./advanced-forex-foundations-assessment";
import { strategyDevelopmentFoundationsQuizV1 } from "./strategy-development-foundations-assessment";
import { psychologyFoundationsQuizV1 } from "./psychology-foundations-assessment";
import { fundamentalAnalysisFoundationsQuizV1 } from "./fundamental-analysis-foundations-assessment";
import { priceActionFoundationsQuizV1 } from "./price-action-foundations-assessment";
import { riskManagementFoundationsQuizV1 } from "./risk-management-foundations-assessment";
import { chartFoundationsQuizV1 } from "./chart-foundations-assessment";
import { technicalToolFoundationsQuizV1 } from "./technical-tool-foundations-assessment";
import { brokerFoundationsQuizV1 } from "./broker-foundations-assessment";
import { smcBiasQuizV1 } from "./smc-bias-assessment";
import { smcDealingRangeQuizV1 } from "./smc-dealing-range-assessment";
import { smcEntryQuizV1 } from "./smc-entry-assessment";
import { smcImbalanceQuizV1 } from "./smc-imbalance-assessment";
import { smcLiquidityQuizV1 } from "./smc-liquidity-assessment";
import { smcOrderBlockQuizV1 } from "./smc-order-block-assessment";
import { smcOrientationQuizV1 } from "./smc-orientation-assessment";
import { smcPdArrayQuizV1 } from "./smc-pd-array-assessment";
import { smcRiskPlanQuizV1 } from "./smc-risk-plan-assessment";
import {
  smcInducementQuizV1,
  smcStructureQuizV1,
} from "./smc-structure-assessments";
import { learningPathVisible } from "./learning-path-visibility";
import type { AssessmentDefinition, AssessmentQuestion } from "./assessment";
import { shadowQuiz } from "./content/import/shadow";
import {
  contentSnapshotQuizVersions,
  contentSnapshotRows,
} from "./content/source";
import {
  getCurriculumCourse,
  getCurriculumModule,
  getLearningPath,
  learningPaths,
  type CurriculumAssessmentRequirement,
} from "./curriculum";

export const forexFoundationsQuizV1: AssessmentDefinition = {
  id: "forex-foundations-quiz",
  version: 1,
  title: "Forex Foundations quiz",
  scope: "module",
  learningPath: "forex",
  courseId: "forex-kindergarten",
  moduleId: "forex-foundations",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "Milestone 13 content review",
    reviewedAt: "2026-09-17",
    nextReviewAt: "2027-03-17",
    sources: [
      "PipStart Forex Foundations lessons",
      "WEBSITE FX 1 roadmap sections 22.4 and Milestone 13",
    ],
  },
  questions: [
    {
      id: "forex-market-purpose",
      prompt: "What is the foreign exchange (Forex) market mainly used for?",
      explanation:
        "Forex is the global market where one currency is exchanged for another.",
      type: "single-choice",
      choices: [
        {
          id: "exchange-currencies",
          label: "Exchanging one currency for another",
        },
        { id: "buy-company-shares", label: "Buying shares in companies" },
        { id: "store-crypto", label: "Storing cryptocurrency" },
      ],
      correctChoiceIds: ["exchange-currencies"],
    },
    {
      id: "currency-pair-order",
      prompt: "In EUR/USD, which currency is the base currency?",
      explanation:
        "The first currency in a pair is the base currency, so EUR is the base in EUR/USD.",
      type: "single-choice",
      choices: [
        { id: "eur", label: "EUR" },
        { id: "usd", label: "USD" },
        { id: "both", label: "Both currencies" },
      ],
      correctChoiceIds: ["eur"],
    },
    {
      id: "pip-and-lot",
      prompt: "Which statements correctly describe pips and lots?",
      explanation:
        "A pip describes a small price movement, while a lot describes trade size.",
      type: "multiple-answer",
      choices: [
        {
          id: "pip-price-move",
          label: "A pip measures a small price movement",
        },
        { id: "lot-trade-size", label: "A lot describes the size of a trade" },
        {
          id: "pip-market-hours",
          label: "A pip tells you when a market session opens",
        },
        { id: "lot-currency-name", label: "A lot is the name of a currency" },
      ],
      correctChoiceIds: ["pip-price-move", "lot-trade-size"],
    },
    {
      id: "spread-meaning",
      prompt:
        "The bid-ask spread is the difference between the bid and ask prices.",
      explanation:
        "The spread is the gap between the price at which the market buys and the price at which it sells.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["true"],
    },
    {
      id: "trading-sessions",
      prompt: "Why do Forex traders pay attention to trading sessions?",
      explanation:
        "Different financial centres are active at different times, which changes market activity and liquidity.",
      type: "single-choice",
      choices: [
        {
          id: "activity-varies",
          label:
            "Market activity can vary as different financial centres open and close",
        },
        {
          id: "fixed-daily-price",
          label: "Each session fixes currency prices for the day",
        },
        {
          id: "weekend-only",
          label: "Forex can only be traded during weekend sessions",
        },
      ],
      correctChoiceIds: ["activity-varies"],
    },
    {
      id: "market-participants",
      prompt: "Which of these can participate in the Forex market?",
      explanation:
        "Forex participants include banks, businesses and individual traders.",
      type: "multiple-answer",
      choices: [
        { id: "banks", label: "Banks" },
        { id: "businesses", label: "Businesses" },
        { id: "individual-traders", label: "Individual traders" },
        { id: "only-central-banks", label: "Only central banks" },
      ],
      correctChoiceIds: ["banks", "businesses", "individual-traders"],
    },
  ],
};

const codeAssessmentRegistry: readonly AssessmentDefinition[] = [
  cryptoOrientationQuizV1,
  cryptoBitcoinQuizV1,
  cryptoWalletQuizV1,
  cryptoExchangeQuizV1,
  cryptoEthereumQuizV1,
  cryptoTokenResearchQuizV1,
  cryptoDefiQuizV1,
  cryptoChartsEvidenceQuizV1,
  cryptoRiskPortfoliosQuizV1,
  cryptoPlanningPracticeQuizV1,
  cryptoAdvancedGraduationQuizV1,
  forexFoundationsQuizV1,
  brokerFoundationsQuizV1,
  chartFoundationsQuizV1,
  technicalToolFoundationsQuizV1,
  riskManagementFoundationsQuizV1,
  priceActionFoundationsQuizV1,
  fundamentalAnalysisFoundationsQuizV1,
  psychologyFoundationsQuizV1,
  strategyDevelopmentFoundationsQuizV1,
  advancedForexFoundationsQuizV1,
  smcOrientationQuizV1,
  smcStructureQuizV1,
  smcInducementQuizV1,
  smcLiquidityQuizV1,
  smcImbalanceQuizV1,
  smcOrderBlockQuizV1,
  smcPdArrayQuizV1,
  smcDealingRangeQuizV1,
  smcBiasQuizV1,
  smcEntryQuizV1,
  smcRiskPlanQuizV1,
].filter((quiz) => learningPathVisible(quiz.learningPath));

// MP05c-2: under the snapshot source, an approved store quiz replaces the code definition with
// the same ID and version, and new quizzes are added. Older code versions stay, so attempts
// made against them can still be graded.
const snapshotQuizzes = (contentSnapshotRows() ?? [])
  .filter((row) => row.family === "quiz")
  .map(shadowQuiz);
const sameVersion = (a: AssessmentDefinition, b: AssessmentDefinition) =>
  a.id === b.id && a.version === b.version;

// MP07a: every other approved version of a store quiz is kept as retired, so attempts started on
// it still finish and grade on it, while new attempts start on the current version.
const historicalQuizzes = (contentSnapshotQuizVersions() ?? [])
  .map(shadowQuiz)
  .filter((old) => !snapshotQuizzes.some((quiz) => sameVersion(quiz, old)))
  .map((old): AssessmentDefinition => ({ ...old, status: "retired" }));
const storeQuizzes = [...snapshotQuizzes, ...historicalQuizzes];

export const assessmentRegistry: readonly AssessmentDefinition[] = [
  ...codeAssessmentRegistry.map(
    (code) => storeQuizzes.find((quiz) => sameVersion(quiz, code)) ?? code,
  ),
  ...storeQuizzes.filter(
    (quiz) => !codeAssessmentRegistry.some((code) => sameVersion(code, quiz)),
  ),
];

function nonEmpty(value: string, label: string) {
  if (!value.trim()) throw new Error(`${label} must not be empty`);
}

function validateQuestion(question: AssessmentQuestion) {
  nonEmpty(question.id, "Question id");
  nonEmpty(question.prompt, `Question "${question.id}" prompt`);
  nonEmpty(question.explanation, `Question "${question.id}" explanation`);

  if (
    !["single-choice", "multiple-answer", "true-false"].includes(question.type)
  ) {
    throw new Error(`Unsupported question type for "${question.id}"`);
  }
  if (question.choices.length < 2) {
    throw new Error(`Question "${question.id}" must have at least two choices`);
  }

  const choiceIds = new Set<string>();
  for (const choice of question.choices) {
    nonEmpty(choice.id, `Choice id in "${question.id}"`);
    nonEmpty(choice.label, `Choice "${choice.id}" label`);
    if (choiceIds.has(choice.id)) {
      throw new Error(`Duplicate choice id "${choice.id}" in "${question.id}"`);
    }
    choiceIds.add(choice.id);
  }

  if (
    new Set(question.correctChoiceIds).size !== question.correctChoiceIds.length
  ) {
    throw new Error(`Duplicate correct choice id in "${question.id}"`);
  }
  for (const id of question.correctChoiceIds) {
    if (!choiceIds.has(id))
      throw new Error(`Unknown correct choice "${id}" in "${question.id}"`);
  }

  if (
    (question.type === "single-choice" || question.type === "true-false") &&
    question.correctChoiceIds.length !== 1
  ) {
    throw new Error(`Question "${question.id}" must have one correct choice`);
  }
  if (
    question.type === "multiple-answer" &&
    question.correctChoiceIds.length < 2
  ) {
    throw new Error(
      `Multiple-answer question "${question.id}" needs at least two correct choices`,
    );
  }
  if (
    question.type === "true-false" &&
    (question.choices.length !== 2 ||
      !question.choices.some((choice) => choice.id === "true") ||
      !question.choices.some((choice) => choice.id === "false"))
  ) {
    throw new Error(
      `True-false question "${question.id}" must use true and false choices`,
    );
  }
}

function validateCurriculumReference(assessment: AssessmentDefinition) {
  if (!getLearningPath(assessment.learningPath)) {
    throw new Error(
      `Unknown published learning path "${assessment.learningPath}"`,
    );
  }
  const course = getCurriculumCourse(
    assessment.learningPath,
    assessment.courseId,
  );
  if (!course)
    throw new Error(`Unknown published course "${assessment.courseId}"`);

  if (assessment.scope === "course") {
    if (assessment.moduleId || assessment.lessonId) {
      throw new Error("Course assessment cannot declare moduleId or lessonId");
    }
    return;
  }

  if (!assessment.moduleId)
    throw new Error(`${assessment.scope} assessment requires moduleId`);
  const curriculumModule = getCurriculumModule(
    assessment.learningPath,
    assessment.moduleId,
  );
  if (
    !curriculumModule ||
    !course.modules.some((item) => item.id === curriculumModule.id)
  ) {
    throw new Error(
      `Unknown module "${assessment.moduleId}" for course "${assessment.courseId}"`,
    );
  }

  if (assessment.scope === "module") {
    if (assessment.lessonId)
      throw new Error("Module assessment cannot declare lessonId");
    return;
  }

  if (!assessment.lessonId)
    throw new Error("Lesson assessment requires lessonId");
  if (
    !curriculumModule.lessons.some(
      (lesson) => lesson.type === "lesson" && lesson.id === assessment.lessonId,
    )
  ) {
    throw new Error(
      `Unknown published lesson "${assessment.lessonId}" for module "${assessment.moduleId}"`,
    );
  }
}

function validateRequirement(
  requirement: CurriculumAssessmentRequirement,
  registry: readonly AssessmentDefinition[],
  expected: {
    courseId: string;
    lessonId?: string;
    moduleId?: string;
    scope: AssessmentDefinition["scope"];
  },
) {
  if (requirement.completionPolicy !== "any-passed-version") {
    throw new Error(
      `Unsupported completion policy for assessment "${requirement.assessmentId}"`,
    );
  }
  const assessment = registry
    .filter(
      (item) =>
        item.id === requirement.assessmentId && item.status === "published",
    )
    .sort((left, right) => right.version - left.version)[0];
  if (!assessment) {
    throw new Error(
      `Required assessment "${requirement.assessmentId}" is not published`,
    );
  }
  if (
    assessment.scope !== expected.scope ||
    assessment.courseId !== expected.courseId ||
    assessment.moduleId !== expected.moduleId ||
    assessment.lessonId !== expected.lessonId
  ) {
    throw new Error(
      `Required assessment "${requirement.assessmentId}" does not match its curriculum scope`,
    );
  }
}

function validateCurriculumRequirements(
  registry: readonly AssessmentDefinition[],
) {
  for (const path of learningPaths)
    for (const level of path.levels)
      for (const course of level.courses) {
        for (const requirement of course.assessmentRequirements ?? [])
          validateRequirement(requirement, registry, {
            courseId: course.id,
            scope: "course",
          });
        for (const curriculumModule of course.modules) {
          for (const requirement of curriculumModule.assessmentRequirements ??
            [])
            validateRequirement(requirement, registry, {
              courseId: course.id,
              moduleId: curriculumModule.id,
              scope: "module",
            });
          for (const lesson of curriculumModule.lessons)
            for (const requirement of lesson.assessmentRequirements ?? [])
              validateRequirement(requirement, registry, {
                courseId: course.id,
                lessonId: lesson.id,
                moduleId: curriculumModule.id,
                scope: "lesson",
              });
        }
      }
}

export function assertValidAssessmentRegistry(
  registry: readonly AssessmentDefinition[] = assessmentRegistry,
) {
  const versions = new Set<string>();

  for (const assessment of registry) {
    nonEmpty(assessment.id, "Assessment id");
    nonEmpty(assessment.title, `Assessment "${assessment.id}" title`);
    nonEmpty(
      assessment.governance.author,
      `Assessment "${assessment.id}" author`,
    );
    nonEmpty(
      assessment.governance.reviewer,
      `Assessment "${assessment.id}" reviewer`,
    );
    if (!assessment.governance.sources.length) {
      throw new Error(
        `Assessment "${assessment.id}" requires at least one source`,
      );
    }
    for (const source of assessment.governance.sources) {
      nonEmpty(source, `Assessment "${assessment.id}" source`);
    }
    const reviewedAt = Date.parse(assessment.governance.reviewedAt);
    const nextReviewAt = Date.parse(assessment.governance.nextReviewAt);
    if (!Number.isFinite(reviewedAt) || !Number.isFinite(nextReviewAt)) {
      throw new Error(`Assessment "${assessment.id}" has invalid review dates`);
    }
    if (nextReviewAt <= reviewedAt) {
      throw new Error(
        `Assessment "${assessment.id}" next review must follow its review date`,
      );
    }

    if (!Number.isInteger(assessment.version) || assessment.version <= 0) {
      throw new Error(`Assessment "${assessment.id}" has invalid version`);
    }
    if (
      !Number.isInteger(assessment.passingPercentage) ||
      assessment.passingPercentage < 1 ||
      assessment.passingPercentage > 100
    ) {
      throw new Error(
        `Assessment "${assessment.id}" has invalid passing percentage`,
      );
    }
    if (
      !Number.isInteger(assessment.retakeCooldownSeconds) ||
      assessment.retakeCooldownSeconds < 0 ||
      assessment.retakeCooldownSeconds > 3600
    ) {
      throw new Error(
        `Assessment "${assessment.id}" has invalid retake cooldown`,
      );
    }
    if (!assessment.questions.length) {
      throw new Error(`Assessment "${assessment.id}" has no questions`);
    }

    const key = `${assessment.id}@${assessment.version}`;
    if (versions.has(key))
      throw new Error(`Duplicate assessment version "${key}"`);
    versions.add(key);

    const questionIds = new Set<string>();
    for (const question of assessment.questions) {
      if (questionIds.has(question.id)) {
        throw new Error(
          `Duplicate question id "${question.id}" in "${assessment.id}"`,
        );
      }
      questionIds.add(question.id);
      validateQuestion(question);
    }

    if (assessment.status === "published")
      validateCurriculumReference(assessment);
  }

  validateCurriculumRequirements(registry);
}

export function getAssessment(id: string, version: number) {
  return assessmentRegistry.find(
    (assessment) => assessment.id === id && assessment.version === version,
  );
}

export function getCurrentPublishedAssessment(id: string) {
  return assessmentRegistry
    .filter(
      (assessment) => assessment.id === id && assessment.status === "published",
    )
    .sort((left, right) => right.version - left.version)[0];
}

export function getContinuableAssessment(id: string, version: number) {
  const assessment = getAssessment(id, version);
  return assessment && ["published", "retired"].includes(assessment.status)
    ? assessment
    : undefined;
}

assertValidAssessmentRegistry();
