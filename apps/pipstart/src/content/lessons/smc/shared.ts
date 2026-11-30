// SMC-b: shared helpers for the Smart Money Concepts lessons of Level 1 onwards. Lessons follow
// the Forex Level 1 format: prose in section blocks, fewer and fuller sections, a practice
// section of exercises with a worked-answer table, and a "Before moving on" checklist.
import type {
  LessonBlock,
  LessonDocument,
  LessonMetadata,
  LessonSection,
} from "../../lesson-content";
import { flattenSections } from "../../lesson-content";

export const smcSources = [
  {
    title: "CFTC — Eight Things You Should Know Before Trading Forex",
    url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html",
  },
  {
    title: "SEC Investor Bulletin — Foreign Currency Exchange Trading",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/foreign",
  },
  {
    title: "CME Group — Technical Analysis",
    url: "https://www.cmegroup.com/education/courses/technical-analysis",
  },
] as const satisfies LessonMetadata["sources"];

export const smcRiskNotice = {
  type: "riskNotice",
  children:
    "Smart Money Concepts describe how some traders read charts; they do not guarantee results. The charts in this lesson are illustrations, not real market data. Trading carries a risk of loss, and leverage can make losses larger. Practise on a demo account first.",
} as const satisfies LessonBlock;

export function smcCommon(level: string, course: string, module: string) {
  return {
    affiliateDisclosureRequired: false,
    approved: true,
    author: "PipStart Curriculum Team",
    course,
    learningPath: "smc",
    level,
    module,
    publishedDate: "2026-11-30",
    relatedTermSlugs: [],
    reviewer: "PipStart Course Owner",
    reviewDate: "2026-11-30",
    riskWarningRequired: true,
    sources: [...smcSources],
    status: "published",
  } as const satisfies Partial<LessonMetadata>;
}

/** Lesson prose, rendered like Forex Level 1. */
export const prose = (...paragraphs: string[]): LessonBlock => ({
  type: "section",
  title: "",
  paragraphs,
});

/** A chart from public/images/lessons/smc (all are 1520 × 680). */
export const chart = (
  name: string,
  alt: string,
  caption: string,
): LessonBlock => ({
  type: "diagram",
  src: `/images/lessons/smc/${name}.svg`,
  alt,
  caption,
  width: 1520,
  height: 680,
});

type PracticeItem = {
  prompt: string;
  label: string;
  answer: string;
  shows: string;
};

/** The Forex Level 1 practice format: exercises, then a worked-answer table. */
export function practiceSection(
  items: PracticeItem[],
  closing: string,
): LessonSection {
  return {
    title: "Practice and answers",
    shortTitle: "Practice",
    blocks: [
      ...items.map((item): LessonBlock => ({
        type: "exercise",
        prompt: item.prompt,
      })),
      {
        type: "comparisonTable",
        caption: "Check your answers after trying them",
        columns: ["Question", "Worked answer", "What it shows"],
        rows: items.map((item) => [item.label, item.answer, item.shows]),
      },
      prose(closing),
    ],
  };
}

/** The Forex Level 1 final section. */
export function beforeMovingOn(
  points: string[],
  takeaway: string,
  next: string,
): LessonSection {
  return {
    title: "Before moving on",
    shortTitle: "Final check",
    blocks: [
      {
        type: "keyPoint",
        checklist: true,
        title: "Explain these in your own words",
        points,
      },
      { type: "takeaway", children: takeaway },
      prose(next),
      smcRiskNotice,
    ],
  };
}

export const smcLesson = (
  metadata: LessonMetadata,
  sections: LessonSection[],
): LessonDocument => ({
  blocks: flattenSections(sections),
  metadata,
  sections,
});
