// SMC-d: Smart Money Concepts Level 4 (Imbalance and fair value gaps). Original PipStart text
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

const common = smcCommon("level-4", "smc-imbalance", "smc-gaps-and-voids");

// ---------- Lesson 1: fair value gaps ----------
const fvgSections: LessonSection[] = [
  {
    title: "Fair value, imbalance and inefficiency",
    shortTitle: "Imbalance",
    blocks: [
      prose(
        "Level 3 gave the first reason SMC says price moves: to reach liquidity. This level covers the second: to rebalance. Markets spend much of their time in balance, moving sideways while buyers and sellers agree on a fair price and many trades happen in a narrow area. Then something changes, and price leaves that area quickly.",
        "When price leaves fast, it passes through some prices with very little trading. SMC separates the cause from the effect. The imbalance is the cause: at that moment, one side was far more urgent than the other. The inefficiency is the effect on the chart: a stretch of prices that was barely traded. Every trade still has a buyer and a seller; what was missing was balance between eagerness on the two sides.",
        "A fair value gap is the most common way SMC marks that inefficiency on a candlestick chart.",
      ),
      {
        type: "definition",
        term: "Imbalance and inefficiency",
        children:
          "Imbalance is the cause: one side of the market far more urgent than the other. Inefficiency is the effect: a range of prices that traded very little because price moved through it quickly.",
      },
    ],
  },
  {
    title: "The three-candle rule",
    shortTitle: "Three-candle rule",
    blocks: [
      prose(
        "A fair value gap (FVG) is found with three consecutive candles. In a bullish gap, the middle candle moves up so strongly that the low of the third candle stays above the high of the first. The prices between candle 1's high and candle 3's low were crossed only by candle 2. That range is the gap.",
        "A bearish gap is the mirror image: the high of the third candle stays below the low of the first, and the gap runs from candle 3's high to candle 1's low.",
        "A gap is confirmed only when candle 3 has closed. While candle 3 is still forming, its low (or high) can still reach back into candle 1, and the gap can disappear before it was ever real. As with breaks of structure, wait for the close.",
      ),
      chart(
        "smc-l4-fvg-anatomy",
        "Left: a bullish fair value gap between candle 1's high and candle 3's low. Right: a bearish fair value gap between candle 1's low and candle 3's high.",
        "Bullish: the gap runs from candle 1's high to candle 3's low. Bearish: from candle 3's high to candle 1's low. In both, only candle 2 traded there.",
      ),
      {
        type: "formula",
        expression:
          "Bullish gap: from C1 high to C3 low, when C3 low > C1 high. Bearish gap: from C3 high to C1 low, when C3 high < C1 low.",
        explanation:
          "Gap size is the difference between the two boundaries. If the boundaries touch or overlap, there is no gap.",
      },
      {
        type: "example",
        title: "Measuring a bearish gap",
        children:
          "On GBP/USD, candle 1 has a low of 1.2740, candle 2 falls sharply, and candle 3 has a high of 1.2718. Candle 3's high is below candle 1's low, so there is a bearish gap from 1.2718 to 1.2740: 22 pips.",
      },
    ],
  },
  {
    title: "Why price returns to gaps",
    shortTitle: "Why price returns",
    blocks: [
      prose(
        "Large participants usually trade with limit orders, because market orders of their size would move price against them. In a fast move, some of their limit orders inside the move go unfilled: price simply passed them by. Those orders are left resting in the gap, and the participants who placed them may wait for price to come back.",
        "So a gap is itself a kind of liquidity: unfilled orders at prices that barely traded. That is why price often returns into a gap after the move that created it, sometimes filling part of it and sometimes all of it, before continuing. Many traders describe markets as moving back and forth between pools of liquidity, and gaps are some of those pools.",
        "Returning is common, not certain. Some gaps are never revisited, and some are filled long after they stop being relevant. The next lessons show how to judge which gaps matter.",
      ),
      {
        type: "keyPoint",
        title: "Why gaps attract price",
        points: [
          "Large limit orders inside a fast move can be left unfilled.",
          "Those orders rest in the gap, making it a pool of liquidity.",
          "Price often returns to fill part or all of the gap before continuing.",
          "Returning is common, never guaranteed.",
        ],
      },
    ],
  },
  {
    title: "Marking gaps and what counts as filled",
    shortTitle: "Marking gaps",
    blocks: [
      prose(
        "Mark a gap as a box from its two boundaries, extended to the right until price returns. Use the exact wick prices of candle 1 and candle 3; small errors in the boundaries matter later, when stops and entries are placed relative to the gap.",
        "When price trades back into a gap, the gap is said to be mitigated. A partial return, part of the way in, leaves the rest of the gap still unfilled. A full return, all the way to the far boundary, fills it completely. Later lessons treat a gap as used once price has returned into it and reacted.",
        "Gaps exist on every timeframe, and they nest. A long wick on a daily candle often contains several gaps on the one-hour chart. If a higher-timeframe candle has a long, untested wick, look inside it on a lower timeframe for gaps that may still be open.",
      ),
      {
        type: "comparisonTable",
        caption: "States of a gap",
        columns: ["State", "What happened", "How to treat it"],
        rows: [
          [
            "Open",
            "Price has not returned into the gap",
            "A possible area of interest or target",
          ],
          [
            "Partly filled",
            "Price entered the gap but did not reach the far boundary",
            "The unfilled part may still matter",
          ],
          [
            "Filled",
            "Price reached the far boundary",
            "No longer an inefficiency",
          ],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Candle 1 high is 1.1050, candle 2 rallies hard, candle 3 low is 1.1062. Is there a gap, which kind, and how large?",
        label: "C1 high 1.1050, C3 low 1.1062",
        answer: "Yes, a bullish gap from 1.1050 to 1.1062: 12 pips.",
        shows: "A bullish gap runs from C1 high to C3 low.",
      },
      {
        prompt:
          "Candle 3 is still forming. Its low is currently above candle 1's high. Is the gap confirmed?",
        label: "Candle 3 still open",
        answer:
          "No. A gap is confirmed only when candle 3 closes; its low can still fall into candle 1's range.",
        shows: "Wait for the close, as with breaks.",
      },
      {
        prompt:
          "In your own words, why might a large participant's orders be left inside a gap?",
        label: "Why orders are left behind",
        answer:
          "They trade with limit orders. In a fast move price passes some of those orders without filling them, so they stay resting in the gap.",
        shows: "A gap can hold unfilled orders, which is why price returns.",
      },
    ],
    "Mark every gap on one day of a one-hour chart, then scroll forward and note which ones price returned to, and how far into each it went.",
  ),
  beforeMovingOn(
    [
      "I can explain imbalance as the cause and inefficiency as the effect.",
      "I can identify bullish and bearish gaps with the three-candle rule.",
      "I can explain why a gap is confirmed only when candle 3 closes.",
      "I can explain why price often returns into a gap.",
      "I can describe an open, partly filled and filled gap.",
    ],
    "A fair value gap is the stretch only candle 2 traded through. It may hold unfilled orders, so price often returns to it, but only after candle 3 has closed is it a gap at all.",
    "Next, Inverse gaps and the gap midpoint shows the two most-watched levels around a gap: its middle, and what happens when price closes straight through it.",
  ),
];

const fvgMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what imbalance and inefficiency mean, the three-candle rule for fair value gaps, why price returns to them, and how to mark them.",
  estimatedMinutes: 16,
  objectives: [
    "Explain imbalance and inefficiency.",
    "Identify and measure bullish and bearish fair value gaps.",
    "Explain why price often returns to a gap and how gaps are filled.",
  ],
  position: 1,
  prerequisites: ["smc-marking-liquidity"],
  relatedLessonIds: ["smc-inverse-gaps-and-midpoint"],
  seoDescription:
    "Fair value gaps in Smart Money Concepts: the three-candle rule, imbalance and inefficiency, and why price returns.",
  seoTitle: "Fair Value Gaps: The Three-candle Rule",
  slug: "smc-fair-value-gaps",
  title: "Fair value gaps: the three-candle rule",
};

// ---------- Lesson 2: inverse gaps and the midpoint ----------
const inverseSections: LessonSection[] = [
  {
    title: "The gap midpoint",
    shortTitle: "Midpoint",
    blocks: [
      prose(
        "The middle of a gap is one of the most watched levels in SMC. Some teachers call it consequent encroachment; this path simply calls it the midpoint. It is halfway between the gap's two boundaries.",
        "Price often returns only part of the way into a gap. A common pattern is a return to about the midpoint, a reaction, and continuation without the far half ever being filled. Traders who wait for the far boundary miss those moves; traders who enter at the near boundary sit through more of the return. The midpoint is a compromise many use.",
        "The midpoint also acts as a test. In a bullish gap, price that holds above the midpoint on a body-close basis is respecting the gap. A body close below the midpoint suggests the gap is weaker than expected, and a close through the whole gap means it has failed.",
      ),
      chart(
        "smc-l4-midpoint",
        "A bullish gap with its midpoint marked. Price returns into the gap, reaches the midpoint and reacts upwards without filling the whole gap.",
        "Price returns into the bullish gap, reaches its midpoint and reacts upwards; the lower half of the gap is never filled.",
      ),
      {
        type: "formula",
        expression: "Midpoint = (gap top + gap bottom) ÷ 2",
        explanation:
          "For a bullish gap from 1.0850 to 1.0868, the midpoint is (1.0868 + 1.0850) ÷ 2 = 1.0859.",
      },
    ],
  },
  {
    title: "When a gap fails: the inverse gap",
    shortTitle: "Inverse gaps",
    blocks: [
      prose(
        "A gap is expected to support price when it returns: a bullish gap from below, a bearish gap from above. Sometimes it does not. If a candle body closes all the way through a bullish gap, below its bottom, the gap has failed. The buyers expected there did not hold it.",
        "A failed gap often changes role. Price that later rallies back into the old bullish gap from below frequently meets selling there instead of buying. The gap is then called an inverse fair value gap (IFVG): a bullish gap that now acts as resistance, or a bearish gap that now acts as support.",
        "The reason is the same as for any level that breaks. Traders who bought in the gap are now losing, and many will sell to get out when price comes back to their entry. The failure also says the side that created the gap has lost control at that level.",
      ),
      chart(
        "smc-l4-inverse",
        "A bullish gap forms. Later a candle body closes below the whole gap, turning it into an inverse gap. When price rallies back into it from below, it is rejected and falls.",
        "A body close below the whole bullish gap turns it into an inverse gap. When price returns from below, the gap rejects it.",
      ),
      {
        type: "definition",
        term: "Inverse fair value gap",
        children:
          "A gap that price has closed through with a candle body. A bullish gap closed through from above becomes resistance; a bearish gap closed through from below becomes support.",
      },
    ],
  },
  {
    title: "Using inverse gaps in context",
    shortTitle: "In context",
    blocks: [
      prose(
        "Inverse gaps are most useful right after a change of character. When a bullish trend changes character, the move down often closes through one or more bullish gaps. Those gaps become inverse gaps above price, and they are natural places to watch on the pullback that follows: price may return into them and be rejected before the new bearish leg continues.",
        "Inside a healthy trend, an inverse gap against the trend deserves less weight. A bullish gap closed through during a deep pullback in a strong uptrend may simply be part of the pullback, and the trend can resume through it.",
        "As always, combine the gap with structure and liquidity. An inverse gap above price after a bearish change of character, with buy-side liquidity just above it, is a far stronger area than an isolated one.",
      ),
      {
        type: "example",
        title: "An inverse gap after a change of character",
        children:
          "A one-hour uptrend leaves a bullish gap from 1.3205 to 1.3218. Later a candle closes at 1.3196, below the gap, and below the strong low too: a change of character. Price falls to 1.3170, then rallies to 1.3214, inside the old gap, and is rejected. The gap, now inverse, marked the end of the pullback.",
      },
    ],
  },
  {
    title: "Cautions",
    shortTitle: "Cautions",
    blocks: [
      prose(
        "Midpoints and inverse gaps are popular, which is both their strength and their weakness. Because many traders watch them, they often see a reaction; for the same reason, obvious entries at them can become liquidity themselves.",
        "Keep two habits. First, judge every gap by the close, never by a wick: a wick through a gap that closes back inside has not inverted it. Second, treat a gap as one piece of evidence. Level 4's last lesson lists the conditions that make a gap worth acting on.",
      ),
      {
        type: "warning",
        title: "A wick through a gap does not invert it",
        children:
          "Only a candle body closing beyond the far boundary turns a gap into an inverse gap. A wick that pierces the gap and closes back inside leaves the gap intact.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish gap runs from 1.2410 to 1.2426. Where is its midpoint?",
        label: "Gap 1.2410–1.2426",
        answer: "(1.2426 + 1.2410) ÷ 2 = 1.2418.",
        shows: "The midpoint is halfway between the boundaries.",
      },
      {
        prompt:
          "Price wicks down to 1.2405, below that gap, and closes at 1.2414. Has the gap become an inverse gap?",
        label: "A wick below the gap",
        answer:
          "No. The body closed back inside the gap, so it has not been closed through.",
        shows: "Only a body close through the gap inverts it.",
      },
      {
        prompt:
          "After a bearish change of character, price rallies into an old bullish gap that was closed through. What does this lesson suggest?",
        label: "Rally into an inverse gap",
        answer:
          "Watch it as resistance: inverse gaps after a change of character are natural places for the pullback to end.",
        shows: "Inverse gaps matter most after a change of character.",
      },
    ],
    "On your mapped charts, find two gaps that were closed through and check what price did when it came back to them.",
  ),
  beforeMovingOn(
    [
      "I can calculate a gap's midpoint.",
      "I can explain why price often reacts at the midpoint.",
      "I can explain how a gap becomes an inverse gap.",
      "I can explain why inverse gaps matter most after a change of character.",
      "I can tell a wick through a gap from a close through it.",
    ],
    "The midpoint is where many reactions happen; a body close through the whole gap turns it inverse, and it may then act as the opposite level.",
    "Next, Liquidity voids and price gaps looks at larger inefficiencies: several gaps stacked together, and true gaps between candles.",
  ),
];

const inverseMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to use the gap midpoint, how a fair value gap becomes an inverse gap, and how to read inverse gaps in context.",
  estimatedMinutes: 15,
  objectives: [
    "Calculate and use a gap's midpoint.",
    "Identify an inverse fair value gap by a body close through the gap.",
    "Judge inverse gaps in the context of structure.",
  ],
  position: 2,
  prerequisites: ["smc-fair-value-gaps"],
  relatedLessonIds: ["smc-fair-value-gaps", "smc-liquidity-voids"],
  seoDescription:
    "The fair value gap midpoint and inverse fair value gaps in Smart Money Concepts, with how to read them in context.",
  seoTitle: "Inverse Gaps and the Gap Midpoint",
  slug: "smc-inverse-gaps-and-midpoint",
  title: "Inverse gaps and the gap midpoint",
};

// ---------- Lesson 3: liquidity voids ----------
const voidSections: LessonSection[] = [
  {
    title: "From one gap to a void",
    shortTitle: "Liquidity voids",
    blocks: [
      prose(
        "Sometimes price does not leave one gap but several in a row. Two or more strong candles in the same direction, with large bodies and small wicks, each leave a gap against the next. Together they form a liquidity void: a long stretch of price that was crossed almost without trading.",
        "Voids usually appear when price leaves a consolidation, often right after a liquidity level has been taken, or around major news. They are the clearest form of displacement, the word SMC uses for a fast, one-sided move that shows a large participant acting.",
        "Because so little traded inside a void, it tends to be revisited eventually. Some voids are revisited within hours, others much later.",
      ),
      {
        type: "definition",
        term: "Liquidity void",
        children:
          "A run of two or more large same-direction candles with small wicks, leaving stacked gaps: a long range of prices crossed with very little trading.",
      },
    ],
  },
  {
    title: "How voids are filled",
    shortTitle: "Filling a void",
    blocks: [
      prose(
        "Mark a void from its origin, where the fast move started, to its end, and divide it in half. A common pattern is a first return to about the 50% level, a reaction, and only later, if at all, a full return to the origin.",
        "The 50% level plays the same role as a single gap's midpoint, on a larger scale. In a strong trend, a return to half of a void and a reaction is often enough. If price closes beyond the 50% level and keeps going, the full void is more likely to be filled.",
        "Look for liquidity around the void too. Equal lows or a range forming just inside a bullish void are reasons price may travel into it; a consolidation that forms after the void can become the turning point when the void is revisited.",
      ),
      chart(
        "smc-l4-void",
        "A range breaks into three large candles that leave stacked gaps, a liquidity void. Price later returns to about half of the void and reacts.",
        "Three large candles leave stacked gaps. Price later returns to about 50% of the void and reacts, leaving the lower half untested.",
      ),
      {
        type: "example",
        title: "Measuring a void",
        children:
          "After a data release, EUR/USD rises from 1.0800 to 1.0860 in three one-hour candles with tiny wicks. The void runs from 1.0800 to 1.0860, so its 50% level is 1.0830. Two days later price falls to 1.0832, reacts, and rallies; the void's lower half is still open.",
      },
    ],
  },
  {
    title: "True price gaps",
    shortTitle: "Price gaps",
    blocks: [
      prose(
        "A true price gap is different from a fair value gap. It is a jump between one candle's close and the next candle's open, with no trading at all in between. Some teachers call it a vacuum block. It happens when the market opens after a pause or when news arrives while trading is thin.",
        "In spot Forex, which trades around the clock on weekdays, true gaps are rare. They appear mainly at the weekly open on Sunday evening, after weekend news. Markets with daily closes, such as many stock indices, show them far more often.",
        "Like voids, price gaps often act as magnets, but not all are filled. Treat them as one more kind of inefficiency, marked from the last price before the gap to the first price after it.",
      ),
      {
        type: "keyPoint",
        title: "Fair value gap, void and price gap",
        points: [
          "Fair value gap: three candles; only candle 2 traded the range.",
          "Liquidity void: several stacked gaps from a run of large candles.",
          "Price gap: no trading at all between one candle and the next.",
        ],
      },
    ],
  },
  {
    title: "Four kinds of gap by location",
    shortTitle: "Gap types",
    blocks: [
      prose(
        "Where a gap or void appears in a trend changes what it usually means. Chart readers long before SMC sorted gaps into four kinds, and the sorting still helps.",
      ),
      {
        type: "comparisonTable",
        caption: "Gaps and voids by where they appear",
        columns: ["Kind", "Where it appears", "What usually follows"],
        rows: [
          [
            "Common",
            "Inside a range, with no clear trend",
            "Often filled soon; little meaning",
          ],
          [
            "Breakaway",
            "As price leaves a range or breaks a key level",
            "Often revisited, then the new move continues",
          ],
          [
            "Continuation",
            "In the middle of an established trend",
            "May not be filled for a long time",
          ],
          [
            "Exhaustion",
            "At the end of a long trend",
            "A warning that the trend may be ending",
          ],
        ],
      },
      prose(
        "In SMC terms, a breakaway void that broke structure is usually the most useful: it shows displacement, and its 50% level is a natural place to watch when price returns.",
      ),
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Three one-hour candles rise from 1.2500 to 1.2575 with tiny wicks. Where is the void's 50% level?",
        label: "Void 1.2500–1.2575",
        answer: "(1.2575 + 1.2500) ÷ 2 = 1.25375, about 1.2538.",
        shows: "Voids are often first filled to about half.",
      },
      {
        prompt:
          "Why are true price gaps rare on spot Forex charts during the week?",
        label: "Price gaps in Forex",
        answer:
          "Spot Forex trades continuously on weekdays, so news is absorbed while trading continues; true gaps appear mainly at the weekly open.",
        shows: "A price gap needs a pause in trading.",
      },
      {
        prompt:
          "A large void appears as price breaks out of a two-day range and closes above the range high. Which kind of gap is it, and what usually follows?",
        label: "A void out of a range",
        answer:
          "A breakaway void. Price often revisits it, commonly to about 50%, and then continues in the breakout's direction.",
        shows: "Location in the trend changes a gap's meaning.",
      },
    ],
    "Find a liquidity void on a past chart, mark 0%, 50% and 100%, and note where price first returned.",
  ),
  beforeMovingOn(
    [
      "I can explain what a liquidity void is and how it forms.",
      "I can mark a void's 50% level and explain why it matters.",
      "I can tell a fair value gap, a void and a true price gap apart.",
      "I can explain when price gaps appear in Forex.",
      "I can name the four kinds of gap by location.",
    ],
    "Voids are stacked gaps from displacement; they are often revisited to about half first. Where a gap appears in the trend changes what it usually means.",
    "Next, Which gaps hold gives the filters this path uses to decide whether a gap is worth acting on.",
  ),
];

const voidMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what liquidity voids and true price gaps are, how voids are filled, and the four kinds of gap by location.",
  estimatedMinutes: 15,
  objectives: [
    "Identify a liquidity void and its 50% level.",
    "Distinguish fair value gaps, voids and true price gaps.",
    "Classify gaps by their location in a trend.",
  ],
  position: 3,
  prerequisites: ["smc-inverse-gaps-and-midpoint"],
  relatedLessonIds: ["smc-inverse-gaps-and-midpoint", "smc-which-gaps-hold"],
  seoDescription:
    "Liquidity voids and price gaps in Smart Money Concepts: stacked gaps, the 50% fill and the four kinds of gap.",
  seoTitle: "Liquidity Voids and Price Gaps",
  slug: "smc-liquidity-voids",
  title: "Liquidity voids and price gaps",
};

// ---------- Lesson 4: which gaps hold ----------
const holdSections: LessonSection[] = [
  {
    title: "Not every gap is worth acting on",
    shortTitle: "Filters",
    blocks: [
      prose(
        "Any active chart is full of gaps. If you treated each one as a place price must react, you would be wrong far more often than right. The sources this path draws on agree on a small set of filters that separate gaps worth watching from the rest.",
        "None of the filters is new. Each one applies an idea from an earlier level, structure, liquidity or the dealing range, to a gap. Together they turn a pattern into a reasoned area of interest.",
      ),
      {
        type: "keyPoint",
        title: "Five filters for a gap",
        points: [
          "With the trend: the gap points in the direction of the external structure.",
          "Part of a break: the move that left the gap broke structure.",
          "In the right half of the range: discount for a bullish gap, premium for a bearish one.",
          "A real inefficiency: a clear, untested gap, not a sliver.",
          "Liquidity around it: a pool taken on the way in, and a pool to target beyond.",
        ],
      },
    ],
  },
  {
    title: "Trend, break and location",
    shortTitle: "Trend and location",
    blocks: [
      prose(
        "First, the trend. A bullish gap in an uptrend has the external structure behind it; a bullish gap in a downtrend is usually just part of a pullback, and price often runs straight through it. Trade gaps in the trend's direction.",
        "Second, the break. A gap left by the move that broke structure shows the displacement that changed the market. A gap left by a small internal move is internal, and it carries less weight.",
        "Third, location. Draw the dealing range from the strong low to the high and split it at 50%, its equilibrium. The upper half is premium and the lower half is discount (Level 7 studies this in depth). A bullish gap in discount is buying at a relatively cheap price. A bullish gap in premium, however clean, is buying high, and pullbacks often pass through it on their way lower.",
      ),
      chart(
        "smc-l4-which-gap",
        "An uptrend leg leaves two gaps. On the pullback, price runs straight through the gap in the upper, premium half of the range and reacts from the gap in the lower, discount half.",
        "The leg left two gaps. Price ran through the one in premium, above equilibrium, and reacted from the one in discount.",
      ),
    ],
  },
  {
    title: "Real inefficiency, liquidity and one-time use",
    shortTitle: "Liquidity and use",
    blocks: [
      prose(
        "Fourth, the inefficiency must be real. A gap of a fraction of a pip between two wicks is not a meaningful stretch of untraded prices. A clear gap left by a strong candle, with the area untested since, is.",
        "Fifth, liquidity. A gap is more convincing when price takes a pool of liquidity on the way into it, such as equal lows just above a bullish gap, and when there is an obvious pool beyond to target, such as equal highs above the trend's high. Context matters more than the pattern.",
        "Finally, a gap is used once. When price has returned into it and reacted, the resting orders that made it attractive have been filled or pulled, and the traders it attracted are in. Treat a gap that has already been mitigated as spent, and look for the next one.",
      ),
      {
        type: "warning",
        title: "A used gap is spent",
        children:
          "Once price has returned into a gap and reacted, do not plan a second trade from the same gap. Its unfilled orders are gone.",
      },
    ],
  },
  {
    title: "Gaps as targets",
    shortTitle: "As targets",
    blocks: [
      prose(
        "Gaps are useful in the other direction too. An open gap ahead of price, in the direction of your trade, is a natural target: price often travels to fill it. In an uptrend, an open bearish gap above price left by an earlier drop is a reasonable place to take profit, alongside the buy-side liquidity of Level 3.",
        "This is why the liquidity map from Level 3 and the gap map from this level belong on the same chart. Together they show where price may turn and where it may be drawn to.",
      ),
      {
        type: "example",
        title: "Choosing between two gaps",
        children: [
          "A one-hour uptrend runs from a strong low at 1.0700 to a high at 1.0800, so equilibrium is 1.0750. The leg left a bullish gap from 1.0765 to 1.0778 in premium and another from 1.0712 to 1.0726 in discount. Equal lows sit at 1.0730, just above the lower gap.",
          "The lower gap passes every filter: with the trend, part of the break, in discount, a clear gap, and liquidity at 1.0730 to be taken on the way in. An open bearish gap above the high, from 1.0815 to 1.0830, is a sensible target.",
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In a one-hour downtrend, a clean bullish gap forms during a pullback. Should it be treated as a place to buy?",
        label: "A bullish gap in a downtrend",
        answer:
          "No. It is against the trend and part of a pullback; price often runs through such gaps.",
        shows: "Trade gaps in the trend's direction.",
      },
      {
        prompt:
          "A range runs from 1.3000 to 1.3100. A bullish gap sits from 1.3070 to 1.3082. Is it in premium or discount?",
        label: "Gap at 1.3070–1.3082",
        answer: "Premium: it is above the 50% level at 1.3050.",
        shows: "Bullish gaps are preferred in discount.",
      },
      {
        prompt:
          "Price returned into a bullish gap yesterday and rallied. It is now falling back towards the same gap. What does the one-time-use rule say?",
        label: "Back to a used gap",
        answer:
          "The gap is spent. Its orders were used yesterday, so do not plan a second trade from it.",
        shows: "A gap is used once.",
      },
    ],
    "Apply the five filters to every gap you marked in lesson 1. Count how many survive, and check how the survivors behaved compared with the rest.",
  ),
  beforeMovingOn(
    [
      "I can list the five filters for a gap.",
      "I can explain why counter-trend gaps are often run through.",
      "I can place a gap in premium or discount of the dealing range.",
      "I can explain why a gap is used only once.",
      "I can use an open gap as a target.",
    ],
    "A gap is worth watching when it is with the trend, part of a break, in the right half of the range, a real inefficiency, and surrounded by liquidity. Once used, it is spent.",
    "Level 5 turns to order flow and order blocks, the zones where moves start, and uses gaps as one of their conditions. The Level 4 quiz checks this level first.",
  ),
];

const holdMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the five filters that decide which fair value gaps are worth acting on, why gaps are used once, and how to use gaps as targets.",
  estimatedMinutes: 16,
  objectives: [
    "Apply five filters to judge a fair value gap.",
    "Place a gap in premium or discount of the dealing range.",
    "Use gaps once as areas of interest and as targets.",
  ],
  position: 4,
  prerequisites: ["smc-liquidity-voids"],
  relatedLessonIds: ["smc-liquidity-voids", "smc-fair-value-gaps"],
  seoDescription:
    "Which fair value gaps hold: trend, break, premium and discount, real inefficiency, liquidity, and one-time use.",
  seoTitle: "Which Fair Value Gaps Hold",
  slug: "smc-which-gaps-hold",
  title: "Which gaps hold",
};

export const smcLevel4Lessons = [
  smcLesson(fvgMetadata, fvgSections),
  smcLesson(inverseMetadata, inverseSections),
  smcLesson(voidMetadata, voidSections),
  smcLesson(holdMetadata, holdSections),
];
