import "server-only";
import {
  buildCryptoGlossary,
  getCryptoLessonTermSlugs,
} from "../lib/crypto-learning-aids";
import { cryptoLevel0Lessons } from "./lessons/crypto/level-0-lessons";
import { cryptoLevel1Lessons } from "./lessons/crypto/level-1-lessons";
import { cryptoLevel2Lessons } from "./lessons/crypto/level-2-lessons";
import { cryptoLevel8Lessons } from "./lessons/crypto/level-8-lessons";
import { cryptoLevel10Lessons } from "./lessons/crypto/level-10-lessons";
import { cryptoLevel9Lessons } from "./lessons/crypto/level-9-lessons";
import { cryptoLevel7Lessons } from "./lessons/crypto/level-7-lessons";
import { cryptoLevel6Lessons } from "./lessons/crypto/level-6-lessons";
import { cryptoLevel5Lessons } from "./lessons/crypto/level-5-lessons";
import { cryptoLevel4Lessons } from "./lessons/crypto/level-4-lessons";
import { cryptoLevel3Lessons } from "./lessons/crypto/level-3-lessons";
import { smcLevel0Lessons } from "./lessons/smc/level-0-lessons";
import { smcLevel1Lessons } from "./lessons/smc/level-1-lessons";
import { smcLevel2Lessons } from "./lessons/smc/level-2-lessons";
import { smcLevel3Lessons } from "./lessons/smc/level-3-lessons";
import { smcLevel4Lessons } from "./lessons/smc/level-4-lessons";
import { smcLevel5Lessons } from "./lessons/smc/level-5-lessons";
import { smcLevel6Lessons } from "./lessons/smc/level-6-lessons";
import { smcLevel7Lessons } from "./lessons/smc/level-7-lessons";
import { smcLevel8Lessons } from "./lessons/smc/level-8-lessons";
import { smcLevel9Lessons } from "./lessons/smc/level-9-lessons";
import { smcLevel10Lessons } from "./lessons/smc/level-10-lessons";
import { learningPathVisible } from "../lib/learning-path-visibility";

import { relationshipsThatCanChangeSections } from "./lessons/forex/relationships-that-can-change-sections";
import {
  blocks as level10Blocks0,
  metadata as level10Metadata0,
} from "./lessons/forex/relationships-that-can-change.mdx";
import { liquidityAndMarketPositioningSections } from "./lessons/forex/liquidity-and-market-positioning-sections";
import {
  blocks as level10Blocks1,
  metadata as level10Metadata1,
} from "./lessons/forex/liquidity-and-market-positioning.mdx";
import { reviewTheWholePortfolioSections } from "./lessons/forex/review-the-whole-portfolio-sections";
import {
  blocks as level10Blocks2,
  metadata as level10Metadata2,
} from "./lessons/forex/review-the-whole-portfolio.mdx";
import { writeAStrategyThatCanBeCheckedSections } from "./lessons/forex/write-a-strategy-that-can-be-checked-sections";
import {
  blocks as level9Blocks0,
  metadata as level9Metadata0,
} from "./lessons/forex/write-a-strategy-that-can-be-checked.mdx";
import { testWithoutLookingAheadSections } from "./lessons/forex/test-without-looking-ahead-sections";
import {
  blocks as level9Blocks1,
  metadata as level9Metadata1,
} from "./lessons/forex/test-without-looking-ahead.mdx";
import { readTheResultsHonestlySections } from "./lessons/forex/read-the-results-honestly-sections";
import {
  blocks as level9Blocks2,
  metadata as level9Metadata2,
} from "./lessons/forex/read-the-results-honestly.mdx";
import { emotionsAroundADecisionSections } from "./lessons/forex/emotions-around-a-decision-sections";
import {
  blocks as level8Blocks0,
  metadata as level8Metadata0,
} from "./lessons/forex/emotions-around-a-decision.mdx";
import { howThinkingCanGoWrongSections } from "./lessons/forex/how-thinking-can-go-wrong-sections";
import {
  blocks as level8Blocks1,
  metadata as level8Metadata1,
} from "./lessons/forex/how-thinking-can-go-wrong.mdx";
import { aRepeatablePracticeHabitSections } from "./lessons/forex/a-repeatable-practice-habit-sections";
import {
  blocks as level8Blocks2,
  metadata as level8Metadata2,
} from "./lessons/forex/a-repeatable-practice-habit.mdx";
import { economicNewsAndCurrencyDemandSections } from "./lessons/forex/economic-news-and-currency-demand-sections";
import {
  blocks as level7Blocks0,
  metadata as level7Metadata0,
} from "./lessons/forex/economic-news-and-currency-demand.mdx";
import { policyAndMarketRelationshipsSections } from "./lessons/forex/policy-and-market-relationships-sections";
import {
  blocks as level7Blocks1,
  metadata as level7Metadata1,
} from "./lessons/forex/policy-and-market-relationships.mdx";
import { useAnEconomicCalendarSafelySections } from "./lessons/forex/use-an-economic-calendar-safely-sections";
import {
  blocks as level7Blocks2,
  metadata as level7Metadata2,
} from "./lessons/forex/use-an-economic-calendar-safely.mdx";
import { describeStructureWithoutGuessingSections } from "./lessons/forex/describe-structure-without-guessing-sections";
import {
  blocks as level6Blocks0,
  metadata as level6Metadata0,
} from "./lessons/forex/describe-structure-without-guessing.mdx";
import { buildATestableObservationSections } from "./lessons/forex/build-a-testable-observation-sections";
import {
  blocks as level6Blocks1,
  metadata as level6Metadata1,
} from "./lessons/forex/build-a-testable-observation.mdx";
import { stopsTargetsAndAChecklistSections } from "./lessons/forex/stops-targets-and-a-checklist-sections";
import {
  blocks as level6Blocks2,
  metadata as level6Metadata2,
} from "./lessons/forex/stops-targets-and-a-checklist.mdx";
import { decideTheLossBeforeTheSizeSections } from "./lessons/forex/decide-the-loss-before-the-size-sections";
import {
  blocks as level5Blocks0,
  metadata as level5Metadata0,
} from "./lessons/forex/decide-the-loss-before-the-size.mdx";
import { marginLeverageAndDrawdownSections } from "./lessons/forex/margin-leverage-and-drawdown-sections";
import {
  blocks as level5Blocks1,
  metadata as level5Metadata1,
} from "./lessons/forex/margin-leverage-and-drawdown.mdx";
import { combinedExposureAndLosingStreaksSections } from "./lessons/forex/combined-exposure-and-losing-streaks-sections";
import {
  blocks as level5Blocks2,
  metadata as level5Metadata2,
} from "./lessons/forex/combined-exposure-and-losing-streaks.mdx";
import { averagesAndMomentumSections } from "./lessons/forex/averages-and-momentum-sections";
import {
  blocks as level4Blocks0,
  metadata as level4Metadata0,
} from "./lessons/forex/averages-and-momentum.mdx";
import { volatilityToolsSections } from "./lessons/forex/volatility-tools-sections";
import {
  blocks as level4Blocks1,
  metadata as level4Metadata1,
} from "./lessons/forex/volatility-tools.mdx";
import { levelsPatternsAndLimitsSections } from "./lessons/forex/levels-patterns-and-limits-sections";
import {
  blocks as level4Blocks2,
  metadata as level4Metadata2,
} from "./lessons/forex/levels-patterns-and-limits.mdx";
import type {
  LessonBlock,
  LessonDocument,
  LessonMetadata,
  LessonSection,
} from "./lesson-content";
import { selectPublishableLessons } from "./lesson-content";
import { buildLessonHref } from "./lesson-href";
import { snapshotLessonDocuments } from "../lib/content/import/shadow";
import { contentSnapshotRows } from "../lib/content/source";
import {
  level0Lesson1,
  level0Lesson2,
  level0Lesson3,
  level0Lesson4,
} from "./lessons/forex/level-0-sections";
import { relatedTermSlugs } from "../lib/related-learning";
import {
  blocks as draftSecurityBlocks,
  metadata as draftSecurityMetadata,
} from "./lessons/crypto/draft-security-basics.mdx";

import {
  blocks as bidAskBlocks,
  metadata as bidAskMetadata,
} from "./lessons/forex/bid-ask-spread.mdx";
import {
  blocks as currencyPairsBlocks,
  metadata as currencyPairsMetadata,
} from "./lessons/forex/currency-pairs.mdx";
import {
  blocks as participantsBlocks,
  metadata as participantsMetadata,
} from "./lessons/forex/market-participants.mdx";
import {
  blocks as pipsLotsBlocks,
  metadata as pipsLotsMetadata,
} from "./lessons/forex/pips-and-lots.mdx";
import {
  blocks as sessionsBlocks,
  metadata as sessionsMetadata,
} from "./lessons/forex/trading-sessions.mdx";
import {
  blocks as whatIsForexBlocks,
  metadata as whatIsForexMetadata,
} from "./lessons/forex/what-is-forex.mdx";
import { whatIsForexSections } from "./lessons/forex/what-is-forex-sections";

import { currencyPairsSections } from "./lessons/forex/currency-pairs-sections";

import { pipsAndLotsSections } from "./lessons/forex/pips-and-lots-sections";

import { bidAskSpreadSections } from "./lessons/forex/bid-ask-spread-sections";

import { tradingSessionsSections } from "./lessons/forex/trading-sessions-sections";

import { marketParticipantsSections } from "./lessons/forex/market-participants-sections";

import { choosingAProviderSections } from "./lessons/forex/choosing-a-forex-provider-sections";
import {
  blocks as choosingProviderBlocks,
  metadata as choosingProviderMetadata,
} from "./lessons/forex/choosing-a-forex-provider.mdx";
import { platformsAndDemoSections } from "./lessons/forex/platforms-and-demo-practice-sections";
import {
  blocks as platformsDemoBlocks,
  metadata as platformsDemoMetadata,
} from "./lessons/forex/platforms-and-demo-practice.mdx";
import { orderTypesAndExitsSections } from "./lessons/forex/order-types-and-exits-sections";
import {
  blocks as orderTypesBlocks,
  metadata as orderTypesMetadata,
} from "./lessons/forex/order-types-and-exits.mdx";
import { costsWithdrawalsAndSafetySections } from "./lessons/forex/costs-withdrawals-and-safety-sections";
import {
  blocks as costsSafetyBlocks,
  metadata as costsSafetyMetadata,
} from "./lessons/forex/costs-withdrawals-and-safety.mdx";

import { readAChartSections } from "./lessons/forex/read-a-chart-before-interpreting-it-sections";
import {
  blocks as readChartBlocks,
  metadata as readChartMetadata,
} from "./lessons/forex/read-a-chart-before-interpreting-it.mdx";
import { trendsAndLandmarksSections } from "./lessons/forex/trends-and-price-landmarks-sections";
import {
  blocks as trendsLandmarksBlocks,
  metadata as trendsLandmarksMetadata,
} from "./lessons/forex/trends-and-price-landmarks.mdx";
import { swingsAndBreakoutsSections } from "./lessons/forex/swings-breakouts-and-false-signals-sections";
import {
  blocks as swingsBreakoutsBlocks,
  metadata as swingsBreakoutsMetadata,
} from "./lessons/forex/swings-breakouts-and-false-signals.mdx";
import { volumeAndChartLimitsSections } from "./lessons/forex/volume-and-chart-limits-sections";
import {
  blocks as volumeLimitsBlocks,
  metadata as volumeLimitsMetadata,
} from "./lessons/forex/volume-and-chart-limits.mdx";

export type PublishedLesson = LessonMetadata & {
  blocks: LessonBlock[];
  sections?: LessonSection[];
  href: `/${string}`;
  id: string;
  introduction: string;
  keyPoints: string[];
};

function lessonDocument(
  metadata: LessonMetadata,
  blocks: LessonBlock[],
  sections?: LessonSection[],
): LessonDocument {
  return { blocks, metadata, ...(sections ? { sections } : {}) };
}

const allLessonDocuments = [
  ...cryptoLevel0Lessons,
  level0Lesson1,
  level0Lesson2,
  level0Lesson3,
  level0Lesson4,
  lessonDocument(whatIsForexMetadata, whatIsForexBlocks, whatIsForexSections),
  lessonDocument(
    currencyPairsMetadata,
    currencyPairsBlocks,
    currencyPairsSections,
  ),
  lessonDocument(pipsLotsMetadata, pipsLotsBlocks, pipsAndLotsSections),
  lessonDocument(bidAskMetadata, bidAskBlocks, bidAskSpreadSections),
  lessonDocument(sessionsMetadata, sessionsBlocks, tradingSessionsSections),
  lessonDocument(
    participantsMetadata,
    participantsBlocks,
    marketParticipantsSections,
  ),
  lessonDocument(
    choosingProviderMetadata,
    choosingProviderBlocks,
    choosingAProviderSections,
  ),
  lessonDocument(
    platformsDemoMetadata,
    platformsDemoBlocks,
    platformsAndDemoSections,
  ),
  lessonDocument(
    orderTypesMetadata,
    orderTypesBlocks,
    orderTypesAndExitsSections,
  ),
  lessonDocument(
    costsSafetyMetadata,
    costsSafetyBlocks,
    costsWithdrawalsAndSafetySections,
  ),
  lessonDocument(readChartMetadata, readChartBlocks, readAChartSections),
  lessonDocument(
    trendsLandmarksMetadata,
    trendsLandmarksBlocks,
    trendsAndLandmarksSections,
  ),
  lessonDocument(
    swingsBreakoutsMetadata,
    swingsBreakoutsBlocks,
    swingsAndBreakoutsSections,
  ),
  lessonDocument(
    volumeLimitsMetadata,
    volumeLimitsBlocks,
    volumeAndChartLimitsSections,
  ),
  lessonDocument(level4Metadata0, level4Blocks0, averagesAndMomentumSections),
  lessonDocument(level4Metadata1, level4Blocks1, volatilityToolsSections),
  lessonDocument(
    level4Metadata2,
    level4Blocks2,
    levelsPatternsAndLimitsSections,
  ),
  lessonDocument(
    level5Metadata0,
    level5Blocks0,
    decideTheLossBeforeTheSizeSections,
  ),
  lessonDocument(
    level5Metadata1,
    level5Blocks1,
    marginLeverageAndDrawdownSections,
  ),
  lessonDocument(
    level5Metadata2,
    level5Blocks2,
    combinedExposureAndLosingStreaksSections,
  ),
  lessonDocument(
    level6Metadata0,
    level6Blocks0,
    describeStructureWithoutGuessingSections,
  ),
  lessonDocument(
    level6Metadata1,
    level6Blocks1,
    buildATestableObservationSections,
  ),
  lessonDocument(
    level6Metadata2,
    level6Blocks2,
    stopsTargetsAndAChecklistSections,
  ),
  lessonDocument(
    level7Metadata0,
    level7Blocks0,
    economicNewsAndCurrencyDemandSections,
  ),
  lessonDocument(
    level7Metadata1,
    level7Blocks1,
    policyAndMarketRelationshipsSections,
  ),
  lessonDocument(
    level7Metadata2,
    level7Blocks2,
    useAnEconomicCalendarSafelySections,
  ),
  lessonDocument(
    level8Metadata0,
    level8Blocks0,
    emotionsAroundADecisionSections,
  ),
  lessonDocument(level8Metadata1, level8Blocks1, howThinkingCanGoWrongSections),
  lessonDocument(
    level8Metadata2,
    level8Blocks2,
    aRepeatablePracticeHabitSections,
  ),
  lessonDocument(
    level9Metadata0,
    level9Blocks0,
    writeAStrategyThatCanBeCheckedSections,
  ),
  lessonDocument(
    level9Metadata1,
    level9Blocks1,
    testWithoutLookingAheadSections,
  ),
  lessonDocument(
    level9Metadata2,
    level9Blocks2,
    readTheResultsHonestlySections,
  ),
  lessonDocument(
    level10Metadata0,
    level10Blocks0,
    relationshipsThatCanChangeSections,
  ),
  lessonDocument(
    level10Metadata1,
    level10Blocks1,
    liquidityAndMarketPositioningSections,
  ),
  lessonDocument(
    level10Metadata2,
    level10Blocks2,
    reviewTheWholePortfolioSections,
  ),
  ...cryptoLevel1Lessons,
  ...cryptoLevel2Lessons,
  ...cryptoLevel3Lessons,
  ...cryptoLevel4Lessons,
  ...cryptoLevel5Lessons,
  ...cryptoLevel6Lessons,
  ...cryptoLevel7Lessons,
  ...cryptoLevel8Lessons,
  ...cryptoLevel9Lessons,
  ...cryptoLevel10Lessons,
  lessonDocument(draftSecurityMetadata, draftSecurityBlocks),
  ...smcLevel0Lessons,
  ...smcLevel1Lessons,
  ...smcLevel2Lessons,
  ...smcLevel3Lessons,
  ...smcLevel4Lessons,
  ...smcLevel5Lessons,
  ...smcLevel6Lessons,
  ...smcLevel7Lessons,
  ...smcLevel8Lessons,
  ...smcLevel9Lessons,
  ...smcLevel10Lessons,
];

export { buildLessonHref };

// SMC-a: lessons of a hidden learning path stay out of every public list.
const documentsWithTerms = allLessonDocuments
  .filter((document) => learningPathVisible(document.metadata.learningPath))
  .map((document) =>
    document.metadata.learningPath === "crypto"
      ? {
          ...document,
          metadata: {
            ...document.metadata,
            relatedTermSlugs: getCryptoLessonTermSlugs(document),
          },
        }
      : document,
  );
// MP05c-2: lessons are ordered by one explicit rule for both sources: learning path in the
// curriculum's order, then level, then (in selectPublishableLessons) position. Ties keep their
// source order, which is curriculum order for the store.
export const lessonPathOrder = ["forex", "crypto", "smc"] as const;
const levelNumber = (level: string) =>
  Number(/^level-(\d+)$/.exec(level)?.[1] ?? 1e9);
const inCurriculumOrder = (documents: readonly LessonDocument[]) =>
  [...documents].sort(
    (a, b) =>
      lessonPathOrder.indexOf(a.metadata.learningPath) -
        lessonPathOrder.indexOf(b.metadata.learningPath) ||
      levelNumber(a.metadata.level) - levelNumber(b.metadata.level),
  );

// MP05c-2: under the snapshot source, lessons are the approved store rows, through the same
// publication pipeline (validation, references and ordering) as the code documents.
const snapshotRows = contentSnapshotRows();
const sourceDocuments = inCurriculumOrder(
  snapshotRows ? snapshotLessonDocuments(snapshotRows) : documentsWithTerms,
);
const cryptoTermSlugs = sourceDocuments
  .filter(
    (document) =>
      document.metadata.learningPath === "crypto" &&
      document.metadata.status === "published" &&
      document.metadata.approved,
  )
  .flatMap((document) => document.metadata.relatedTermSlugs);
export const publishedLessons: PublishedLesson[] = selectPublishableLessons(
  sourceDocuments,
  { validTermSlugs: [...relatedTermSlugs, ...cryptoTermSlugs] },
).map(({ blocks, metadata, sections }) => ({
  ...metadata,
  blocks,
  sections,
  href: buildLessonHref(metadata),
  id: metadata.slug,
  introduction: metadata.description,
  keyPoints: blocks
    .filter((block) => block.type === "keyPoint")
    .flatMap((block) => block.points),
}));

export const cryptoGlossaryEntries = buildCryptoGlossary(
  publishedLessons.map((lesson) => ({
    metadata: lesson,
    blocks: lesson.blocks,
    href: lesson.href,
  })),
);

type PublishedLessonSelector = {
  course?: string;
  learningPath: LessonMetadata["learningPath"];
  level?: string;
  module?: string;
};

export function getPublishedLessons({
  course,
  learningPath,
  level,
  module,
}: PublishedLessonSelector) {
  return publishedLessons.filter(
    (lesson) =>
      lesson.learningPath === learningPath &&
      (level === undefined || lesson.level === level) &&
      (course === undefined || lesson.course === course) &&
      (module === undefined || lesson.module === module),
  );
}

export const forexLessonDocuments = getPublishedLessons({
  learningPath: "forex",
});
export const cryptoLessonDocuments = getPublishedLessons({
  learningPath: "crypto",
});

export function getPublishedLesson(
  path: "crypto" | "forex" | "smc",
  slug: string,
) {
  return publishedLessons.find(
    (lesson) => lesson.learningPath === path && lesson.slug === slug,
  );
}
