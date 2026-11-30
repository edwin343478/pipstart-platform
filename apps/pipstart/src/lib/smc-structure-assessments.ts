import "server-only";
import type { AssessmentDefinition } from "./assessment";

// SMC-b: the Smart Money Concepts Level 1 and Level 2 quizzes, served at
// /learn/smc/level-1/quiz and /learn/smc/level-2/quiz.
const governance = (sources: string[]) => ({
  author: "PipStart curriculum team",
  reviewer: "PipStart Course Owner",
  reviewedAt: "2026-11-30",
  nextReviewAt: "2027-05-30",
  sources,
});

export const smcStructureQuizV1: AssessmentDefinition = {
  id: "smc-structure-quiz",
  version: 1,
  title: "Swings and Structure quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-market-structure",
  moduleId: "smc-swings-and-structure",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: governance([
    "PipStart: Candle closes: why the body decides a break",
    "PipStart: Valid pullbacks: the candle rule and the depth filter",
    "PipStart: Swing points, trend and the three market phases",
    "PipStart: Break of structure and change of character",
    "PipStart: Mapping structure step by step",
  ]),
  questions: [
    {
      id: "smc-l1-wick-sweep",
      prompt:
        "A high sits at 1.0920. A candle trades to 1.0931 and closes at 1.0915. What is it under this path's rule?",
      explanation:
        "The body closed back below the high, so it is a sweep. Only a body close beyond the level is a break of structure.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A break of structure" },
        { id: "b", label: "A sweep, not a break" },
        { id: "c", label: "A change of character" },
        { id: "d", label: "A valid pullback" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l1-break-stays",
      prompt:
        "A candle closes above a high, and the next candle falls straight back below it. The break is cancelled.",
      explanation:
        "False. The break was confirmed at the close. A later fall does not erase it; you update the map from that close.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l1-candle-rule",
      prompt:
        "In a bullish leg, which of these show that a pullback has happened under the candle rule?",
      explanation:
        "A candle that trades below the previous candle's low meets the rule, by wick or close, whatever its colour. A red candle that stays above the previous low does not.",
      type: "multiple-answer",
      choices: [
        {
          id: "a",
          label: "A red candle closes below the previous candle's low",
        },
        {
          id: "b",
          label: "A green candle wicks below the previous candle's low",
        },
        {
          id: "c",
          label: "A red candle stays above the previous candle's low",
        },
        { id: "d", label: "A candle only makes a higher high" },
      ],
      correctChoiceIds: ["a", "b"],
    },
    {
      id: "smc-l1-depth",
      prompt:
        "A bullish leg runs from 1.2500 to 1.2600. A pullback reaches 1.2570. Does it count for structure?",
      explanation:
        "It retraces 30 of 100 pips, which is 30%, short of 38.2%. It does not count, and the leg continues.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Yes: it retraces 70%" },
        { id: "b", label: "Yes: any pullback counts" },
        { id: "c", label: "No: it retraces 30%, short of 38.2%" },
        { id: "d", label: "No: it needs a close below 1.2500" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l1-higher-low",
      prompt: "When is the low of a pullback confirmed as a higher low?",
      explanation:
        "A higher low is confirmed when price closes above the previous swing high: the break of structure confirms the low that launched it.",
      type: "single-choice",
      choices: [
        { id: "a", label: "As soon as price bounces from it" },
        {
          id: "b",
          label: "When a candle closes above the previous swing high",
        },
        { id: "c", label: "After three green candles" },
        { id: "d", label: "When it is drawn on a higher timeframe" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l1-range",
      prompt:
        "Price keeps reversing between the same high and low and no close outside lasts. What does this path suggest?",
      explanation:
        "This is consolidation. There is no trend to follow, so wait for a body close outside the range.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Buy every touch of the low" },
        { id: "b", label: "Call the trend bearish" },
        { id: "c", label: "Wait for a body close outside the range" },
        { id: "d", label: "Switch to a lower timeframe until it trends" },
      ],
      correctChoiceIds: ["c"],
    },
    {
      id: "smc-l1-choch-level",
      prompt:
        "An uptrend's last BOS was launched from a low at 1.2980. Price has since made an internal low at 1.3040. A close below which level is a change of character?",
      explanation:
        "1.2980, the low that produced the last break of structure. A close below 1.3040 is internal only.",
      type: "single-choice",
      choices: [
        { id: "a", label: "1.3040" },
        { id: "b", label: "1.2980" },
        { id: "c", label: "Any close below the latest candle" },
        { id: "d", label: "The trendline" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l1-bos-direction",
      prompt:
        "In a downtrend, a candle body closes below the latest swing low. What is it?",
      explanation:
        "A break of structure: it breaks in the direction of the trend, so the trend continues.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A break of structure" },
        { id: "b", label: "A change of character" },
        { id: "c", label: "A sweep" },
        { id: "d", label: "An inducement" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l1-bos-entry",
      prompt: "A break of structure is a signal to enter at the break.",
      explanation:
        "False. A BOS tells you who is in control. Price often returns into the leg before continuing, so buying the break means buying at the leg's most expensive point.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["false"],
    },
    {
      id: "smc-l1-choch-follow",
      prompt: "What makes a fresh bearish change of character more convincing?",
      explanation:
        "A lower high before it, and follow-through afterwards: a lower high and a bearish break of structure.",
      type: "multiple-answer",
      choices: [
        { id: "a", label: "A lower high before the CHoCH" },
        { id: "b", label: "A lower high and a bearish BOS after it" },
        { id: "c", label: "A long wick below the strong low" },
        { id: "d", label: "A green candle right after it" },
      ],
      correctChoiceIds: ["a", "b"],
    },
  ],
};

export const smcInducementQuizV1: AssessmentDefinition = {
  id: "smc-inducement-quiz",
  version: 1,
  title: "Internal Structure and Inducement quiz",
  scope: "module",
  learningPath: "smc",
  courseId: "smc-structure-in-depth",
  moduleId: "smc-internal-structure-and-inducement",
  passingPercentage: 70,
  retakeCooldownSeconds: 3,
  status: "published",
  governance: governance([
    "PipStart: Internal and external structure",
    "PipStart: Major and minor structure",
    "PipStart: Inducement: marking it and waiting for it",
    "PipStart: Choppy markets, consolidation and trendlines",
  ]),
  questions: [
    {
      id: "smc-l2-direction-layer",
      prompt: "In this path, which layer of structure sets direction?",
      explanation:
        "The external layer of your chosen timeframe sets direction. Internal structure is used for timing.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The external structure of your chosen timeframe" },
        { id: "b", label: "The internal structure of the latest pullback" },
        { id: "c", label: "Whichever timeframe moved most recently" },
        { id: "d", label: "The lowest timeframe available" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l2-internal-break",
      prompt:
        "The one-hour strong low is 1.0700. During a pullback, a candle closes below an internal low at 1.0760. What is the one-hour trend?",
      explanation:
        "Still up. 1.0760 is internal; only a close below the strong low at 1.0700 changes the external trend.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Down" },
        { id: "b", label: "Still up" },
        { id: "c", label: "Neutral" },
        { id: "d", label: "It cannot be read" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l2-ichoch",
      prompt:
        "During a bullish pullback, which internal event suggests the pullback may be ending?",
      explanation:
        "An internal change of character upwards: a body close above the internal high that produced the latest internal low.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Another internal lower low" },
        { id: "b", label: "An internal change of character upwards" },
        { id: "c", label: "A wick below the strong low" },
        { id: "d", label: "A trendline touch" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l2-major-meaning",
      prompt: "What does major structure mean in this path?",
      explanation:
        "Major structure is external structure on your timeframe; minor structure is the internal structure inside it.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Any pullback after a break of structure" },
        { id: "b", label: "External structure on your timeframe" },
        { id: "c", label: "The daily chart, always" },
        { id: "d", label: "The largest candle on the chart" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l2-engulfed",
      prompt:
        "A leg has a pullback to 1.3020 and later a deeper pullback from 1.3080 to 1.3010. Which is the major pullback?",
      explanation:
        "The pullback to 1.3010. Its range covers 1.3020, so the earlier pullback is engulfed and minor.",
      type: "single-choice",
      choices: [
        { id: "a", label: "The pullback to 1.3020" },
        { id: "b", label: "The pullback to 1.3010" },
        { id: "c", label: "Both equally" },
        { id: "d", label: "Neither" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l2-both-biases",
      prompt:
        "A market can be bullish on one timeframe and bearish on another at the same time.",
      explanation: "True. A bias is only complete when it names its timeframe.",
      type: "true-false",
      choices: [
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ],
      correctChoiceIds: ["true"],
    },
    {
      id: "smc-l2-idm-where",
      prompt: "Where is inducement marked in an uptrend?",
      explanation:
        "Just below the latest valid pullback on the impulse leg that made the break of structure, never on the corrective leg.",
      type: "single-choice",
      choices: [
        {
          id: "a",
          label:
            "Below the latest valid pullback on the impulse that made the BOS",
        },
        { id: "b", label: "Below the lowest low of the current correction" },
        { id: "c", label: "Above the latest high" },
        { id: "d", label: "At the strong low" },
      ],
      correctChoiceIds: ["a"],
    },
    {
      id: "smc-l2-idm-cases",
      prompt: "Which statements about marking inducement are correct?",
      explanation:
        "With no pullback since the BOS, use the last one before it; a newer valid pullback shifts the inducement. A wick is enough to take it.",
      type: "multiple-answer",
      choices: [
        {
          id: "a",
          label: "No pullback since the BOS: use the last one before it",
        },
        {
          id: "b",
          label: "A newer valid pullback shifts the inducement to it",
        },
        { id: "c", label: "Only a body close can take the inducement" },
        { id: "d", label: "Mark it on the corrective leg" },
      ],
      correctChoiceIds: ["a", "b"],
    },
    {
      id: "smc-l2-before-idm",
      prompt:
        "Price reaches a zone above the inducement in an uptrend before the inducement is taken. What does this path suggest?",
      explanation:
        "No trade. Zones before the inducement are often traps; wait for the inducement to be taken.",
      type: "single-choice",
      choices: [
        { id: "a", label: "Buy at the zone with a tight stop" },
        { id: "b", label: "No trade until the inducement is taken" },
        { id: "c", label: "Sell, because the trend has changed" },
        { id: "d", label: "Double the usual position size" },
      ],
      correctChoiceIds: ["b"],
    },
    {
      id: "smc-l2-trendline",
      prompt:
        "Price breaks a clean rising trendline but stays above the strong low. What is it?",
      explanation:
        "Not a change of character. The run through the line may have taken liquidity; only a close below the strong low changes the trend.",
      type: "single-choice",
      choices: [
        { id: "a", label: "A change of character" },
        { id: "b", label: "A break of structure down" },
        {
          id: "c",
          label: "Not a change of character; liquidity may have been taken",
        },
        { id: "d", label: "A signal to sell immediately" },
      ],
      correctChoiceIds: ["c"],
    },
  ],
};
