import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-h: the Smart Money Concepts Level 8 quiz, served at /learn/smc/level-8/quiz.
export const smcBiasQuizV1: AssessmentDefinition = {
  id: "smc-bias-quiz",
  version: 1,
  title: "Reading the Bigger Picture quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-bias-and-top-down",
  moduleId: "smc-reading-the-bigger-picture",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-12-01",
    nextReviewAt: "2027-06-01",
    sources: [
      "PipStart: Daily bias and the Power of Three",
      "PipStart: Context before any entry",
      "PipStart: Top-down analysis and timeframe pairs",
      "PipStart: Sessions and time windows",
      "PipStart: A weekly outlook routine",
    ],
  },
  questions: [
    {
      id: "smc-l8-close-above",
      prompt:
        "Today's candle closes above the previous day's high. What does that suggest for tomorrow?",
      explanation:
        "A body close beyond the previous high is acceptance of higher prices, so the next day leans towards continuation higher.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A lean higher" },
        { id: "b", label: "A lean lower" },
        { id: "c", label: "No read at all" },
        { id: "d", label: "A guaranteed rally" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l8-wick-above",
      prompt:
        "Today trades above the previous day's high but closes back inside the range. What is the lean for tomorrow?",
      explanation:
        "The higher prices were rejected: a wick beyond the extreme with a close inside leans towards a reversal, so lower.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Higher" },
        { id: "b", label: "Lower" },
        { id: "c", label: "None" },
        { id: "d", label: "Sideways for a week" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l8-power-of-three",
      prompt:
        "On a day with a bullish bias, where does the Power of Three suggest price often trades first?",
      explanation:
        "Below the daily open, sweeping the early lows (manipulation), before the real rally (distribution).",
      type: "single-choice",
      choices: [
        { id: "a", label: "Straight up from the open" },
        { id: "b", label: "Below the daily open, sweeping the early lows" },
        { id: "c", label: "Exactly at the previous day's close" },
        { id: "d", label: "Nowhere; it stays flat all day" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l8-liquidity-range",
      prompt:
        "In a bullish range, sell-side liquidity rests below the strong low. Is it relevant for the next move?",
      explanation:
        "False. It sits outside the current range and only matters if structure turns bearish with a close below the strong low.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l8-order-of-work",
      prompt: "In which order is context read before an entry?",
      explanation:
        "Structure, then range position, then liquidity, then zones, and only then the entry trigger.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Zone, entry, structure, liquidity" },
        { id: "b", label: "Entry, zone, range, structure" },
        { id: "c", label: "Structure, range, liquidity, zones, entry" },
        { id: "d", label: "Liquidity, entry, zone, structure" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l8-pairs",
      prompt:
        "Which of these are common timeframe pairs for top-down analysis?",
      explanation:
        "Four hours with fifteen minutes and one hour with five minutes are common pairs; the lower timeframe is roughly a quarter to a twelfth of the higher one.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "Four hours with fifteen minutes" },
        { id: "b", label: "One hour with five minutes" },
        { id: "c", label: "Daily with one minute" },
        { id: "d", label: "Fifteen minutes with four hours" },
      ],
      correctChoiceIds: ["a", "b"],
    },
    {
      id: "smc-l8-handover",
      prompt:
        "Price is inside a four-hour bullish POI. On fifteen minutes, which level marks the change of character when closed above?",
      explanation:
        "The inducement of the falling fifteen-minute leg, above its latest pullback high. With no clear major inducement, use the fifteen-minute range high.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The four-hour range high" },
        { id: "b", label: "The fifteen-minute inducement of the falling leg" },
        { id: "c", label: "The daily open" },
        { id: "d", label: "The lowest wick in the zone" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l8-windows",
      prompt:
        "Which New York times are the two time windows used in this path?",
      explanation:
        "London from 02:00 to 05:00 and New York from 07:00 to 10:00, New York time.",
      type: "single-choice",
      choices: [
        { id: "a", label: "00:00 to 03:00 and 12:00 to 15:00" },
        { id: "b", label: "02:00 to 05:00 and 07:00 to 10:00" },
        { id: "c", label: "05:00 to 08:00 and 14:00 to 17:00" },
        { id: "d", label: "Any time the market is open" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l8-asia-sweep",
      prompt:
        "Your bias is bullish and it is the London window. What must happen before a buy?",
      explanation:
        "A key liquidity level, usually the Asia low, must be swept first. No sweep, no trade.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The Asia high must be taken" },
        { id: "b", label: "The Asia low must be swept" },
        { id: "c", label: "Nothing; buy at the London open" },
        { id: "d", label: "A news release must come out" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l8-dollar-index",
      prompt:
        "The dollar index is rejected at a daily supply zone. Which pairs does that tend to favour rising?",
      explanation:
        "A weaker dollar tends to lift pairs with the dollar second, such as EUR/USD and GBP/USD, and to weigh on pairs with the dollar first, such as USD/JPY.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "EUR/USD" },
        { id: "b", label: "GBP/USD" },
        { id: "c", label: "USD/JPY" },
        { id: "d", label: "USD/CHF" },
      ],
      correctChoiceIds: ["a", "b"],
    },
  ],
};
