import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-i: the Smart Money Concepts Level 9 quiz, served at /learn/smc/level-9/quiz.
export const smcEntryQuizV1: AssessmentDefinition = {
  id: "smc-entry-quiz",
  version: 1,
  title: "Ways Into a Trade quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-entry-models",
  moduleId: "smc-ways-into-a-trade",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: {
    author: "PipStart curriculum team",
    reviewer: "PipStart Course Owner",
    reviewedAt: "2026-12-01",
    nextReviewAt: "2027-06-01",
    sources: [
      "PipStart: Aggressive and conservative entries",
      "PipStart: The inducement sweep entry",
      "PipStart: The decisional POI entry",
      "PipStart: Liquidity sweep entries",
      "PipStart: The extreme POI with confirmation",
      "PipStart: Confirmation and filters",
    ],
  },
  questions: [
    {
      id: "smc-l9-aggressive",
      prompt: "What is the aggressive entry at a zone?",
      explanation:
        "A limit order placed at the zone in advance. It gets the best price but fills whether the zone holds or not.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A limit order placed at the zone in advance" },
        { id: "b", label: "Waiting for a lower-timeframe change of character" },
        { id: "c", label: "Buying the breakout of the range high" },
        { id: "d", label: "Entering only after the target is reached" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l9-costs",
      prompt:
        "What does the conservative entry usually cost compared with the aggressive one?",
      explanation:
        "It misses some fast moves that leave the zone without a lower-timeframe turn, and the price is usually a little worse.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "More missed trades" },
        { id: "b", label: "A slightly worse price" },
        { id: "c", label: "More losses at failed zones" },
        { id: "d", label: "It never needs a stop" },
      ],
      correctChoiceIds: ["a", "b"],
    },
    {
      id: "smc-l9-break-sweep",
      prompt:
        "A candle wicks below a bullish inducement and closes back above it. What is that?",
      explanation:
        "A sweep. A body close below the inducement would be a break.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A break" },
        { id: "b", label: "A sweep" },
        { id: "c", label: "A change of character" },
        { id: "d", label: "A run" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l9-sweep-filter",
      prompt:
        "A bullish inducement sweep happens in premium of the range. It should be traded as an entry.",
      explanation:
        "False. Take bullish sweep entries only in discount; in premium the sweep just unlocks the POIs below.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l9-decisional",
      prompt: "Which POI is the decisional POI?",
      explanation:
        "The first valid POI beyond the inducement, the first zone price meets after the inducement is taken.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The deepest zone at the origin of the impulse" },
        { id: "b", label: "The first valid POI beyond the inducement" },
        { id: "c", label: "Any zone above the inducement" },
        { id: "d", label: "The range high" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l9-expectancy",
      prompt:
        "Over ten trades, you win four at 3R and lose six at 1R. What is the result?",
      explanation: "4 × 3R − 6 × 1R = 12R − 6R = +6R.",
      type: "single-choice",
      choices: [
        { id: "a", label: "−2R" },
        { id: "b", label: "0R" },
        { id: "c", label: "+6R" },
        { id: "d", label: "+12R" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l9-eng-placement",
      prompt:
        "The extreme POI is an unmitigated order flow with order blocks inside it. Where is the engineered liquidity?",
      explanation:
        "Beyond the last valid pullback just before the order flow, because the order flow is the POI you will use.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Before the deepest order block inside it" },
        { id: "b", label: "Before the order flow itself" },
        { id: "c", label: "At the range high" },
        { id: "d", label: "At the inducement" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l9-eng-stop",
      prompt:
        "For the engineered-liquidity sweep entry, where does this path place the stop?",
      explanation:
        "A few pips below the range's strong low, because price often sweeps a second time before turning.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Exactly at the sweep wick" },
        { id: "b", label: "A few pips below the range low" },
        { id: "c", label: "At equilibrium" },
        { id: "d", label: "No stop is needed" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l9-extreme",
      prompt:
        "Price closes below the extreme POI of a bullish range with its body. What is most likely?",
      explanation:
        "The range is failing: the extreme POI is the last line, so the strong low and the bias are next in question.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A better buy, lower down" },
        { id: "b", label: "The range is failing and the bias may change" },
        { id: "c", label: "The decisional POI becomes valid again" },
        { id: "d", label: "Nothing has changed" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l9-filters",
      prompt: "Which of these are red flags that mean no trade?",
      explanation:
        "Less than 2R to the logical target and a high-impact release due soon are both red flags. A confirmation at a qualified zone is not.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "Less than 2R to the logical target" },
        { id: "b", label: "A high-impact release due in an hour" },
        { id: "c", label: "A confirmation candle at a qualified zone" },
        { id: "d", label: "The inducement not yet taken" },
      ],
      correctChoiceIds: ["a", "b", "d"],
    },
  ],
};
