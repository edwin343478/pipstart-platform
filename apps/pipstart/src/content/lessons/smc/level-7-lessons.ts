// SMC-g: Smart Money Concepts Level 7 (Dealing ranges, premium and discount). Original PipStart
// text compiled from the approved master outline; no wording is taken from any video source.
import type { LessonMetadata, LessonSection } from "../../lesson-content";
import {
  beforeMovingOn,
  chart,
  practiceSection,
  prose,
  smcCommon,
  smcLesson,
} from "./shared";

const common = smcCommon(
  "level-7",
  "smc-dealing-ranges",
  "smc-ranges-and-price-levels",
);

// ---------- Lesson 1: drawing the dealing range ----------
const rangeSections: LessonSection[] = [
  {
    title: "What a dealing range is",
    shortTitle: "Dealing range",
    blocks: [
      prose(
        "A dealing range is the stretch of price between the swing low and the swing high of the move you are trading. In an uptrend, it runs from the low the latest impulse started from to the high that impulse reached. In a downtrend, it runs from the high the latest impulse started from to the low it reached.",
        "Several earlier lessons already leaned on it. Level 4 filtered gaps by the half of the range they sat in, and Level 5 chose POIs within the range of the latest break. This level makes the range itself the subject: how to draw it, how to split it, and how to use the levels inside it.",
        "The range matters because it frames every decision on a pullback. The swing at one end is where the idea is wrong; the swing at the other end is the first target. Where price sits between them decides whether an entry is cheap or expensive.",
      ),
      {
        type: "definition",
        term: "Dealing range",
        children:
          "The price range from the swing low to the swing high of the impulse you are trading, wicks included. Its midpoint is called equilibrium.",
      },
    ],
  },
  {
    title: "Choosing the two swings",
    shortTitle: "The two swings",
    blocks: [
      prose(
        "Use external swings, not internal ones. In a bullish range, the low is the strong low the impulse started from: the low that, if broken by a body close, would end the bullish idea. The high is the extreme the impulse reached. Draw from wick to wick, because the wicks are where the liquidity was.",
        "Draw the range only once the swing at its far end is confirmed. A high is not confirmed while price is still rising; it is confirmed when the inducement below it has been taken, as Level 2 taught. Until then, the high may extend, and a range drawn too early will have the wrong midpoint.",
        "Internal swings inside the range make internal ranges, and some traders draw those too. In this path, the external range sets the frame, and internal ranges are only used later, for refining entries on a lower timeframe.",
      ),
      chart(
        "smc-l7-dealing-range",
        "An uptrend impulse from a strong low to a high. The dealing range is drawn from the low to the high with its 50% equilibrium line. A first, earlier range drawn before the high was confirmed is shown faded, with a midpoint that turned out too low.",
        "The range runs from the strong low to the confirmed high, wick to wick. Its middle is equilibrium. A range drawn before the high was confirmed would have been too small.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Drawing a bullish dealing range",
        points: [
          "Find the latest impulse that broke structure.",
          "Start at its strong low, wick included.",
          "End at its high, wick included.",
          "Wait until that high is confirmed by the inducement being taken.",
          "Mark the 50% level.",
        ],
      },
    ],
  },
  {
    title: "When to redraw",
    shortTitle: "Redrawing",
    blocks: [
      prose(
        "The range is not fixed. If price extends the impulse before the high is confirmed, move the top of the range to the new high. If price confirms the high, pulls back and then breaks above it with a body close, a new impulse has formed: draw a new range from the new strong low to the new high.",
        "If price closes below the strong low, the bullish range has failed. That is a change of character, and you start again in the other direction, drawing a bearish range from the high the new move started from.",
        "A common mistake is keeping an old range on the chart after structure has moved on. Its midpoint and zones no longer describe the current move. As with POIs in Level 5, the old range expires.",
      ),
      {
        type: "comparisonTable",
        caption: "What happens to the range",
        columns: ["Event", "What to do", "Why"],
        rows: [
          [
            "Price makes a higher high before confirmation",
            "Move the top to the new high",
            "The impulse is still running",
          ],
          [
            "Body close above the confirmed high",
            "Draw a new range",
            "A new impulse broke structure",
          ],
          [
            "Body close below the strong low",
            "Draw a bearish range",
            "Change of character",
          ],
        ],
      },
    ],
  },
  {
    title: "Ranges inside ranges",
    shortTitle: "Nested ranges",
    blocks: [
      prose(
        "Every timeframe has its own dealing range, and they nest. A one-hour range may sit wholly inside the discount half of a four-hour range. Three small legs on a fifteen-minute chart may be one impulse on the one-hour chart.",
        "Decide which range you are trading before you draw it. Use the range of your trading timeframe for decisions, and check where it sits in the higher-timeframe range. A buy in the discount half of a one-hour range that is itself in the premium half of a daily range is a weaker trade than the same setup in daily discount.",
        "Level 8 covers top-down analysis in detail. For now, the habit to build is simple: before drawing, zoom out once and look at where the larger range puts you.",
      ),
      {
        type: "example",
        title: "Drawing a range on EUR/USD",
        children:
          "On EUR/USD one hour, price rallies from a strong low of 1.0780 to 1.0860, breaking the previous high at 1.0842. It pulls back, takes the inducement at 1.0826, and the 1.0860 high is confirmed. The dealing range is 1.0780 to 1.0860: 80 pips, with equilibrium at 1.0820.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish impulse runs from 1.2500 to 1.2620, wicks included. Where is equilibrium?",
        label: "1.2500 to 1.2620",
        answer: "(1.2620 + 1.2500) ÷ 2 = 1.2560.",
        shows: "Equilibrium is the middle of the range.",
      },
      {
        prompt:
          "Price is still making higher highs and the inducement below the latest high has not been taken. Should you fix the top of the range?",
        label: "High not confirmed",
        answer:
          "Not yet. Until the inducement is taken the high may still extend; move the top of the range as it does.",
        shows: "Draw the range from confirmed swings.",
      },
      {
        prompt:
          "Price closes below the strong low of your bullish range. What happens to the range?",
        label: "Close below the strong low",
        answer:
          "It has failed: a change of character. Draw a new bearish range from the high the new move started from.",
        shows: "A change of character ends the range.",
      },
    ],
    "On a one-hour chart, draw the dealing range for the last three impulses. Note when each high was confirmed and how far equilibrium moved between your first and final drawing.",
  ),
  beforeMovingOn(
    [
      "I can explain what a dealing range is.",
      "I can choose the two swings and draw the range wick to wick.",
      "I can explain why the far swing must be confirmed first.",
      "I can say when to move, redraw or abandon a range.",
      "I can place a range inside a higher-timeframe range.",
    ],
    "The dealing range runs from the strong swing of the latest impulse to its confirmed extreme. Its middle is equilibrium, and it is redrawn when structure moves on.",
    "Next, Premium, discount and ranking PD arrays splits the range at equilibrium and shows where in it each zone is worth trading.",
  ),
];

const rangeMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what a dealing range is, which swings to draw it from, when to redraw it, and how ranges nest across timeframes.",
  estimatedMinutes: 15,
  objectives: [
    "Draw a dealing range from confirmed external swings.",
    "Find equilibrium.",
    "Redraw or abandon a range as structure changes.",
  ],
  position: 1,
  prerequisites: ["smc-supply-and-demand-zones"],
  relatedLessonIds: ["smc-premium-and-discount"],
  seoDescription:
    "Drawing the dealing range in Smart Money Concepts: which swings to use, equilibrium, and when to redraw.",
  seoTitle: "Drawing the Dealing Range",
  slug: "smc-dealing-range",
  title: "Drawing the dealing range",
};

// ---------- Lesson 2: premium, discount and ranking PD arrays ----------
const pdSections: LessonSection[] = [
  {
    title: "Premium and discount",
    shortTitle: "Premium and discount",
    blocks: [
      prose(
        "Split the dealing range at equilibrium. The upper half is premium: prices that are expensive relative to the move. The lower half is discount: prices that are cheap. The rule that follows is short: in a bullish range, buy in discount; in a bearish range, sell in premium.",
        "Three reasons support it. First, safety: early buyers high in the range are often the liquidity that a deeper pullback collects. Second, reward for risk: the first target of a bullish trade is the range high, so buying near it leaves little room. Third, the stop: a buy in discount sits closer to the strong low that marks where the idea is wrong.",
        "The same split applies to every zone from the earlier levels. A bullish order block, gap or breaker in discount is worth planning for. The same zone in premium is, at best, a place where price may pause.",
      ),
      chart(
        "smc-l7-premium-discount",
        "A bullish dealing range split at the 50% line. The upper half is shaded as premium and the lower half as discount. A bullish order block in discount is marked as a buy area; a gap in premium is marked as a zone to skip.",
        "Above equilibrium is premium, below is discount. In a bullish range, the order block in discount is the buy area; the gap in premium is skipped.",
      ),
      {
        type: "formula",
        expression:
          "Equilibrium = (range high + range low) ÷ 2. Bullish range: discount below it, premium above it.",
        explanation:
          "For a range from 1.0780 to 1.0860, equilibrium is 1.0820. A buy at 1.0805 is in discount; a buy at 1.0845 is in premium.",
      },
    ],
  },
  {
    title: "Using premium and discount well",
    shortTitle: "Common mistakes",
    blocks: [
      prose(
        "Premium and discount are a filter, not a signal. Price does not have to turn when it enters discount, and it can fall straight through to the strong low and beyond. A discount entry still needs a zone and, for the conservative entry, a reversal.",
        "Strong trends often pull back only a little. In a fast market, price may never reach discount, and a trader who insists on it will miss the move. That is a choice, not an error; the filter trades fewer setups for better ones. Some traders accept a shallow entry in strong trends, but this path keeps the discount rule as the default.",
        "The filter also loses its meaning inside a sideways range, where there is no impulse to measure, and on very low timeframes, where every small swing makes its own range. Use it on the range of your trading timeframe, within a clear trend.",
      ),
      {
        type: "keyPoint",
        title: "Premium and discount pitfalls",
        points: [
          "Entering discount is not a reason to buy on its own.",
          "Strong trends may never reach discount.",
          "The filter means little inside a sideways range.",
          "Very low timeframes produce too many small ranges.",
        ],
      },
    ],
  },
  {
    title: "Ranking the PD arrays",
    shortTitle: "Ranking arrays",
    blocks: [
      prose(
        "Levels 4 to 6 introduced seven kinds of zone. Together they are called PD arrays, and in discount they are often ranked by how deep they usually sit. For a bullish range, from deepest to shallowest: the old low, a rejection block, an order block, a fair value gap, a liquidity void, a breaker block, and a mitigation block. Premium is the mirror for a bearish range.",
        "Deeper arrays are cheaper and give a better reward for the risk. But price rarely travels all the way back to the old low. So the search runs the other way: look first for the shallowest array that exists in discount, then the next one down, and so on. That way you find the zone price is most likely to reach first, and you know what lies beneath it if it fails.",
        "Not every range has every array. Use only the ones that are really there, and do not invent zones to fill the list.",
      ),
      chart(
        "smc-l7-pd-ranking",
        "A ladder in the discount half of a bullish range, from equilibrium at the top down to the old low: mitigation block, breaker block, liquidity void, fair value gap, order block, rejection block and old low. An arrow shows the search order running from the top down.",
        "Deeper arrays are cheaper but reached less often. Search from the shallowest array in discount downwards.",
      ),
    ],
  },
  {
    title: "Putting it together",
    shortTitle: "Putting it together",
    blocks: [
      prose(
        "The pieces now form one routine. Draw the dealing range from confirmed swings. Split it at equilibrium. List the PD arrays on the correct side, from shallowest to deepest. Apply the earlier filters to each: valid, unmitigated, with structure, past the inducement. What remains is a short list of places where a trade may be planned.",
        "Often that list has one or two entries. Sometimes it is empty, because every zone sits in premium or has been used. An empty list is an answer too: there is no trade in this range.",
        "Level 9 turns that short list into entries. Level 7's last lesson adds one more tool for choosing within discount: the optimal trade entry zone.",
      ),
      {
        type: "example",
        title: "Building the short list",
        children:
          "A bullish one-hour range runs from 1.0780 to 1.0860; equilibrium is 1.0820. In discount there is a breaker at 1.0812 to 1.0818, a gap at 1.0801 to 1.0807 and an order block at 1.0788 to 1.0796. The breaker was already mitigated, so it drops out. The short list is the gap first, then the order block beneath it.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish range runs from 0.6500 to 0.6580. A valid order block sits at 0.6560 to 0.6566. Is it worth planning a buy from it?",
        label: "Order block at 0.6560 to 0.6566",
        answer: "No. Equilibrium is 0.6540, so the order block is in premium.",
        shows: "Bullish zones are planned in discount.",
      },
      {
        prompt:
          "In discount you find a breaker near equilibrium and an order block much deeper. Which do you look at first, and why?",
        label: "Breaker above, order block below",
        answer:
          "The breaker, because it is shallower and price is more likely to reach it. The order block is the next level if the breaker fails.",
        shows: "Search from the shallowest array down.",
      },
      {
        prompt:
          "Price has rallied strongly and pulled back only 20% twice. What does the discount rule mean for you?",
        label: "Shallow pullbacks",
        answer:
          "No buy under this path's default rule. You may miss the move; that is the price of the filter.",
        shows: "The filter trades fewer setups for better ones.",
      },
    ],
    "Take the three ranges you drew in lesson 1. Split each at equilibrium, list the PD arrays in the correct half from shallowest to deepest, and note which one price reached first.",
  ),
  beforeMovingOn(
    [
      "I can split a range into premium and discount.",
      "I can give three reasons to buy in discount in a bullish range.",
      "I can name the common mistakes with this filter.",
      "I can rank the seven PD arrays and explain the search order.",
      "I can build a short list of zones for a range.",
    ],
    "Buy in discount in a bullish range and sell in premium in a bearish one. List the PD arrays on the correct side, search from the shallowest down, and use only the ones that are really there.",
    "Next, The optimal trade entry zone narrows the discount half further, to the area many traders treat as the best value.",
  ),
];

const pdMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to split the dealing range into premium and discount, avoid the common mistakes, and rank the seven PD arrays.",
  estimatedMinutes: 16,
  objectives: [
    "Use premium and discount as a filter.",
    "Rank the PD arrays and search them in order.",
    "Build a short list of zones for a range.",
  ],
  position: 2,
  prerequisites: ["smc-dealing-range"],
  relatedLessonIds: ["smc-dealing-range", "smc-optimal-trade-entry"],
  seoDescription:
    "Premium and discount in Smart Money Concepts: equilibrium, buying in discount, and ranking PD arrays.",
  seoTitle: "Premium, Discount and PD Arrays",
  slug: "smc-premium-and-discount",
  title: "Premium, discount and ranking PD arrays",
};

// ---------- Lesson 3: the optimal trade entry zone ----------
const oteSections: LessonSection[] = [
  {
    title: "What the OTE zone is",
    shortTitle: "The OTE zone",
    blocks: [
      prose(
        "The optimal trade entry zone, or OTE, is the part of the range between a 62% and a 79% retracement of the impulse. In a bullish range, it is measured down from the high: 62% of the way from the high back towards the low, to 79% of the way. The level halfway between, at about 70.5%, is often treated as the centre.",
        "The OTE sits wholly inside discount, in its deeper part. It is where a pullback has gone far enough to collect the liquidity of early buyers, but not so far that the strong low is in danger. Many traders consider it the best value in the range: cheap, but still before the idea is wrong.",
        "The levels come from Fibonacci retracement tools, which most charting platforms have. Set the tool from the impulse's start to its end, and add the 0.62, 0.705 and 0.79 levels alongside 0.5.",
      ),
      {
        type: "formula",
        expression:
          "Bullish OTE level = range high − retracement × (range high − range low), for retracements 0.62, 0.705 and 0.79.",
        explanation:
          "For a range from 1.0780 to 1.0860 (80 pips): 62% is 1.0860 − 0.62 × 0.0080 = 1.08104; 70.5% is 1.08036; 79% is 1.07968. The OTE runs from about 1.0797 to 1.0810.",
      },
    ],
  },
  {
    title: "OTE with a PD array",
    shortTitle: "OTE plus a zone",
    blocks: [
      prose(
        "The OTE on its own is just a band of prices. Like premium and discount, it is a filter, not a signal. It becomes useful when a PD array from the short list sits inside it: an order block, a gap or a breaker in the OTE gives two independent reasons to expect a reaction at the same place.",
        "If no array sits inside the OTE, use the arrays you have. Price often turns at a shallower array in discount above the OTE, and a deep OTE entry with no zone behind it has little to recommend it.",
        "If several arrays sit inside the OTE, prefer the one that also meets the most filters from earlier levels: with the trend, part of the move that broke structure, unmitigated, and beyond the inducement.",
      ),
      chart(
        "smc-l7-ote",
        "A bullish range with the 50%, 62%, 70.5% and 79% retracement levels drawn. The band from 62% to 79% is shaded as the OTE zone, with an order block inside it. Price pulls back into the band, reacts at the order block and rallies to the range high.",
        "The OTE is the 62% to 79% band of the retracement. An order block inside it gives two reasons for a reaction in the same place.",
      ),
    ],
  },
  {
    title: "Reward for risk in the OTE",
    shortTitle: "Reward for risk",
    blocks: [
      prose(
        "The OTE's appeal is arithmetic. In a bullish range, a buy at equilibrium with a stop just below the strong low and a target at the range high gives about one unit of reward for one unit of risk. The deeper the entry, the more the balance improves.",
        "At 62%, the entry is 62% of the range below the high and 38% above the low, so the reward is about 1.6 times the risk. At 70.5%, it is about 2.4 times. At 79%, about 3.8 times. A stop placed just below a zone inside the OTE, rather than below the strong low, improves it further.",
        "The cost is fills. The deeper the level, the less often price reaches it. That trade-off runs through every level of this path: better prices are reached less often.",
      ),
      {
        type: "comparisonTable",
        caption:
          "Reward for risk, target at the range high, stop at the range low",
        columns: ["Entry level", "Reward ÷ risk", "How often reached"],
        rows: [
          ["50% (equilibrium)", "About 1.0", "Most often"],
          ["62%", "About 1.6", "Often"],
          ["70.5%", "About 2.4", "Less often"],
          ["79%", "About 3.8", "Least often"],
        ],
      },
    ],
  },
  {
    title: "Checking a change of character",
    shortTitle: "Checking a CHoCH",
    blocks: [
      prose(
        "Premium and discount also help judge a change of character. A bearish range ends when price closes above its protected high. But where was that high? If it was formed by a shallow pullback that never left discount of the bearish leg, breaking it says little: sellers never defended it seriously.",
        "If the protected high was formed by a pullback that reached premium of the bearish leg, or its OTE, then sellers did defend it, and a body close above it is a much more convincing change of character.",
        "So before acting on a change of character, look left and measure the leg it ended. A change of character from a high in premium carries more weight than one from a high in discount.",
      ),
      {
        type: "example",
        title: "Weighing a change of character",
        children:
          "A bearish leg on GBP/USD four hours runs from 1.2900 down to 1.2700; equilibrium is 1.2800. A pullback rallies to 1.2760, still in discount, and then price falls to a new low before closing back above 1.2760. Because 1.2760 was in discount of the leg, this change of character is weak. Had the pullback reached 1.2830, in the OTE, a close above it would have been far stronger.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish range runs from 1.3000 to 1.3100. Where are the 62% and 79% retracement levels?",
        label: "1.3000 to 1.3100",
        answer:
          "62%: 1.3100 − 0.62 × 0.0100 = 1.3038. 79%: 1.3100 − 0.79 × 0.0100 = 1.3021. The OTE runs from 1.3021 to 1.3038.",
        shows: "OTE levels are measured down from the high.",
      },
      {
        prompt:
          "The OTE of a range is empty, but a valid gap sits just below equilibrium. What do you do?",
        label: "No array in the OTE",
        answer:
          "Use the gap. The OTE is a filter, not a zone; a real PD array in discount outranks an empty band.",
        shows: "The OTE needs an array to be useful.",
      },
      {
        prompt:
          "With a stop at the range low and a target at the range high, what is the reward for risk of a buy at the 70.5% level?",
        label: "Entry at 70.5%",
        answer:
          "About 2.4: the reward is 70.5% of the range and the risk is 29.5%, and 70.5 ÷ 29.5 ≈ 2.4.",
        shows: "Deeper entries improve the reward for risk.",
      },
    ],
    "On the ranges from the earlier lessons, add the 62%, 70.5% and 79% levels. Check which PD arrays fall inside the OTE, and whether price reached the OTE before reaching the range high again.",
  ),
  beforeMovingOn(
    [
      "I can define the OTE zone and its levels.",
      "I can calculate OTE levels for a bullish and a bearish range.",
      "I can explain why the OTE needs a PD array inside it.",
      "I can work out the reward for risk at each level.",
      "I can use premium and discount to judge a change of character.",
    ],
    "The OTE is the 62% to 79% band of the retracement, deep in discount. It earns its place when a valid PD array sits inside it, and it improves the reward for risk at the cost of fills.",
    "Level 8 widens the view to higher-timeframe bias and top-down analysis: how the daily and four-hour charts decide which ranges and directions to trade at all. The Level 7 quiz checks this level first.",
  ),
];

const oteMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what the optimal trade entry zone is, how to calculate it, why it needs a PD array inside it, and how premium and discount help judge a change of character.",
  estimatedMinutes: 16,
  objectives: [
    "Calculate the 62%, 70.5% and 79% retracement levels.",
    "Combine the OTE with a PD array.",
    "Work out the reward for risk at each level.",
  ],
  position: 3,
  prerequisites: ["smc-premium-and-discount"],
  relatedLessonIds: ["smc-premium-and-discount", "smc-dealing-range"],
  seoDescription:
    "The optimal trade entry zone in Smart Money Concepts: 62% to 79% retracement, PD arrays inside it, and reward for risk.",
  seoTitle: "The Optimal Trade Entry Zone",
  slug: "smc-optimal-trade-entry",
  title: "The optimal trade entry zone",
};

export const smcLevel7Lessons = [
  smcLesson(rangeMetadata, rangeSections),
  smcLesson(pdMetadata, pdSections),
  smcLesson(oteMetadata, oteSections),
];
