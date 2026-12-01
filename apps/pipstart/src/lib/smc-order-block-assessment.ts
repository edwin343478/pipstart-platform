import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-e: the Smart Money Concepts Level 5 quiz, served at /learn/smc/level-5/quiz.
export const smcOrderBlockQuizV1: AssessmentDefinition = {
  id: "smc-order-block-quiz",
  version: 1,
  title: "Order Flow and Order Blocks quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-order-blocks",
  moduleId: "smc-zones-where-moves-start",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-12-01",
    nextReviewAt: "2027-06-01",
    sources: [
      "PipStart: Order flow and order blocks",
      "PipStart: A valid order block",
      "PipStart: Extreme and decisional POIs",
      "PipStart: Mitigation",
      "PipStart: Refining order blocks",
    ],
  },
  questions: [
    {
      id: "smc-l5-order-flow",
      prompt: "What is a bullish order flow?",
      explanation:
        "The whole last selling leg before a rally that broke structure upwards, not just one candle.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The last bullish candle before a drop" },
        {
          id: "b",
          label:
            "The whole last selling leg before a rally that broke structure",
        },
        { id: "c", label: "Any gap below price" },
        { id: "d", label: "Equal lows with stops below" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l5-flow-first",
      prompt: "In this path, which POI is planned for first at a location?",
      explanation:
        "The order flow is primary because price reaches it more often; the order block is the refinement used when the order flow is spent or fails.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The order flow" },
        { id: "b", label: "The order block" },
        { id: "c", label: "Whichever is smaller" },
        { id: "d", label: "Neither; only gaps are used" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l5-valid-ob",
      prompt:
        "Which are required for a valid order block under this path's house rule?",
      explanation:
        "Last opposing candle, a fair value gap after it, a break of structure by body close, and unmitigated. A liquidity sweep is a plus, not a requirement.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "The impulse after it leaves a fair value gap" },
        { id: "b", label: "The impulse breaks structure with a body close" },
        { id: "c", label: "Price has not returned into it since" },
        { id: "d", label: "The candle swept the previous candle's low" },
      ],
      correctChoiceIds: ["a", "b", "c"],
    },
    {
      id: "smc-l5-shift",
      prompt:
        "The last bearish candle before a rally has no gap after it. What do you do?",
      explanation:
        "Move inwards along the order flow and test the next candle; the first one with a gap after it that is still unmitigated is the order block.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Use it anyway" },
        { id: "b", label: "Shift inwards and test the next candle" },
        { id: "c", label: "Use the first bullish candle of the rally" },
        { id: "d", label: "Ignore the whole leg" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l5-mother",
      prompt:
        "The last opposing candle is an inside bar within a larger candle. The order block to test is the inside bar.",
      explanation:
        "False. Test the larger mother candle; if it meets the conditions, use it rather than the inside bar.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l5-trap",
      prompt:
        "In a bullish range, a valid order flow sits above the inducement low, which has not been taken. How is it treated?",
      explanation:
        "It is a trap: price is expected to pass through it to take the inducement first.",
      type: "single-choice",
      choices: [
        { id: "a", label: "As the extreme POI" },
        { id: "b", label: "As the decisional POI" },
        { id: "c", label: "As a trap" },
        { id: "d", label: "As a target" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l5-decisional",
      prompt: "Which best describes the decisional POI?",
      explanation:
        "The first valid POI beyond the inducement. It is roughly fifty-fifty; if it fails, the extreme POI is the last one in the range.",
      type: "single-choice",
      choices: [
        {
          id: "a",
          label: "The first valid POI beyond the inducement; about fifty-fifty",
        },
        { id: "b", label: "The POI at the origin of the leg; the last line" },
        { id: "c", label: "Any POI before the inducement" },
        { id: "d", label: "The highest-probability POI of the range" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l5-wick",
      prompt:
        "A valid pullback wicks into a bullish order block and price rallies. Is the order block still unmitigated?",
      explanation:
        "No. A wick trades inside the zone, which counts as mitigation; the zone is spent.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Yes; only a body close mitigates" },
        { id: "b", label: "No; the wick mitigated it" },
        { id: "c", label: "Yes; it held" },
        { id: "d", label: "No; it failed" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l5-expire",
      prompt:
        "A new break of structure starts a new range. What happens to the old range's unmitigated POIs?",
      explanation:
        "They expire. Price may react there briefly, but they are not planned for.",
      type: "single-choice",
      choices: [
        { id: "a", label: "They stay valid until touched" },
        { id: "b", label: "They become extreme POIs" },
        { id: "c", label: "They expire and are not planned for" },
        { id: "d", label: "They turn into inducement" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l5-refine",
      prompt:
        "Price keeps turning just before your refined lower-timeframe zones. What is the most likely cause?",
      explanation:
        "Over-refinement: the narrower the zone, the less often price reaches it. Use a wider zone or a gap above it.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The zones are refined too far" },
        { id: "b", label: "The higher-timeframe zones were invalid" },
        { id: "c", label: "The stops are too wide" },
        { id: "d", label: "The trend has changed" },
      ],
      correctChoiceIds: ["a"],
    },
  ],
};
