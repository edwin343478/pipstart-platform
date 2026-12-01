// SMC-e: Smart Money Concepts Level 5 (Order flow and order blocks). Original PipStart text
// compiled from the approved master outline; no wording is taken from any video source.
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
  "level-5",
  "smc-order-blocks",
  "smc-zones-where-moves-start",
);

// ---------- Lesson 1: order flow and order blocks ----------
const flowSections: LessonSection[] = [
  {
    title: "Where moves start",
    shortTitle: "Where moves start",
    blocks: [
      prose(
        "Levels 3 and 4 answered where price is drawn to: liquidity and inefficiency. This level answers where a move is likely to start again after a pullback. SMC calls such an area a point of interest, or POI: a zone where large participants are thought to have built part of a position and may defend or add to it.",
        "Not every area on a chart deserves that name. Liquidity tells you where stops rest, but resting stops are fuel, not a reason for price to turn. A POI needs evidence that large orders were actually filled there: a sharp move away from it, a gap left behind, and a break of structure that the move produced.",
        "SMC uses two kinds of POI, one wide and one narrow. The wide one is the order flow. The narrow one, found inside it, is the order block. This lesson defines both and explains why this path looks at order flow first.",
      ),
      {
        type: "definition",
        term: "Point of interest (POI)",
        children:
          "A zone where large orders are thought to have been filled and where price may react when it returns. Order flows and order blocks are the two POIs taught in this level.",
      },
    ],
  },
  {
    title: "Order flow: the last opposing leg",
    shortTitle: "Order flow",
    blocks: [
      prose(
        "A bullish order flow is the last selling leg before a rally that broke structure upwards. It is not one candle but the whole move down, from the high where selling started to the low where the rally began. A bearish order flow is the mirror image: the last buying leg before a drop that broke structure downwards.",
        "Why the whole leg? Before a strong rally, a large buyer often fills orders while price is still falling, absorbing the selling at better prices. The falling leg is where that buying took place. When price returns to it later, any orders left unfilled may be waiting there.",
        "Mark order flows on the impulse leg of the current range, starting from its origin and then each one along the way. Each pullback on the impulse has its own order flow below it. Ignore small down-moves that do not meet the valid-pullback rules from Level 1: a leg made of invalid pullbacks counts as one leg, so its order flow starts at the last valid pullback.",
      ),
      chart(
        "smc-l5-of-vs-ob",
        "A falling leg followed by a strong rally that breaks the previous high. The whole falling leg is boxed as the order flow; the last bearish candle at its low is boxed more tightly as the order block.",
        "The order flow is the whole selling leg before the rally. The order block is one candle inside it, at its extreme.",
      ),
      {
        type: "warning",
        title: "Use the outer leg, not a leg inside it",
        children:
          "If a small selling leg sits wholly inside a larger one, mark the larger one. The inner leg is part of the same order flow, not a separate POI.",
      },
    ],
  },
  {
    title: "Order block: the refinement",
    shortTitle: "Order block",
    blocks: [
      prose(
        "An order block is a single candle inside an order flow: in a bullish order flow, the last bearish candle before the rally; in a bearish order flow, the last bullish candle before the drop. It is the candle where, by the SMC reading, the final and largest part of the position was built.",
        "The order block is a refinement. It is narrower than the order flow, so a stop placed beyond it is smaller and the possible reward for the same risk is larger. The cost is precision: price may react from the upper part of the order flow and never reach the order block, and a narrow zone is easier to pierce with a volatile wick.",
        "The textbook definition, the last opposing candle, finds far too many order blocks; almost every swing has one. The next lesson adds the conditions that make an order block valid under this path's house rule.",
      ),
      {
        type: "comparisonTable",
        caption: "Order flow and order block compared",
        columns: ["Aspect", "Order flow", "Order block"],
        rows: [
          [
            "What it is",
            "The whole last opposing leg",
            "One candle at the extreme of that leg",
          ],
          ["Size", "Wide", "Narrow"],
          ["Stop beyond it", "Larger", "Smaller"],
          ["Chance price reaches it", "Higher", "Lower"],
        ],
      },
    ],
  },
  {
    title: "Order flow first, order block second",
    shortTitle: "Which comes first",
    blocks: [
      prose(
        "Some traders use order blocks only; others use order flows only. This path follows the majority of the sources it was built from and treats them as a pair. The order flow is the primary POI because it is reached more often. The order block is the secondary POI, used when the order flow has already been used or has failed.",
        "Each POI has a state. It is unmitigated while price has not returned to it since it formed. It is mitigated once price has returned into it, even briefly. It has failed when a candle body closes through its far side. Only unmitigated POIs are planned for; Lesson 4 covers mitigation in detail.",
        "Neither kind of POI is a signal on its own. Inducement must be taken before any POI is traded, as Level 2 taught, and the POI must point in the direction of structure on your timeframe.",
      ),
      {
        type: "keyPoint",
        title: "The states of a POI",
        points: [
          "Unmitigated: price has not returned since it formed; it can be planned for.",
          "Mitigated: price has returned into it; it is spent.",
          "Failed: a body closed through its far side; it is no longer a POI.",
        ],
      },
      {
        type: "example",
        title: "Finding both on one leg",
        children:
          "On EUR/USD one hour, price falls from 1.0880 to 1.0832 over six candles, then rallies to 1.0915 and closes above the previous high at 1.0898. The bullish order flow is the whole fall, 1.0832 to 1.0880. The last bearish candle at the low, ranging 1.0832 to 1.0846, is the order block.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price falls for five candles, then rallies and closes above the last lower high. Where is the bullish order flow?",
        label: "Five-candle fall, then a break up",
        answer:
          "The whole five-candle fall, from the high where it began to the low where the rally started.",
        shows: "An order flow is the whole last opposing leg.",
      },
      {
        prompt: "Inside that same fall, which candle is the order block?",
        label: "The order block inside it",
        answer:
          "The last bearish candle before the rally, at the bottom of the fall.",
        shows: "The order block is one candle at the leg's extreme.",
      },
      {
        prompt:
          "A trader keeps placing orders at order blocks and price keeps turning before reaching them. What is the trade-off they are meeting?",
        label: "Price turns before the order block",
        answer:
          "The order block is narrower and gives a better reward for the risk, but price reaches it less often than the wider order flow.",
        shows: "Precision costs fills.",
      },
    ],
    "On a one-hour chart, find three rallies that broke structure. Box the order flow and the order block for each, then note which one price returned to first.",
  ),
  beforeMovingOn(
    [
      "I can explain what a point of interest is.",
      "I can mark a bullish and a bearish order flow.",
      "I can find the order block inside an order flow.",
      "I can compare the two in size, stop and how often price reaches them.",
      "I can name the three states of a POI.",
    ],
    "The order flow is the whole last opposing leg before a break; the order block is one candle at its extreme. Plan for the order flow first and use the order block when the order flow is spent.",
    "Next, A valid order block adds the conditions an order block must meet before it counts under this path's house rule.",
  ),
];

const flowMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what a point of interest is, how to mark order flows and order blocks, and why this path treats the order flow first and the order block as its refinement.",
  estimatedMinutes: 16,
  objectives: [
    "Explain points of interest.",
    "Mark bullish and bearish order flows and the order block inside each.",
    "Compare order flows and order blocks and name the states of a POI.",
  ],
  position: 1,
  prerequisites: ["smc-which-gaps-hold"],
  relatedLessonIds: ["smc-valid-order-blocks"],
  seoDescription:
    "Order flow and order blocks in Smart Money Concepts: points of interest, the last opposing leg and the candle inside it.",
  seoTitle: "Order Flow and Order Blocks",
  slug: "smc-order-flow-and-order-blocks",
  title: "Order flow and order blocks",
};

// ---------- Lesson 2: a valid order block ----------
const validSections: LessonSection[] = [
  {
    title: "The house rule: four conditions",
    shortTitle: "Four conditions",
    blocks: [
      prose(
        "Under this path's house rule, an order block counts only when four conditions are all true. First, it is the last opposing candle before the impulse: the last bearish candle before a rally, or the last bullish candle before a drop. Second, the impulse leaves a fair value gap. Third, the impulse produces a break of structure or a change of character, judged by a body close. Fourth, the order block is unmitigated.",
        "Each condition rules out a common mistake. Without the gap, there is no proof that the move was urgent. Without the break, the move did nothing to structure and may be just another swing inside a range. And once price has returned, the orders that made the block are assumed to be used.",
        "One more feature makes an order block stronger without being required: the order block candle swept liquidity first, trading beyond the previous candle's low (bullish) or high (bearish) before the reversal. A sweep shows that stops were taken to fill the large orders.",
      ),
      chart(
        "smc-l5-valid-ob",
        "A bearish candle dips below the previous candle's low, then a strong bullish candle follows, leaving a fair value gap, and price closes above the previous swing high. The bearish candle is boxed as a valid order block.",
        "The order block candle sweeps the previous low; the next move leaves a gap and closes above the swing high. All four conditions are met.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "A valid order block",
        points: [
          "The last opposing candle before the impulse.",
          "The impulse leaves a fair value gap.",
          "The impulse breaks structure with a body close.",
          "Price has not returned into it since.",
          "A plus, not a must: it swept the previous candle's high or low first.",
        ],
      },
    ],
  },
  {
    title: "When the last candle fails: shift inwards",
    shortTitle: "Shifting the candle",
    blocks: [
      prose(
        "Often the last opposing candle does not meet the conditions. The candle straight after it may be small and overlap it, so no gap follows the candle you first chose. Or a later candle in the impulse may dip back into it before the move gets going.",
        "When that happens, do not give up on the leg. Move inwards along the order flow, from its extreme towards the impulse, and test the next candle. Candle colour does not decide it at this point; a small indecision candle can qualify. The first candle that has a gap right after it and has not been traded into is the order block.",
        "A candle with no gap next to it is never the order block, however good it looks. The size of the gap does not matter; a narrow gap still counts. The gap may be partly filled, but if it has been completely filled, that order block is no longer valid.",
      ),
      {
        type: "example",
        title: "Shifting to the next candle",
        children:
          "On GBP/USD fifteen minutes, the last bearish candle before a rally runs from 1.2702 to 1.2711. The two candles after it are small and overlap it, so no gap follows it. The second of them, a doji from 1.2706 to 1.2714, is followed by a strong bullish candle and then a candle whose low is 1.2721, above the doji's high: a gap from 1.2714 to 1.2721. The doji is the order block.",
      },
    ],
  },
  {
    title: "Marking the zone",
    shortTitle: "Marking the zone",
    blocks: [
      prose(
        "This path marks an order block as the whole candle, from its high to its low, wicks included. Some traders mark only from the candle's open to its far wick, which gives a thinner zone and a tighter stop. Both are in common use. Whichever you choose, use it every time, because your stops and entries will be measured from it.",
        "Extend the zone to the right until price returns. On the way, note the gap that came after it and the swing it broke. Those three marks together are the evidence; a box with no gap or break beside it is only a candle.",
        "Order blocks follow structure. In a bullish range, mark bullish order blocks below price, on the impulse that made the latest break. Order blocks against the structure of your timeframe are not planned for in this path.",
      ),
      {
        type: "comparisonTable",
        caption: "Two ways to draw the zone",
        columns: ["Method", "Bullish order block", "Effect"],
        rows: [
          [
            "Whole candle (this path)",
            "From the candle's high to its low",
            "Wider zone, reached more often",
          ],
          [
            "Open to wick",
            "From the candle's open down to its low",
            "Thinner zone, tighter stop, missed more often",
          ],
        ],
      },
    ],
  },
  {
    title: "Inside bars and engulfed candles",
    shortTitle: "Mother and child",
    blocks: [
      prose(
        "Sometimes the last opposing candle sits wholly inside the range of the candle before it. The larger candle is called the mother candle and the smaller one the child, or inside bar. When that happens, test the mother candle as the order block: if it meets the conditions, use it, not the child.",
        "The reason is the same as for order flows: a candle inside a larger one is part of the same activity. Choosing the child would give a smaller, more precise zone, but one that the larger candle's orders surround on every side.",
        "In the same way, an order block that is completely engulfed by a bigger candle that follows it is not used on its own. Look at the bigger candle and test that instead.",
      ),
      {
        type: "warning",
        title: "Do not number inside bars as separate candles",
        children:
          "When you check the three-candle gap rule after an order block, skip any inside bar that sits wholly within the previous candle. Count from the candles that actually moved price.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bearish candle is followed by a rally that closes above the previous high, but the candles after it overlap, leaving no gap. Is the bearish candle a valid order block?",
        label: "No gap after the candle",
        answer:
          "No. Without a gap, one condition is missing. Shift inwards and test the next candle.",
        shows: "No gap, no order block.",
      },
      {
        prompt:
          "A bullish candle at a high leaves a gap and leads to a drop, but the drop only reaches the previous minor low with a wick and closes back above it. Is it a valid bearish order block?",
        label: "No body close below",
        answer:
          "Not yet. A wick is a sweep, not a break. The move has not broken structure, so the third condition is missing.",
        shows: "The break is judged by a body close.",
      },
      {
        prompt:
          "The last bearish candle before a rally is a small inside bar within a large bearish candle. Which do you test as the order block?",
        label: "Inside bar",
        answer:
          "The large mother candle. If it meets the conditions, use it rather than the inside bar.",
        shows: "Use the mother candle.",
      },
    ],
    "Go back to the three rallies you marked in lesson 1. Check each order block against the four conditions, shift inwards where needed, and record how many survived.",
  ),
  beforeMovingOn(
    [
      "I can list the four conditions of a valid order block.",
      "I can explain why a sweep is a plus but not required.",
      "I can shift inwards when the last candle fails.",
      "I can mark the zone consistently.",
      "I can handle inside bars and engulfed candles.",
    ],
    "A valid order block is the last opposing candle, followed by a gap, part of a move that broke structure, and not yet revisited. If the last candle fails, move inwards until one passes.",
    "Next, Extreme and decisional POIs shows how to choose between the several POIs a single range can hold.",
  ),
];

const validMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the four conditions of a valid order block, how to shift inwards when a candle fails, how to mark the zone, and how to treat inside bars.",
  estimatedMinutes: 17,
  objectives: [
    "Apply the four conditions of a valid order block.",
    "Shift to the next candle when the first one fails.",
    "Mark order block zones consistently, including mother candles.",
  ],
  position: 2,
  prerequisites: ["smc-order-flow-and-order-blocks"],
  relatedLessonIds: [
    "smc-order-flow-and-order-blocks",
    "smc-extreme-and-decisional-pois",
  ],
  seoDescription:
    "What makes an order block valid: last opposing candle, fair value gap, break of structure and unmitigated.",
  seoTitle: "A Valid Order Block",
  slug: "smc-valid-order-blocks",
  title: "A valid order block",
};

// ---------- Lesson 3: extreme and decisional POIs ----------
const choiceSections: LessonSection[] = [
  {
    title: "Too many zones",
    shortTitle: "Too many zones",
    blocks: [
      prose(
        "Mark every order flow and order block on a strong impulse leg and you will often find four, five or more. They cannot all be equal. If you planned a trade at each, you would lose at most of them, because price usually reacts at one or two and runs through the rest.",
        "This path limits the choice to at most two POIs per range, picked by where they sit relative to the inducement. To find them, you need the range from Level 2: the break of structure that defined it, the inducement on its impulse leg, and the origin of that leg.",
        "Choosing comes after the inducement is taken. Before that, price has not yet collected the liquidity that SMC treats as its fuel, and the POIs above the inducement are where many traders get caught.",
      ),
      {
        type: "keyPoint",
        title: "The order of work",
        points: [
          "Confirm the break of structure that defines the range.",
          "Mark the inducement on the impulse leg, and shift it if a newer valid pullback forms.",
          "Wait for the inducement to be taken.",
          "Only then mark the POIs and choose at most two.",
        ],
      },
    ],
  },
  {
    title: "POIs before inducement are traps",
    shortTitle: "Traps",
    blocks: [
      prose(
        "In a bullish range, the inducement is the low of the latest valid pullback on the impulse. Any POI that sits between current price and that inducement is reached before the inducement is taken. Traders who buy there put their stops just below, beside the inducement liquidity, adding to the pool that price is drawn to.",
        "So in this path, a POI that forms before the inducement, on the price side of it, is treated as a trap. It may cause a small bounce, but the expected path is through it, into the inducement, and on to the POIs beyond.",
        "Between the two POIs you choose, there may be other zones as well. Treat them the same way: as places where price may pause, not as places to plan a trade.",
      ),
      chart(
        "smc-l5-extreme-decisional",
        "A bullish impulse leg with three zones below price: a trap zone above the inducement low, a decisional zone just below the inducement, and an extreme zone at the origin of the leg.",
        "Above the inducement: a trap. Just below it: the decisional POI. At the origin of the leg: the extreme POI.",
      ),
    ],
  },
  {
    title: "The decisional and extreme POIs",
    shortTitle: "Two POIs",
    blocks: [
      prose(
        "The decisional POI is the first valid POI beyond the inducement: the first one price meets after the inducement is taken. It is where price decides whether to continue the trend from there or to go deeper. Treat it as roughly a fifty-fifty location; it often holds, and it often fails.",
        "The extreme POI is the valid POI at the origin of the impulse leg, the furthest one from current price. It is the last line for the range: if it fails with a body close through it, the structure that made the range is in doubt, and a change of character is the next thing to expect.",
        "A range does not always have both. Sometimes the first valid POI beyond the inducement is also the one at the origin, so there is only an extreme POI. And sometimes price takes the inducement and runs straight to external liquidity without touching either; that still confirms structure, but there is no trade from a POI.",
      ),
      {
        type: "comparisonTable",
        caption: "The two POIs of a range",
        columns: ["POI", "Where", "How to treat it"],
        rows: [
          [
            "Decisional",
            "The first valid POI beyond the inducement",
            "About fifty-fifty; it may hold or fail",
          ],
          [
            "Extreme",
            "At the origin of the impulse leg",
            "The last POI of the range; failure suggests a change of character",
          ],
          [
            "Trap",
            "Before the inducement, or between the two",
            "Not planned for",
          ],
        ],
      },
    ],
  },
  {
    title: "Order flow or order block at each POI",
    shortTitle: "Flow or block",
    blocks: [
      prose(
        "At each chosen location, apply Lesson 1: plan for the order flow first. If the order flow at the decisional POI has already been used, or fails, look at the valid order block inside it. The same holds at the extreme: its order flow first, then its order block as the final fallback.",
        "An order block can still be planned for when its parent order flow has been touched, but it is weaker than one whose order flow is untouched. Treat it as the last option, not the first.",
        "When a new break of structure happens, the range changes. Draw the new range, mark its inducement, and repeat the selection. POIs from the old range are no longer planned for.",
      ),
      {
        type: "example",
        title: "Choosing on a bullish range",
        children:
          "On AUD/USD one hour, a rally from 0.6520 breaks the high at 0.6575. The inducement is the low of the last valid pullback at 0.6551. An order flow at 0.6558 to 0.6564 sits above it: a trap. The first valid order flow below the inducement, 0.6540 to 0.6547, is the decisional POI. The order flow at the origin, 0.6520 to 0.6531, is the extreme POI.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish range has a valid order flow above the inducement low. The inducement has not been taken. What is that order flow?",
        label: "Order flow above the inducement",
        answer:
          "A trap. It sits before the inducement, so price is expected to pass through it to take the inducement.",
        shows: "POIs before inducement are traps.",
      },
      {
        prompt:
          "The inducement has been taken. Price reaches the decisional POI and closes through it. What do you look at next?",
        label: "The decisional POI fails",
        answer:
          "The extreme POI at the origin of the leg, which is now the last POI of the range.",
        shows: "Decisional first, extreme as the last line.",
      },
      {
        prompt:
          "Price then closes through the extreme POI as well. What does that suggest?",
        label: "The extreme fails too",
        answer:
          "The range's structure is in doubt; expect a change of character and re-map in the new direction.",
        shows: "Failure of the extreme POI is a warning about structure.",
      },
    ],
    "On a one-hour chart, pick one bullish and one bearish range. Mark the inducement, then the trap, decisional and extreme POIs, and replay the chart candle by candle to see which held.",
  ),
  beforeMovingOn(
    [
      "I can follow the order of work for choosing POIs.",
      "I can explain why POIs before the inducement are traps.",
      "I can find the decisional and extreme POIs of a range.",
      "I can explain what the failure of each one means.",
      "I can choose between order flow and order block at each POI.",
    ],
    "Wait for the inducement, then choose at most two POIs: the decisional one just beyond it, which is about fifty-fifty, and the extreme one at the origin, which is the last line of the range.",
    "Next, Mitigation sets out exactly when a POI counts as used and when an old one stops mattering.",
  ),
];

const choiceMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn how to choose at most two POIs per range: why POIs before inducement are traps, and how the decisional and extreme POIs behave.",
  estimatedMinutes: 17,
  objectives: [
    "Explain why POIs before the inducement are traps.",
    "Identify the decisional and extreme POIs of a range.",
    "Choose between order flow and order block at each POI.",
  ],
  position: 3,
  prerequisites: ["smc-valid-order-blocks"],
  relatedLessonIds: ["smc-valid-order-blocks", "smc-mitigation"],
  seoDescription:
    "Extreme and decisional points of interest in Smart Money Concepts: choosing at most two POIs per range and avoiding traps.",
  seoTitle: "Extreme and Decisional POIs",
  slug: "smc-extreme-and-decisional-pois",
  title: "Extreme and decisional POIs",
};

// ---------- Lesson 4: mitigation ----------
const mitigationSections: LessonSection[] = [
  {
    title: "What mitigation means",
    shortTitle: "Mitigation",
    blocks: [
      prose(
        "Mitigation is price returning into a POI after it formed. In SMC's reading, that return lets the large participant fill the orders left behind, or close the losing part of an earlier position. Either way, the orders that made the zone are assumed to be used up by the first return.",
        "That is why a POI is planned for only while it is unmitigated, and why it is used only once. If price returned and reacted, the reaction was the trade. If price comes back a second time, there is no reason to expect the same orders to be waiting.",
        "Mitigation is not the same as failure. A mitigated POI was touched; it may have held well. A failed POI was closed through. Both are finished as planning zones.",
      ),
      {
        type: "definition",
        term: "Mitigation",
        children:
          "The first return of price into a POI after it formed. A mitigated POI is treated as used and is not planned for again.",
      },
    ],
  },
  {
    title: "A wick counts",
    shortTitle: "A wick counts",
    blocks: [
      prose(
        "Price does not need to close inside a zone, or reach its far side, to mitigate it. A wick that trades into the zone and pulls back out is enough. Many traders see a zone that was only wicked as still fresh, plan a trade there, and are surprised when price runs through it on the next visit.",
        "This is the opposite of the rule for breaks. For a break of structure, a wick is not enough and only a body close counts. For mitigation, any trading inside the zone counts, because the question is whether orders could have been filled there, and a wick fills orders.",
        "Use the zone as you marked it. If you mark whole candles, a wick into the candle's range mitigates it; if you mark from open to wick, a wick into that thinner zone does.",
      ),
      chart(
        "smc-l5-mitigation",
        "Left: price returns and only wicks into a bullish order block before rallying; the zone is marked as mitigated, and a later return runs straight through it. Right: a shallow one-candle dip touches an inner zone without being a valid pullback, so that zone is still unmitigated.",
        "Left: a wick into the zone mitigates it, and the second visit runs through. Right: a touch by an invalid pullback does not count.",
      ),
    ],
  },
  {
    title: "Touches that do not count",
    shortTitle: "Touches that don't count",
    blocks: [
      prose(
        "One kind of touch does not mitigate a POI: a touch made by a move that is not a valid pullback. Level 1 set the rule: a pullback is valid when a candle trades through the previous candle's low (bullish) or high (bearish), and it retraces about 38.2% or more of the leg.",
        "While an impulse is still forming, a shallow dip of one candle can graze an inner zone without meeting those rules. That dip is part of the impulse, not a return to the zone, so the zone is still unmitigated. Count the first touch made by a valid pullback.",
        "This matters most for decisional POIs, which sit inside the impulse and are touched by its small dips more often than the extreme POI at the origin.",
      ),
      {
        type: "comparisonTable",
        caption: "Did the POI get mitigated?",
        columns: ["What happened", "Mitigated?", "Why"],
        rows: [
          [
            "A valid pullback wicked into the zone",
            "Yes",
            "Any trading inside the zone counts",
          ],
          [
            "A valid pullback closed inside the zone",
            "Yes",
            "Price traded inside the zone",
          ],
          [
            "A shallow dip during the impulse grazed it",
            "No",
            "Not a valid pullback, so not a return",
          ],
          [
            "A body closed through the far side",
            "Failed",
            "The zone did not hold",
          ],
        ],
      },
    ],
  },
  {
    title: "When old POIs expire",
    shortTitle: "Old POIs expire",
    blocks: [
      prose(
        "POIs belong to a range. When price makes a new break of structure, a new range begins, with its own impulse, inducement and POIs. The POIs of the old range expire, even if price never returned to them.",
        "Expired does not mean invisible. Price may still react briefly at an old zone, and that is worth knowing. But it is not planned for as a POI, and a trade from it should not target the old range's external liquidity.",
        "The same applies after a change of character. The old direction's POIs expire, and you re-map in the new direction: new range, new inducement, new POIs.",
      ),
      {
        type: "example",
        title: "An expired zone",
        children:
          "On USD/JPY fifteen minutes, an order block at 151.20 to 151.32 forms on a rally that breaks 151.80. Price never returns to it and breaks 152.30, starting a new range. The 151.20 zone is now from an old range. A later fall to it produces a short bounce, but it is no longer planned for.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A valid pullback reaches a bearish order block with its wick only, then falls. Two days later price rises to the same order block. Should you plan a short there?",
        label: "Second visit after a wick",
        answer: "No. The wick mitigated it on the first visit, so it is spent.",
        shows: "A wick counts as mitigation.",
      },
      {
        prompt:
          "During a rally, a single small red candle grazes an inner bullish order flow and the rally continues. The dip retraced 10% of the leg. Is the order flow mitigated?",
        label: "Shallow dip grazes a zone",
        answer:
          "No. A 10% one-candle dip is not a valid pullback, so the zone is still unmitigated.",
        shows: "Only a valid pullback mitigates.",
      },
      {
        prompt:
          "An unmitigated order block belongs to a range that was replaced by a new break of structure. Is it still a POI?",
        label: "Untouched zone from an old range",
        answer:
          "No. It expired with its range. Price may react there briefly, but it is not planned for.",
        shows: "POIs expire when the range changes.",
      },
    ],
    "Take the POIs you chose in lesson 3 and follow them forward. Mark each as unmitigated, mitigated, failed or expired, with the candle that changed its state.",
  ),
  beforeMovingOn(
    [
      "I can define mitigation and tell it apart from failure.",
      "I can explain why a wick counts as mitigation.",
      "I can explain why a touch by an invalid pullback does not count.",
      "I can explain when POIs from an old range expire.",
      "I can label a POI's state on a chart.",
    ],
    "A POI is used on its first return, even by a wick, as long as that return is a valid pullback. When structure makes a new range, the old range's POIs expire.",
    "Next, Refining order blocks shows how to narrow a higher-timeframe zone on a lower timeframe, and how far to take that.",
  ),
];

const mitigationMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what mitigation is, why a wick counts, which touches do not count, and when POIs from an old range expire.",
  estimatedMinutes: 15,
  objectives: [
    "Define mitigation and tell it apart from failure.",
    "Decide whether a touch mitigated a POI.",
    "Explain when old POIs expire.",
  ],
  position: 4,
  prerequisites: ["smc-extreme-and-decisional-pois"],
  relatedLessonIds: [
    "smc-extreme-and-decisional-pois",
    "smc-refining-order-blocks",
  ],
  seoDescription:
    "Mitigation in Smart Money Concepts: why a wick counts, which touches do not, and when old points of interest expire.",
  seoTitle: "Mitigation of Order Blocks",
  slug: "smc-mitigation",
  title: "Mitigation",
};

// ---------- Lesson 5: refining order blocks ----------
const refineSections: LessonSection[] = [
  {
    title: "Why refine",
    shortTitle: "Why refine",
    blocks: [
      prose(
        "A POI marked on a higher timeframe can be wide. A one-hour order flow might span 40 pips, and a stop beyond it makes the trade large for the reward on offer. Refining means looking inside that zone on a lower timeframe to find the smaller area where the move really began.",
        "Mark the POI on your trading timeframe first; that is where it earns its place, with its gap, its break and its inducement. Then open a lower timeframe and look inside the zone only. A common pairing is a one-hour or fifteen-minute zone refined on the five-minute or one-minute chart.",
        "Refining does not create new POIs. The lower-timeframe zone is only valid because it sits inside a higher-timeframe POI that passed every test.",
      ),
      {
        type: "keyPoint",
        title: "Common timeframe pairs",
        points: [
          "Four-hour zone, refined on the fifteen-minute chart.",
          "One-hour zone, refined on the five-minute chart.",
          "Fifteen-minute zone, refined on the one-minute chart.",
        ],
      },
    ],
  },
  {
    title: "How to refine",
    shortTitle: "How to refine",
    blocks: [
      prose(
        "Open the lower timeframe and find the candles that make up the higher-timeframe zone. Inside them, apply the same rules as before: find the last opposing candle before the move away, check for a gap after it, and check that the move broke lower-timeframe structure. That candle is the refined order block.",
        "Often the refined zone sits at one edge of the original: near the low of a bullish zone, where the largest buying was done. Sometimes it sits in the middle, below a gap that the lower timeframe shows clearly. Either is fine, as long as it meets the conditions.",
        "Keep the original zone on the chart. The refined zone tells you where to look most closely; the original zone tells you where the idea is wrong. The stop for a refined entry still belongs beyond the point that proves the idea wrong, which Level 10 covers.",
      ),
      chart(
        "smc-l5-refine",
        "Left: a wide one-hour bullish order block. Right: the same zone on the five-minute chart, with a much smaller refined order block near its low, followed by a gap and a break of the five-minute structure.",
        "The one-hour zone is wide. Inside it, the five-minute chart shows a small order block with a gap and a break: the refined zone.",
      ),
      {
        type: "example",
        title: "Narrowing a zone",
        children:
          "A one-hour bullish order block on EUR/USD spans 1.0810 to 1.0846: 36 pips. On the five-minute chart, the last bearish candle before the move up runs from 1.0812 to 1.0821, followed by a gap and a break of the five-minute lower high. The refined zone is 9 pips wide, a quarter of the original.",
      },
    ],
  },
  {
    title: "The cost of refining too far",
    shortTitle: "Over-refining",
    blocks: [
      prose(
        "Every refinement trades fills for precision. A narrower zone gives a smaller stop and a better reward for the risk, but price is less likely to reach it. If price keeps turning just before your refined entry, you are refining too much.",
        "Markets do not usually travel to the most extreme candle on the lowest timeframe; if they did, every move would end at the same tiny point. A common observation is that higher timeframes tend to respect order blocks, while on lower timeframes price often turns at a gap just above a bullish order block, or just below a bearish one, without reaching the block.",
        "A retracement can also stop short for another reason: if the pullback itself leaves gaps behind, price may turn to fill those instead, and never reach your zone. Accepting a few missed trades is part of refining.",
      ),
      {
        type: "warning",
        title: "Refining does not lower risk",
        children:
          "A smaller stop allows a larger position for the same amount at risk. It does not make a loss less likely, and a narrow zone is easier for a volatile wick to pierce. Keep the amount you risk per trade fixed.",
      },
    ],
  },
  {
    title: "Two ways to use the zone",
    shortTitle: "Two ways to enter",
    blocks: [
      prose(
        "Once you have a POI, there are two ways to act at it, and this path teaches both. The aggressive entry places a limit order at the zone in advance: it gets the best price and the smallest stop, and it takes every loss when the zone fails. The conservative entry waits for price to reach the zone and then for a reversal on a lower timeframe, such as a change of character, before entering: it misses some moves and has a wider stop, but avoids many failed zones.",
        "Refining fits both. For the aggressive entry, it decides where the limit order goes. For the conservative entry, it decides where to watch for the lower-timeframe reversal, and the order block left by that reversal becomes the refined entry zone.",
        "Level 9 covers entry models in detail. For now, the aim is to see order flows and order blocks as the places where those entries happen, not as entries on their own.",
      ),
      {
        type: "comparisonTable",
        caption: "Aggressive and conservative entries at a POI",
        columns: ["Aspect", "Aggressive", "Conservative"],
        rows: [
          [
            "How",
            "Limit order at the zone",
            "Wait for a lower-timeframe reversal in the zone",
          ],
          ["Stop", "Smaller", "Wider"],
          ["Missed trades", "Fewer", "More"],
          ["Losses from failed zones", "More", "Fewer"],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A fifteen-minute bearish order block spans 22 pips. Which timeframe would you open to refine it, and what do you look for?",
        label: "Refining a 15-minute zone",
        answer:
          "The one-minute chart. Inside the zone, find the last bullish candle before the move down, with a gap after it and a break of one-minute structure.",
        shows: "Refine with the same rules on a lower timeframe.",
      },
      {
        prompt:
          "Over two weeks, price has turned just above your refined zones five times without filling you. What does that suggest?",
        label: "Five near-misses",
        answer:
          "You are refining too far. Use a wider zone, or a gap above the order block, and accept a larger stop.",
        shows: "Precision costs fills.",
      },
      {
        prompt:
          "Your refined zone allows a stop of 8 pips instead of 30. Does that make the trade less risky?",
        label: "A smaller stop",
        answer:
          "Not by itself. It improves the reward for the risk, but the zone is easier to pierce. Keep the amount at risk fixed.",
        shows: "A tight stop is not lower risk.",
      },
    ],
    "Take two POIs from the previous lessons. Refine each on a lower timeframe, then compare the original and refined zones: width, stop size, and whether price reached each.",
  ),
  beforeMovingOn(
    [
      "I can explain why and when to refine a zone.",
      "I can refine an order block on a lower timeframe with the same rules.",
      "I can recognise over-refinement.",
      "I can explain why a tight stop is not lower risk.",
      "I can describe the aggressive and conservative entries at a POI.",
    ],
    "Refining narrows a higher-timeframe POI to the candle where the move began, which improves the reward for the risk but costs fills. Refine within reason, and keep the amount at risk fixed.",
    "Level 6 turns to the other zones SMC traders use, including breaker blocks and supply and demand. The Level 5 quiz checks this level first.",
  ),
];

const refineMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn how to refine a higher-timeframe order block on a lower timeframe, the cost of refining too far, and the two ways to act at a POI.",
  estimatedMinutes: 16,
  objectives: [
    "Refine an order block on a lower timeframe.",
    "Recognise and avoid over-refinement.",
    "Compare aggressive and conservative entries at a POI.",
  ],
  position: 5,
  prerequisites: ["smc-mitigation"],
  relatedLessonIds: ["smc-mitigation", "smc-valid-order-blocks"],
  seoDescription:
    "Refining order blocks on a lower timeframe in Smart Money Concepts: timeframe pairs, over-refinement and entries at a zone.",
  seoTitle: "Refining Order Blocks",
  slug: "smc-refining-order-blocks",
  title: "Refining order blocks",
};

export const smcLevel5Lessons = [
  smcLesson(flowMetadata, flowSections),
  smcLesson(validMetadata, validSections),
  smcLesson(choiceMetadata, choiceSections),
  smcLesson(mitigationMetadata, mitigationSections),
  smcLesson(refineMetadata, refineSections),
];
