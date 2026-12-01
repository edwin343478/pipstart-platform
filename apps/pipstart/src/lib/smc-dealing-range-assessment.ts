import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-g: the Smart Money Concepts Level 7 quiz, served at /learn/smc/level-7/quiz.
export const smcDealingRangeQuizV1: AssessmentDefinition = {
  id: "smc-dealing-range-quiz",
  version: 1,
  title: "Ranges and Price Levels quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-dealing-ranges",
  moduleId: "smc-ranges-and-price-levels",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-12-01",
    nextReviewAt: "2027-06-01",
    sources: [
      "PipStart: Drawing the dealing range",
      "PipStart: Premium, discount and ranking PD arrays",
      "PipStart: The optimal trade entry zone",
    ],
  },
  questions: [
    {
      id: "smc-l7-range-swings",
      prompt: "Which swings define a bullish dealing range?",
      explanation:
        "The strong low the latest impulse started from and the high it reached, wick to wick, once that high is confirmed.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Any two internal swings" },
        {
          id: "b",
          label:
            "The impulse's strong low and its confirmed high, wick to wick",
        },
        { id: "c", label: "The opening and closing prices of the day" },
        { id: "d", label: "The two most recent candle bodies" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l7-equilibrium",
      prompt:
        "A bullish range runs from 1.2500 to 1.2620. Where is equilibrium?",
      explanation: "(1.2620 + 1.2500) ÷ 2 = 1.2560.",
      type: "single-choice",
      choices: [
        { id: "a", label: "1.2540" },
        { id: "b", label: "1.2560" },
        { id: "c", label: "1.2580" },
        { id: "d", label: "1.2620" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l7-confirmed",
      prompt:
        "You should fix the top of a bullish range as soon as price makes a new high.",
      explanation:
        "False. Wait until the high is confirmed by the inducement below it being taken; until then it may extend.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l7-choch-range",
      prompt:
        "Price closes below the strong low of a bullish range. What do you do with the range?",
      explanation:
        "It has failed: a change of character. Draw a new bearish range from the high the new move started from.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Keep it and buy at the low" },
        { id: "b", label: "Move its low down" },
        { id: "c", label: "Treat it as failed and draw a bearish range" },
        { id: "d", label: "Ignore the close" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l7-discount",
      prompt:
        "A bullish range runs from 0.6500 to 0.6580. A valid order block sits at 0.6560 to 0.6566. How should it be treated?",
      explanation:
        "Equilibrium is 0.6540, so the order block is in premium. Bullish zones are planned in discount.",
      type: "single-choice",
      choices: [
        { id: "a", label: "As a buy area, because it is valid" },
        { id: "b", label: "Not planned for, because it is in premium" },
        { id: "c", label: "As a sell area" },
        { id: "d", label: "As the strong low" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l7-why-discount",
      prompt: "Why buy in discount in a bullish range?",
      explanation:
        "Early buyers higher up are often liquidity for deeper pullbacks, the target is further away, and the stop is closer to the strong low.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "Early buyers high in the range are often swept" },
        { id: "b", label: "There is more room to the range high target" },
        { id: "c", label: "The stop is nearer the strong low" },
        { id: "d", label: "Price always turns in discount" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
    {
      id: "smc-l7-search-order",
      prompt:
        "In discount you find a breaker near equilibrium and an order block much deeper. Which do you look at first?",
      explanation:
        "The shallower breaker, because price reaches it more often; the deeper order block is next if it fails.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The breaker near equilibrium" },
        { id: "b", label: "The deeper order block" },
        { id: "c", label: "Neither; only the old low counts" },
        { id: "d", label: "Both at once with full risk each" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l7-ote-band",
      prompt: "Which retracement band is the optimal trade entry zone?",
      explanation:
        "From 62% to 79% of the impulse, with about 70.5% as its centre.",
      type: "single-choice",
      choices: [
        { id: "a", label: "0% to 25%" },
        { id: "b", label: "38% to 50%" },
        { id: "c", label: "62% to 79%" },
        { id: "d", label: "90% to 100%" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l7-ote-calc",
      prompt:
        "A bullish range runs from 1.3000 to 1.3100. Where is the 62% retracement level?",
      explanation: "1.3100 − 0.62 × 0.0100 = 1.3038.",
      type: "single-choice",
      choices: [
        { id: "a", label: "1.3021" },
        { id: "b", label: "1.3038" },
        { id: "c", label: "1.3050" },
        { id: "d", label: "1.3062" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l7-choch-weight",
      prompt:
        "A bearish leg's protected high was formed by a pullback that stayed in discount of the leg. How convincing is a change of character above it?",
      explanation:
        "Weak: sellers never defended a high in discount seriously. A high formed in premium or the OTE gives a far stronger change of character.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Very convincing" },
        { id: "b", label: "Weak" },
        { id: "c", label: "It is not a change of character at all" },
        { id: "d", label: "It depends only on candle colour" },
      ],
      correctChoiceIds: ["b"],
    },
  ],
};
