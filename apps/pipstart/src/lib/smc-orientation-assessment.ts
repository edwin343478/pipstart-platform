import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-a: the Smart Money Concepts Level 0 quiz, served at /learn/smc/level-0/quiz.
export const smcOrientationQuizV1: AssessmentDefinition = {
  id: "smc-orientation-quiz",
  version: 1,
  title: "Orientation and Honest Limits quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-orientation",
  moduleId: "smc-orientation-and-honest-limits",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-11-30",
    nextReviewAt: "2027-05-30",
    sources: [
      "PipStart: What Smart Money Concepts claim, and the language they use",
      "PipStart: How price really moves: orders, auctions and candles",
      "PipStart: Risks, myths and a map of the path",
    ],
  },
  questions: [
    {
      id: "smc-liquidity-meaning",
      prompt: "What does Smart Money Concepts mean by liquidity?",
      explanation:
        "Liquidity is the resting orders, such as stop losses, take-profit orders and pending entries, that gather just beyond obvious highs and lows.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The amount of money in a trading account" },
        {
          id: "b",
          label:
            "Resting orders that gather just beyond obvious highs and lows",
        },
        { id: "c", label: "The speed at which a candle forms" },
        { id: "d", label: "A guarantee that price will reverse" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-body-close",
      prompt:
        "A candle's wick trades above the previous high, but its body closes below it. Under this path's rules, what is it?",
      explanation:
        "This path requires a full candle body close beyond the level for a break of structure. A wick through it that closes back inside is a sweep.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A break of structure" },
        { id: "b", label: "A change of character" },
        { id: "c", label: "A sweep, not a break" },
        { id: "d", label: "A fair value gap" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-choch",
      prompt: "In an uptrend, what is a change of character?",
      explanation:
        "A change of character is a body close beyond the low that produced the latest high, against the trend. A close above the previous high is a break of structure instead.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A body close above the previous high" },
        {
          id: "b",
          label: "A body close below the low that produced the latest high",
        },
        { id: "c", label: "Any red candle" },
        { id: "d", label: "A wick below a recent low" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-order-block-conditions",
      prompt: "Which conditions make an order block valid in this path?",
      explanation:
        "A valid order block left a fair value gap, led to a break of structure and has not been revisited. Candle colour alone is not a condition.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "The move away from it left a fair value gap" },
        { id: "b", label: "The move away from it broke structure" },
        { id: "c", label: "Price has not returned to it yet" },
        { id: "d", label: "It is always a green candle" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
    {
      id: "smc-fvg-width",
      prompt:
        "Candle 1 high is 1.0850 and candle 3 low is 1.0868. How wide is the bullish fair value gap?",
      explanation:
        "Candle 3's low is above candle 1's high, so the gap runs from 1.0850 to 1.0868: 18 pips.",
      type: "single-choice",
      choices: [
        { id: "a", label: "There is no gap" },
        { id: "b", label: "8 pips" },
        { id: "c", label: "18 pips" },
        { id: "d", label: "68 pips" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-aggressive-order",
      prompt:
        "Sell orders of 5, 12 and 30 lots rest at three rising prices. An aggressive buyer takes 20 lots. What happens?",
      explanation:
        "The first 5 and 12 lots fill at the first two prices and the last 3 fill at the third, so price rises three levels.",
      type: "single-choice",
      choices: [
        { id: "a", label: "All 20 lots fill at the first price" },
        {
          id: "b",
          label: "The order fills across three levels and price rises",
        },
        { id: "c", label: "The order is refused" },
        { id: "d", label: "Price falls" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-sees-banks",
      prompt: "Smart Money Concepts show you what banks are actually doing.",
      explanation:
        "False. The chart shows only price and time; statements about large participants are interpretations, used here to organise the chart.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-entry-styles",
      prompt: "Which entry does this path call conservative?",
      explanation:
        "Waiting for a lower-timeframe reversal before entering is the conservative entry. A limit order resting at the zone is the aggressive entry.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A limit order resting at the zone" },
        {
          id: "b",
          label: "Waiting for a lower-timeframe reversal before entering",
        },
        { id: "c", label: "Entering at any price without a stop" },
        { id: "d", label: "Doubling the position after a loss" },
      ],
      correctChoiceIds: ["b"],
    },
  ],
};
