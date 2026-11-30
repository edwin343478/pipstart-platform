import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-c: the Smart Money Concepts Level 3 quiz, served at /learn/smc/level-3/quiz.
export const smcLiquidityQuizV1: AssessmentDefinition = {
  id: "smc-liquidity-quiz",
  version: 1,
  title: "Liquidity quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-liquidity",
  moduleId: "smc-where-orders-rest",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-11-30",
    nextReviewAt: "2027-05-30",
    sources: [
      "PipStart: What liquidity is: buy-side and sell-side",
      "PipStart: Where liquidity rests: equal levels, lines and sessions",
      "PipStart: Engineered liquidity",
      "PipStart: Internal and external range liquidity",
      "PipStart: Sweep or run: reversal fuel or continuation fuel",
      "PipStart: Marking key liquidity levels",
    ],
  },
  questions: [
    {
      id: "smc-l3-orders",
      prompt: "Which orders make up liquidity in SMC?",
      explanation:
        "Pending entries, stop losses and take-profit orders are all resting orders that other trades can fill against.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "Pending entry orders" },
        { id: "b", label: "Stop losses" },
        { id: "c", label: "Take-profit orders" },
        { id: "d", label: "The balance of a trading account" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
    {
      id: "smc-l3-bsl",
      prompt: "What is buy-side liquidity?",
      explanation:
        "Buy orders resting above highs: stop losses of sellers and breakout buy orders. Large sellers can fill against it.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A signal to buy" },
        { id: "b", label: "Buy orders resting above highs" },
        { id: "c", label: "Sell orders resting below lows" },
        { id: "d", label: "The spread on a buy order" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l3-short-stop",
      prompt: "A stop loss on a short position is a sell order.",
      explanation:
        "False. Closing a short position means buying, so its stop loss is a buy order. That is why short sellers' stops form buy-side liquidity above highs.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l3-equal-highs",
      prompt: "Why do equal highs tend to hold a large pool of liquidity?",
      explanation:
        "Each touch adds traders who sell the level with stops just above it, and breakout traders wait above it too.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Because price can never break them" },
        {
          id: "b",
          label: "Each touch adds stops and breakout orders just above",
        },
        { id: "c", label: "Because banks place orders there" },
        { id: "d", label: "Because they are always on the daily chart" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l3-session",
      prompt:
        "Which pattern do the sources often describe around the London open?",
      explanation:
        "Price trades beyond one side of the Asian range, taking the orders there, before the main move of the day.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Price never leaves the Asian range" },
        {
          id: "b",
          label: "Price trades beyond one side of the Asian range first",
        },
        { id: "c", label: "Price always rises at the London open" },
        { id: "d", label: "Session levels hold no orders" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l3-engineered",
      prompt:
        "In a bullish range, where is the engineered liquidity this path teaches?",
      explanation:
        "Below the low of the last valid pullback just before the extreme zone. It is usually taken last, on the way into the zone.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Above the range high" },
        {
          id: "b",
          label: "Below the last valid pullback before the extreme zone",
        },
        { id: "c", label: "At the inducement" },
        { id: "d", label: "Below the strong low" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l3-context",
      prompt:
        "In an uptrend with the strong low holding, which pool is NOT the next draw?",
      explanation:
        "The sell-side liquidity below the strong low is outside the current range. While the trend holds, the draw is buy-side above the high.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Buy-side liquidity above the high" },
        { id: "b", label: "Internal liquidity inside the range" },
        { id: "c", label: "Sell-side liquidity below the strong low" },
        { id: "d", label: "Equal highs just above the high" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l3-sweep",
      prompt:
        "Equal lows sit at 1.3150. A candle trades to 1.3141 and closes at 1.3158. What is it?",
      explanation:
        "A sweep: price traded beyond the level and closed back inside.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A run" },
        { id: "b", label: "A sweep" },
        { id: "c", label: "A break of structure" },
        { id: "d", label: "An inducement" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l3-strong-sweep",
      prompt: "What makes a sweep most convincing as a reversal?",
      explanation:
        "A change of character on your timeframe after the sweep shows that control has passed.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A longer wick" },
        { id: "b", label: "A change of character that follows it" },
        { id: "c", label: "That it happened during major news" },
        { id: "d", label: "That it is against a strong trend" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l3-against-you",
      prompt:
        "Your planned buy has its stop just below untouched equal lows. What does this level suggest?",
      explanation:
        "The stop is inside the pool. Wait for the pool to be swept and for structure to confirm, or reconsider the trade.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Enter now; equal lows are strong support" },
        { id: "b", label: "Wait for the pool to be taken first" },
        { id: "c", label: "Move the stop closer to entry" },
        { id: "d", label: "Remove the stop" },
      ],
      correctChoiceIds: ["b"],
    },
  ],
};
