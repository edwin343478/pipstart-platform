import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-d: the Smart Money Concepts Level 4 quiz, served at /learn/smc/level-4/quiz.
export const smcImbalanceQuizV1: AssessmentDefinition = {
  id: "smc-imbalance-quiz",
  version: 1,
  title: "Gaps and Voids quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-imbalance",
  moduleId: "smc-gaps-and-voids",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-11-30",
    nextReviewAt: "2027-05-30",
    sources: [
      "PipStart: Fair value gaps: the three-candle rule",
      "PipStart: Inverse gaps and the gap midpoint",
      "PipStart: Liquidity voids and price gaps",
      "PipStart: Which gaps hold",
    ],
  },
  questions: [
    {
      id: "smc-l4-cause-effect",
      prompt: "In this path, how are imbalance and inefficiency related?",
      explanation:
        "Imbalance is the cause, one side far more urgent than the other; inefficiency is the effect, a range of prices barely traded.",
      type: "single-choice",
      choices: [
        { id: "a", label: "They mean exactly the same thing" },
        {
          id: "b",
          label: "Imbalance is the cause; inefficiency is the effect",
        },
        { id: "c", label: "Inefficiency causes imbalance" },
        { id: "d", label: "Neither appears on a chart" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l4-bull-gap",
      prompt:
        "Candle 1 high is 1.1050 and candle 3 low is 1.1062. What is there?",
      explanation:
        "Candle 3's low is above candle 1's high, so there is a bullish gap from 1.1050 to 1.1062: 12 pips.",
      type: "single-choice",
      choices: [
        { id: "a", label: "No gap" },
        { id: "b", label: "A bearish gap of 12 pips" },
        { id: "c", label: "A bullish gap of 12 pips" },
        { id: "d", label: "A liquidity void" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l4-bear-gap",
      prompt: "Which condition defines a bearish fair value gap?",
      explanation:
        "Candle 3's high stays below candle 1's low; the gap runs from candle 3's high to candle 1's low.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Candle 3's high is below candle 1's low" },
        { id: "b", label: "Candle 3's low is above candle 1's high" },
        { id: "c", label: "Candle 2 is red" },
        { id: "d", label: "Candle 1 and candle 3 overlap" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l4-confirmed",
      prompt: "A gap is confirmed as soon as candle 2 closes.",
      explanation:
        "False. It is confirmed only when candle 3 closes, because candle 3 can still trade back into candle 1's range.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l4-midpoint",
      prompt:
        "A bullish gap runs from 1.2410 to 1.2426. Where is its midpoint?",
      explanation: "(1.2426 + 1.2410) ÷ 2 = 1.2418.",
      type: "single-choice",
      choices: [
        { id: "a", label: "1.2410" },
        { id: "b", label: "1.2418" },
        { id: "c", label: "1.2426" },
        { id: "d", label: "1.2436" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l4-inverse",
      prompt: "What turns a bullish gap into an inverse gap?",
      explanation:
        "A candle body closing below the whole gap. A wick through it that closes back inside leaves the gap intact.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A wick into the gap" },
        { id: "b", label: "A body close below the whole gap" },
        { id: "c", label: "A return to the midpoint" },
        { id: "d", label: "Any red candle" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l4-void",
      prompt: "What is a liquidity void?",
      explanation:
        "A run of two or more large same-direction candles with small wicks, leaving stacked gaps. Voids are often revisited to about 50% first.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A range with no trend" },
        { id: "b", label: "Stacked gaps left by a run of large candles" },
        {
          id: "c",
          label: "A gap between Friday's close and Monday's open only",
        },
        { id: "d", label: "Equal highs with stops above" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l4-filters",
      prompt: "Which make a bullish gap more worth acting on?",
      explanation:
        "With the trend, part of the move that broke structure, and in discount of the dealing range. A gap in premium is buying high.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "It points in the trend's direction" },
        { id: "b", label: "The move that left it broke structure" },
        { id: "c", label: "It sits in discount of the dealing range" },
        { id: "d", label: "It sits in premium of the dealing range" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
    {
      id: "smc-l4-one-time",
      prompt:
        "Price returned into a bullish gap yesterday and rallied. Today it falls back to the same gap. What does the one-time-use rule say?",
      explanation:
        "The gap is spent: its orders were used on the first return, so it is not planned for a second trade.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Buy again; the gap held once" },
        { id: "b", label: "The gap is spent; look for the next one" },
        { id: "c", label: "Sell at the gap" },
        { id: "d", label: "Wait for the midpoint" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l4-target",
      prompt:
        "In an uptrend, an open bearish gap sits above the current high. How can it be used?",
      explanation:
        "As a target: price often travels to fill open gaps ahead of it in the trend's direction.",
      type: "single-choice",
      choices: [
        { id: "a", label: "As a place to sell immediately" },
        { id: "b", label: "As a target for a buy" },
        { id: "c", label: "As the strong low" },
        { id: "d", label: "It has no use" },
      ],
      correctChoiceIds: ["b"],
    },
  ],
};
