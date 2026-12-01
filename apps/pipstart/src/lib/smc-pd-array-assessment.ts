import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-f: the Smart Money Concepts Level 6 quiz, served at /learn/smc/level-6/quiz.
export const smcPdArrayQuizV1: AssessmentDefinition = {
  id: "smc-pd-array-quiz",
  version: 1,
  title: "Breakers and Zones quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-pd-arrays",
  moduleId: "smc-breakers-and-zones",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-12-01",
    nextReviewAt: "2027-06-01",
    sources: [
      "PipStart: Breaker blocks",
      "PipStart: Mitigation blocks",
      "PipStart: Rejection blocks",
      "PipStart: Supply and demand zones",
    ],
  },
  questions: [
    {
      id: "smc-l6-breaker",
      prompt:
        "Price trades above a swing high, then a candle body closes below the swing low. What does the last down-close candle at that low become?",
      explanation:
        "A bearish breaker: the old bullish zone failed after a liquidity run and a body close, so it flips to a selling zone.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A bullish order block" },
        { id: "b", label: "A bearish breaker block" },
        { id: "c", label: "A bearish rejection block" },
        { id: "d", label: "A demand zone" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l6-breaker-wick",
      prompt:
        "After a sweep of the high, a candle wicks below the swing low but closes back above it. A bearish breaker has formed.",
      explanation:
        "False. A wick is a sweep, not a change of character. The breaker needs a body close below the low.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l6-unicorn",
      prompt: "What makes a breaker stronger?",
      explanation:
        "A fair value gap left by the breaking move that overlaps the breaker gives two reasons for a reaction in the same place.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A fair value gap overlapping it" },
        { id: "b", label: "Several earlier visits to it" },
        { id: "c", label: "Being against the higher-timeframe trend" },
        { id: "d", label: "A wick break instead of a close" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l6-mitigation-block",
      prompt: "How does a mitigation block differ from a breaker?",
      explanation:
        "In a mitigation block, price fails to reach the opposite swing before the break, so no liquidity was taken first.",
      type: "single-choice",
      choices: [
        { id: "a", label: "It needs no body close" },
        {
          id: "b",
          label: "Price fails to take the opposite swing before the break",
        },
        { id: "c", label: "It is always a fair value gap" },
        { id: "d", label: "It forms only on the daily chart" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l6-mb-risk",
      prompt: "Why is a mitigation block weaker than a breaker?",
      explanation:
        "The liquidity beyond the old swing has not been taken, so price can run through the block to collect it.",
      type: "single-choice",
      choices: [
        { id: "a", label: "It has no gap" },
        { id: "b", label: "Liquidity beyond the old swing is still untaken" },
        { id: "c", label: "It is always counter-trend" },
        { id: "d", label: "It cannot be marked" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l6-rejection-rule",
      prompt:
        "Which conditions define a bearish rejection block's swing candle?",
      explanation:
        "The middle candle of three has both the highest high and the highest close. Colour does not matter.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "It has the highest high of the three candles" },
        { id: "b", label: "It has the highest close of the three candles" },
        { id: "c", label: "It must be a red candle" },
        { id: "d", label: "It must leave a fair value gap" },
      ],
      correctChoiceIds: ["a", "b"],
    },
    {
      id: "smc-l6-rejection-zone",
      prompt:
        "A bearish rejection block candle has a body top of 1.1050 and a wick tip of 1.1074. Where is the middle of the zone?",
      explanation: "(1.1074 + 1.1050) ÷ 2 = 1.1062.",
      type: "single-choice",
      choices: [
        { id: "a", label: "1.1050" },
        { id: "b", label: "1.1062" },
        { id: "c", label: "1.1074" },
        { id: "d", label: "1.1086" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l6-demand",
      prompt: "What is a demand zone?",
      explanation:
        "The base, or range, just before a strong move up, where large buy orders are thought to have been filled.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Any low on the chart" },
        { id: "b", label: "The base just before a strong move up" },
        { id: "c", label: "The top of a strong move up" },
        { id: "d", label: "The midpoint of the range" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l6-trend-wins",
      prompt:
        "In a clear uptrend, price sits between demand below and supply above. Which is more likely to hold?",
      explanation:
        "The demand zone, because it agrees with the trend. Counter-trend zones tend to break.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The supply zone" },
        { id: "b", label: "The demand zone" },
        { id: "c", label: "Both equally" },
        { id: "d", label: "Neither" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l6-flip",
      prompt: "Which are parts of a valid reversal flip?",
      explanation:
        "A reaction from a significant zone, a reaction from and then a break of the next zone, a gap with a clear change of structure, and an unmitigated flip zone.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "Price reacted from the zone before breaking it" },
        { id: "b", label: "The break left a gap and changed structure" },
        { id: "c", label: "The flip zone is unmitigated" },
        { id: "d", label: "Price broke the zone without any reaction" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
  ],
};
