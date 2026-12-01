import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-j: the Smart Money Concepts Level 10 quiz, served at /learn/smc/level-10/quiz.
export const smcRiskPlanQuizV1: AssessmentDefinition = {
  id: "smc-risk-plan-quiz",
  version: 1,
  title: "Managing and Testing Trades quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-risk-and-plan",
  moduleId: "smc-managing-and-testing",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-12-01",
    nextReviewAt: "2027-06-01",
    sources: [
      "PipStart: Stop placement and position size",
      "PipStart: Targets and reward for risk",
      "PipStart: A rule-based trading plan",
      "PipStart: Backtesting without hindsight bias",
      "PipStart: Journaling, expectancy and when to stop",
    ],
  },
  questions: [
    {
      id: "smc-l10-invalidation",
      prompt: "Where does the stop loss go?",
      explanation:
        "A small, fixed buffer beyond the price where the reason for the trade no longer holds: the invalidation.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A fixed 20 pips from entry on every trade" },
        { id: "b", label: "Just beyond the point where the idea is wrong" },
        { id: "c", label: "Wherever gives the largest position" },
        { id: "d", label: "At the target, reversed" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l10-widen",
      prompt:
        "Moving a stop further away when price gets close to it is an acceptable way to manage a trade.",
      explanation:
        "False. A stop can move towards profit, never further away; widening it turns a planned loss into a larger, unplanned one.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l10-size",
      prompt:
        "A 10,000 account risks 1% with a 50-pip stop and a pip value of 10 per standard lot. What is the position size?",
      explanation: "100 ÷ (50 × 10) = 0.2 standard lots.",
      type: "single-choice",
      choices: [
        { id: "a", label: "0.1 lots" },
        { id: "b", label: "0.2 lots" },
        { id: "c", label: "1 lot" },
        { id: "d", label: "2 lots" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l10-breakeven-rate",
      prompt:
        "Before costs, what win rate does a method need to break even at 3R?",
      explanation: "1 ÷ (1 + 3) = 25%.",
      type: "single-choice",
      choices: [
        { id: "a", label: "10%" },
        { id: "b", label: "25%" },
        { id: "c", label: "33%" },
        { id: "d", label: "50%" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l10-extend",
      prompt:
        "When is extending part of a trade beyond its first target reasonable?",
      explanation:
        "Only for a trade that already qualified, in line with the higher-timeframe trend, from a major inducement, with a clear draw and path, and with the stop at breakeven.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Whenever the first target gives less than 2R" },
        {
          id: "b",
          label:
            "When a qualified trade is with the trend, from a major inducement, with a clear path to the next draw",
        },
        { id: "c", label: "On counter-trend trades" },
        { id: "d", label: "Never under any conditions" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l10-filter-order",
      prompt: "What is the order of the five-step trade filter?",
      explanation:
        "Bias, time window, liquidation, confirmation, entry. A failed step means no trade, or not yet.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Entry, confirmation, bias, time, liquidation" },
        {
          id: "b",
          label: "Bias, time window, liquidation, confirmation, entry",
        },
        { id: "c", label: "Liquidation, entry, bias, confirmation, time" },
        { id: "d", label: "Time, entry, bias, liquidation, confirmation" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l10-limits",
      prompt: "Which of these belong in a trading plan's limits?",
      explanation:
        "Risk per trade, a maximum number of open trades and a daily loss stop all protect the account. Doubling size after a loss does the opposite.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "A fixed risk per trade" },
        { id: "b", label: "A maximum number of open trades" },
        { id: "c", label: "A daily loss stop" },
        { id: "d", label: "Doubling the size after a loss" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
    {
      id: "smc-l10-hindsight",
      prompt: "How do you avoid hindsight bias in a backtest?",
      explanation:
        "Hide the future: replay or scroll candle by candle and make and record each decision before revealing the next candle.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Test only the months where the method worked" },
        {
          id: "b",
          label:
            "Move forward one candle at a time and decide before revealing the next",
        },
        {
          id: "c",
          label: "Look at the whole chart first, then mark the zones",
        },
        { id: "d", label: "Keep the sample to a dozen trades" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l10-expectancy",
      prompt:
        "Ten trades: 3 wins averaging 6R and 7 losses of 1R. What is the expectancy per trade?",
      explanation: "0.3 × 6 − 0.7 × 1 = 1.8 − 0.7 = +1.1R per trade.",
      type: "single-choice",
      choices: [
        { id: "a", label: "−0.4R" },
        { id: "b", label: "+0.3R" },
        { id: "c", label: "+1.1R" },
        { id: "d", label: "+1.8R" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l10-stop-method",
      prompt: "When should you stop using a method altogether?",
      explanation:
        "When a full sample, tested honestly and followed faithfully, shows a negative expectancy. A single bad week is not evidence.",
      type: "single-choice",
      choices: [
        { id: "a", label: "After one losing week" },
        { id: "b", label: "After any three losses in a row" },
        {
          id: "c",
          label:
            "When a full, honest, faithfully followed sample shows negative expectancy",
        },
        { id: "d", label: "Never; keep trading it whatever happens" },
      ],
      correctChoiceIds: ["c"],
    },
  ],
};
