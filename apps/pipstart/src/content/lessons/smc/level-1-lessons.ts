// SMC-b: Smart Money Concepts Level 1 (Reading price: swings and structure). Original PipStart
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
  "level-1",
  "smc-market-structure",
  "smc-swings-and-structure",
);

// ---------- Lesson 1: candle closes ----------
const closesSections: LessonSection[] = [
  {
    title: "What a candle's close records",
    shortTitle: "The close",
    blocks: [
      prose(
        "Every candle summarises one period of trading with four prices: where it opened, the highest and lowest prices traded, and where it closed. The open and close form the body; the high and low form the wicks. The body tells you where buyers and sellers stood when the period ended, and the wicks tell you how far price travelled before it came back.",
        "Level 0 showed that price moves when aggressive orders use up the resting orders at one price. A wick is the trace of that process going too far: price reached a level, found that nobody would keep trading there, and returned. The close is different. It is the price the market was still willing to accept when time ran out. That is why this path treats the close as the market's verdict and the wick as an attempt.",
        "On a continuous chart, the close of one candle is normally the open of the next. So when a candle closes beyond a level, the next period starts from beyond it too. When a candle only wicks beyond a level, the next period starts from back inside, and the attempt has to be repeated before anything has changed.",
      ),
      {
        type: "definition",
        term: "Body and wick",
        children:
          "The body is the range between a candle's open and close. A wick is the part of the range outside the body: prices that traded during the period but were not where the period ended.",
      },
      {
        type: "example",
        title: "Reading one candle",
        children:
          "A one-hour EUR/USD candle opens at 1.0850, trades up to 1.0874, falls to 1.0846 and closes at 1.0858. The body runs from 1.0850 to 1.0858. The upper wick from 1.0858 to 1.0874 shows 16 pips that traded but were given back before the hour ended.",
      },
    ],
  },
  {
    title: "The body-close rule",
    shortTitle: "Body-close rule",
    blocks: [
      prose(
        "Sources disagree on what confirms a break of a high or low. Some accept any trade beyond it; others insist on a close. This path follows one rule throughout: a break of structure, or a change of character, needs a full candle body close beyond the level. A wick beyond the level with the body back inside is a sweep, not a break.",
        "The rule removes a decision you would otherwise make under pressure. While a candle is still forming, price may be well beyond a high, and it is tempting to act. Under this rule nothing has happened until the candle closes. If it closes beyond, the break is confirmed. If it closes back inside, you have seen a sweep, which later levels treat as a sign of liquidity being taken.",
        "The rule also works in reverse. Once a candle has closed beyond a level, the break stays valid even if the next candle falls straight back. You update your map from that close and do not erase it because the following candles are uncomfortable.",
      ),
      chart(
        "smc-l1-body-close",
        "Two candles reach above the previous high. On the left the body closes back below it, which is a sweep. On the right the body closes above it, which is a break of structure.",
        "Left: the wick trades above the previous high but the body closes back below, so it is a sweep and price falls. Right: the body closes above the high, so structure has broken and price continues.",
      ),
      {
        type: "keyPoint",
        title: "Three outcomes at a level",
        points: [
          "Wick beyond, body closes back inside: a sweep, not a break.",
          "Body closes beyond the level: a break, confirmed at the close.",
          "Body closes exactly at the level or a fraction beyond it: treat it as not yet broken.",
        ],
      },
    ],
  },
  {
    title: "Why a wick is not enough",
    shortTitle: "Why not a wick",
    blocks: [
      prose(
        "A wick above a high means buyers pushed price into new territory and then could not hold it. Breakout traders who bought as price crossed the high are now holding positions below their entry. Their stop losses usually sit under the nearby lows, which become a target for the next move. Treating that wick as a break puts you in the same trapped position.",
        "This is the idea behind a short saying used by several teachers: a high is not broken until a candle closes above it. Until then the old high remains the high, and the low that launched the failed attempt becomes weaker, because everyone who bought the attempt is protecting it with stops.",
        "None of this means a wick predicts a reversal. Price often wicks above a high several times and then closes above it. The rule only says what you may conclude at each step: a wick tells you liquidity was tested, and a close tells you structure has changed.",
      ),
      {
        type: "example",
        title: "A wick that trapped buyers",
        children: [
          "On a one-hour chart, EUR/USD has a clear high at 1.0870. A candle trades up to 1.0882 and closes at 1.0864, back below the high. A trader who bought at 1.0872 as the high broke is already 8 pips under water at the close.",
          "Over the next three candles price falls to 1.0835, below the low of the move that made the attempt. Under this path's rule the uptrend's high is still 1.0870, and no break of structure happened.",
        ],
      },
    ],
  },
  {
    title: "Timeframe, distance and patience",
    shortTitle: "Timeframe and distance",
    blocks: [
      prose(
        "A close is judged on the timeframe you are mapping. A five-minute candle closing above a one-hour high is a break on the five-minute chart, not on the one-hour chart. If you map structure on the one-hour chart, wait for a one-hour candle to close, however exciting the lower timeframe looks.",
        "Distance matters too. A close a fraction of a pip beyond a level is not convincing; it can be the spread or ordinary noise. Write down your own minimum before you start, and keep it. A common starting point is a few pips on a one-hour chart and more on a daily chart. What matters is that you decide in advance and apply the same minimum every time.",
        "Finally, patience. Many false breaks happen in the last minutes of a candle and reverse before it closes, and others happen around major news when quotes are thin. Waiting for the close costs you some price on real breaks and saves you from many false ones. That trade-off is the point of the rule.",
      ),
      {
        type: "comparisonTable",
        caption: "What you see, what it means and what to do",
        columns: ["What you see", "What it means here", "What to do"],
        rows: [
          [
            "Price is above the high, candle still open",
            "Nothing is confirmed yet",
            "Wait for the close on your mapping timeframe.",
          ],
          [
            "Wick above, body closes back below",
            "A sweep of the liquidity above the high",
            "Keep the old high; note the sweep.",
          ],
          [
            "Body closes clearly above",
            "A break of structure",
            "Update the swing points from this close.",
          ],
          [
            "Body closes a fraction above",
            "Below your written minimum",
            "Treat it as not yet broken.",
          ],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A one-hour high sits at 1.0920. A candle trades to 1.0931 and closes at 1.0915. Is this a break of structure under this path's rule?",
        label: "Wick to 1.0931, close 1.0915",
        answer:
          "No. The body closed back below 1.0920, so it is a sweep and the high stays at 1.0920.",
        shows: "Only a body close beyond the level confirms a break.",
      },
      {
        prompt:
          "A candle closes at 1.0934, above the same high. The next candle falls to 1.0905. Is the break still valid?",
        label: "Close above, then a fall",
        answer:
          "Yes. The break was confirmed at the 1.0934 close; a later fall does not erase it. You update the map from that close.",
        shows: "A confirmed break is not undone by the next candle.",
      },
      {
        prompt:
          "You map structure on the one-hour chart. A five-minute candle closes above the one-hour high, but the one-hour candle has 20 minutes left. What do you do?",
        label: "Lower timeframe closes first",
        answer:
          "Wait. The break is judged on the one-hour close. The five-minute close is a break only on the five-minute chart.",
        shows: "Closes are judged on the timeframe you map.",
      },
      {
        prompt:
          "A candle closes 0.2 pips above a one-hour high. Your written minimum is 3 pips. Is it a break?",
        label: "A 0.2-pip close",
        answer:
          "Not under your rule. It is below your minimum, so you treat the high as not yet broken.",
        shows: "A minimum decided in advance removes in-the-moment judgement.",
      },
    ],
    "If you answered any of these by looking at how far the wick reached, read the body-close rule again. Every answer in this lesson depends on where the body closed, on which timeframe, and by how much.",
  ),
  beforeMovingOn(
    [
      "I can name the four prices a candle records and explain body and wick.",
      "I can state this path's rule for confirming a break of structure.",
      "I can explain why a wick beyond a high is a sweep, not a break.",
      "I can explain why a break stays valid after a fast reversal.",
      "I can explain why a close is judged on the timeframe I map, and why I set a minimum distance.",
    ],
    "The close is the market's verdict; the wick is an attempt. Under this path's rule, structure changes only when a candle body closes beyond the level.",
    "Next, Valid pullbacks shows which retracements count when you map swings, so that the highs and lows you test against are the right ones.",
  ),
];

const closesMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn why this path confirms breaks only with a candle body close, and how to judge closes by timeframe and distance.",
  estimatedMinutes: 16,
  objectives: [
    "Explain what a candle's body and wicks record.",
    "Apply the body-close rule to tell a break of structure from a sweep.",
    "Judge a close on the right timeframe with a minimum distance.",
  ],
  position: 1,
  prerequisites: ["smc-risks-myths-and-path-map"],
  relatedLessonIds: ["smc-valid-pullbacks"],
  seoDescription:
    "Why a candle body close, not a wick, confirms a break of structure in Smart Money Concepts.",
  seoTitle: "Candle Closes: Why the Body Decides a Break",
  slug: "smc-candle-closes-decide-breaks",
  title: "Candle closes: why the body decides a break",
};

// ---------- Lesson 2: valid pullbacks ----------
const pullbackSections: LessonSection[] = [
  {
    title: "Impulse, correction, continuation",
    shortTitle: "Legs of price",
    blocks: [
      prose(
        "Price rarely moves in a straight line. In a trend it moves in legs: an impulse in the trend's direction, a correction against it, and then a continuation. The correction is called a pullback. Every swing high and swing low on your map comes from deciding where one leg ended and the next began.",
        "That decision matters more than it looks. If you mistake a pause inside an impulse for a pullback, you will mark a swing low that is not really there. Every later step then builds on that mistake: the break of structure will be measured from the wrong high, and later in the path the order block and inducement will be placed in the wrong candle.",
        "This lesson gives two tests for a pullback. The candle rule tells you whether a pullback happened at all. The depth filter tells you whether it is large enough to count for structure on your timeframe.",
      ),
      {
        type: "definition",
        term: "Pullback",
        children:
          "A temporary move against the trend between two impulses. In an uptrend it is a move down that ends at a higher low; in a downtrend it is a move up that ends at a lower high.",
      },
    ],
  },
  {
    title: "The candle rule",
    shortTitle: "Candle rule",
    blocks: [
      prose(
        "In a bullish leg, a pullback has happened when a candle trades below the low of the previous candle. It does not matter whether it does so with a wick or a close, and it does not matter what colour the candle is. Several red candles that never trade below the previous candle's low are still part of one impulse.",
        "In a bearish leg the rule is mirrored: a pullback has happened when a candle trades above the high of the previous candle. Again, colour and wicks do not change the answer.",
        "One special case comes up often. When two candles make equal highs at the top of a bullish leg, compare the next candle with the low of the second of those two candles. If a candle then trades below that low, a pullback has happened.",
      ),
      chart(
        "smc-l1-pullback-rule",
        "Three candle sequences. A red candle that stays above the previous candle's low is not a pullback. A candle that trades below the previous candle's low is a valid pullback, whatever its colour.",
        "Left: a red candle stays above the previous candle's low, so the leg continues. Middle: a candle trades below the previous low, so a pullback has happened. Right: a green candle does the same and also counts.",
      ),
      {
        type: "keyPoint",
        title: "The candle rule in short",
        points: [
          "Bullish leg: a candle trades below the previous candle's low.",
          "Bearish leg: a candle trades above the previous candle's high.",
          "A wick is enough, and candle colour does not matter.",
          "With equal highs (or equal lows), measure from the second candle.",
        ],
      },
    ],
  },
  {
    title: "The depth filter",
    shortTitle: "Depth filter",
    blocks: [
      prose(
        "The candle rule finds every pullback, including tiny ones. On a busy chart that gives too many swings. Most of the sources this path draws on add a size test: a pullback counts for structure only when it retraces about 38.2% or more of the leg before it. A shallower pullback is internal noise, and the leg is treated as one move.",
        "To measure it, draw a Fibonacci retracement from the start of the leg to its end: from the low to the high in an uptrend. If the pullback reaches the 38.2% level or beyond, it counts, and its lowest point becomes the candidate higher low. If it stops short, ignore it for structure and keep measuring the leg from the same start.",
        "Some teachers also ask for at least three candles against the trend. This path teaches that as a guideline, not a rule. A deep pullback made of two large candles still counts; a long drift of small candles that never reaches 38.2% does not.",
      ),
      {
        type: "formula",
        expression:
          "Retracement % = (leg end − pullback extreme) ÷ (leg end − leg start) × 100",
        explanation:
          "For an uptrend: leg start is the low, leg end is the high, and the pullback extreme is the lowest point of the pullback.",
      },
      chart(
        "smc-l1-pullback-depth",
        "An impulse leg with Fibonacci levels. An early shallow dip is part of the same leg. The later pullback retraces past 38.2% of the leg, so it counts as a structural pullback.",
        "The small dip early in the leg is too shallow to count. The later pullback retraces beyond 38.2% of the whole leg, so it counts, and its low becomes the candidate higher low.",
      ),
      {
        type: "example",
        title: "Measuring a pullback",
        children:
          "A bullish leg runs from 1.0800 to 1.0900, a 100-pip leg. A pullback to 1.0870 retraces 30 pips, or 30%: too shallow, so the leg continues. A later pullback to 1.0855 retraces 45 pips, or 45%: it counts, and 1.0855 becomes the candidate higher low.",
      },
    ],
  },
  {
    title: "Six situations to check",
    shortTitle: "Six situations",
    blocks: [
      prose(
        "The table below gathers the situations you will meet most often. Cover the right-hand column, decide for yourself, and then check. Each answer depends only on the candle rule and, where noted, the depth filter.",
      ),
      {
        type: "comparisonTable",
        caption: "Is it a valid pullback?",
        columns: ["Situation", "Valid?", "Why"],
        rows: [
          [
            "Bullish leg: a red candle closes below the previous candle's low, then price makes a new high",
            "Yes",
            "A candle traded below the previous candle's low.",
          ],
          [
            "Bullish leg: new highs, but no candle ever trades below the previous candle's low",
            "No",
            "No candle met the rule, so it is one impulse.",
          ],
          [
            "Bullish leg: two candles with equal highs, then a wick below the second candle's low",
            "Yes",
            "With equal highs, measure from the second candle.",
          ],
          [
            "Bullish leg: a green candle wicks below the previous candle's low",
            "Yes",
            "Colour does not matter; the wick met the rule.",
          ],
          [
            "Bearish leg: lows keep breaking, but no candle trades above the previous candle's high",
            "No",
            "No candle met the mirrored rule.",
          ],
          [
            "Bullish leg: the candle rule is met, but the dip retraces only 20% of the leg",
            "Not for structure",
            "It fails the depth filter, so the leg continues.",
          ],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In a bullish leg, candle 3 has a low of 1.0862. Candle 4 is red, with a low of 1.0865. Has a pullback happened?",
        label: "Red candle, low 1.0865",
        answer:
          "No. Candle 4 stayed above candle 3's low of 1.0862, so the leg continues despite the red candle.",
        shows: "The rule is about the previous low, not colour.",
      },
      {
        prompt:
          "A bullish leg runs from 1.2500 to 1.2600. A pullback reaches 1.2560. How deep is it, and does it count for structure?",
        label: "Pullback to 1.2560",
        answer:
          "It retraces 40 of 100 pips, which is 40%. That is beyond 38.2%, so it counts.",
        shows: "Depth is measured against the whole leg.",
      },
      {
        prompt:
          "In a bearish leg, a green candle trades 2 pips above the previous candle's high and closes below it. Is that a pullback under the candle rule?",
        label: "Bearish leg, wick above",
        answer:
          "Yes. A wick above the previous candle's high meets the mirrored rule.",
        shows: "A wick is enough for the candle rule.",
      },
    ],
    "The candle rule answers whether a pullback happened; the depth filter answers whether it matters for structure on your timeframe. Use them in that order every time.",
  ),
  beforeMovingOn(
    [
      "I can describe impulse, correction and continuation.",
      "I can apply the candle rule in a bullish and a bearish leg.",
      "I can explain why candle colour does not decide a pullback.",
      "I can measure a pullback's depth as a percentage of the leg.",
      "I can explain the difference between a pullback and a structural pullback.",
    ],
    "A pullback is found with the candle rule and counted for structure with the depth filter. Getting it right is what makes every later swing point correct.",
    "Next, Swing points and trend uses these pullbacks to mark higher highs and higher lows, and to tell a trend from a range.",
  ),
];

const pullbackMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the candle rule that identifies a pullback and the 38.2% depth filter that decides whether it counts for structure.",
  estimatedMinutes: 17,
  objectives: [
    "Identify a valid pullback with the candle rule.",
    "Measure a pullback's depth and apply the 38.2% filter.",
    "Classify common pullback situations correctly.",
  ],
  position: 2,
  prerequisites: ["smc-candle-closes-decide-breaks"],
  relatedLessonIds: [
    "smc-candle-closes-decide-breaks",
    "smc-swing-points-and-trend",
  ],
  seoDescription:
    "How to identify a valid pullback with the candle rule and a 38.2% depth filter, with six practice situations.",
  seoTitle: "Valid Pullbacks: The Candle Rule and the Depth Filter",
  slug: "smc-valid-pullbacks",
  title: "Valid pullbacks: the candle rule and the depth filter",
};

// ---------- Lesson 3: swing points and trend ----------
const swingSections: LessonSection[] = [
  {
    title: "Swing highs, swing lows and when they are confirmed",
    shortTitle: "Swing points",
    blocks: [
      prose(
        "A swing high is the highest point of a leg before a valid pullback; a swing low is the lowest point of a pullback before the next leg. Together they are the reference points of market structure. Every break you test, and later every zone you mark, is measured from them.",
        "Swing points are confirmed after the fact. In an uptrend, the top of a leg becomes a swing high only once a valid pullback has moved away from it. The bottom of that pullback becomes the new higher low only once price has broken above the previous swing high with a body close. Until then it is a candidate, and you should label it as one.",
        "This delay is uncomfortable but honest. A chart labelled in real time will always lag a chart labelled with hindsight. When you study past charts, cover the candles to the right and label only what you could have known at that moment.",
      ),
      {
        type: "keyPoint",
        title: "When each point is confirmed",
        points: [
          "A swing high is confirmed when a valid pullback moves away from it.",
          "A higher low is confirmed when price closes above the previous swing high.",
          "Mirror both rules for a downtrend: lower lows and lower highs.",
        ],
      },
    ],
  },
  {
    title: "Three things a market can do",
    shortTitle: "Three phases",
    blocks: [
      prose(
        "At any moment, on any timeframe, a market is doing one of three things. In an uptrend it makes higher highs and higher lows. In a downtrend it makes lower highs and lower lows. In consolidation it moves sideways between a high and a low that keep holding, with breaks in neither direction lasting.",
        "Markets cycle between these phases. A trend often pauses in a range while large orders are filled, then either continues or reverses. Some teachers describe the cycle as accumulation, markup, distribution and markdown. The names matter less than the habit: before anything else, ask which of the three phases the chart is in.",
        "The answer decides what you look for. In a trend, you look for continuation after pullbacks. In a range, there is no structure to follow, and this path's advice is to wait until a body close leaves the range. Level 2 returns to ranges and choppy markets in more detail.",
      ),
      chart(
        "smc-l1-market-phases",
        "Price makes higher highs and higher lows, then moves sideways between a high and a low, then makes lower highs and lower lows.",
        "An uptrend of higher highs and higher lows, a consolidation where neither side holds a break, and a downtrend of lower highs and lower lows.",
      ),
      {
        type: "comparisonTable",
        caption: "The three phases at a glance",
        columns: ["Phase", "What you see", "What this path looks for"],
        rows: [
          [
            "Uptrend",
            "Higher highs and higher lows",
            "Buying opportunities after valid pullbacks",
          ],
          [
            "Downtrend",
            "Lower highs and lower lows",
            "Selling opportunities after valid pullbacks",
          ],
          [
            "Consolidation",
            "A high and a low that keep holding",
            "Nothing yet: wait for a close outside the range",
          ],
        ],
      },
    ],
  },
  {
    title: "Ideal and realistic trends, strong and weak points",
    shortTitle: "Real trends",
    blocks: [
      prose(
        "Textbook trends are neat staircases. Real trends are not. Inside a single leg there are stalls, small dips and fast spikes; pullbacks overlap; some legs are long and others short. If you label every wiggle, you will see trend changes every few candles. That is why the pullback tests from the previous lesson matter: they filter the wiggles out.",
        "It also helps to know which points the trend depends on. In an uptrend the latest higher low is the strong low: it produced the last break of structure, and the uptrend survives as long as no candle closes below it. The latest high is the weak high: price is expected to trade through it if the trend continues. In a downtrend the roles are mirrored.",
        "Strong and weak are expectations, not promises. A strong low can break; when it does, that is the change of character covered in the next lesson.",
      ),
      {
        type: "example",
        title: "Strong and weak in numbers",
        children:
          "In an uptrend, a candle closes above the old high at 1.0900, so the low of the pullback before it, 1.0860, becomes the strong low. The new high reached so far, 1.0935, is the weak high. As long as no candle closes below 1.0860, the uptrend stands.",
      },
    ],
  },
  {
    title: "The box method",
    shortTitle: "Box method",
    blocks: [
      prose(
        "The box method is a simple way to stop internal moves from confusing you. Draw a box from the latest swing low to the latest swing high. Everything that happens inside the box is internal. You do not relabel the trend because of lows and highs inside it.",
        "When a candle body closes above the top of the box, structure has broken upwards. The new swing low is the lowest point inside the box before that break, and you draw a new box from that low to the new high as it forms. If instead a candle body closes below the bottom of the box, the trend has changed character.",
        "The box also reminds you where the important levels are when you look at a chart quickly: the top and bottom of the current box. Everything else is detail.",
      ),
      chart(
        "smc-l1-box-method",
        "A box drawn from the swing low to the swing high. Moves inside the box are internal. When a candle closes above the box, the lowest point inside it becomes the new swing low.",
        "Moves inside the box are internal. When a candle closes above the box, the lowest point inside the box becomes the new swing low.",
      ),
      {
        type: "keyPoint",
        title: "The box method, step by step",
        points: [
          "Draw the box from the latest swing low to the latest swing high.",
          "Ignore highs and lows inside the box for trend direction.",
          "A body close above the box: the lowest point inside it becomes the new swing low.",
          "A body close below the box: the trend has changed character.",
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price makes a high at 1.1050, pulls back validly to 1.1010, and is now at 1.1040. Is 1.1010 a confirmed higher low?",
        label: "Low at 1.1010, price at 1.1040",
        answer:
          "Not yet. It becomes a confirmed higher low only when a candle closes above 1.1050.",
        shows: "A higher low is confirmed by the next break of structure.",
      },
      {
        prompt:
          "Over two weeks, price keeps reversing between 1.0800 and 1.0880 and no close outside lasts. Which phase is this, and what does this path suggest?",
        label: "Two weeks between two levels",
        answer:
          "Consolidation. Wait for a body close outside the range before mapping a trend.",
        shows: "A range has no structure to follow.",
      },
      {
        prompt:
          "Inside your box from 1.2400 to 1.2500, price makes a lower low at 1.2440. Does the uptrend change?",
        label: "A lower low inside the box",
        answer:
          "No. It is internal. Only a body close below 1.2400 would change the trend.",
        shows: "The box keeps internal moves from changing your bias.",
      },
    ],
    "If you labelled any internal move as a change of trend, redraw the box and check again. Trend changes only at the box's edges.",
  ),
  beforeMovingOn(
    [
      "I can say when a swing high and a higher low are confirmed.",
      "I can name the three phases and what each looks like.",
      "I can explain which points are strong and weak in a trend.",
      "I can draw a box and use it to ignore internal moves.",
      "I can explain why I label past charts without looking ahead.",
    ],
    "Structure is a small set of confirmed swing points. Find the phase, mark the box, and let the edges of the box, not every wiggle inside it, decide the trend.",
    "Next, Break of structure and change of character names the two kinds of break, and shows which low a reversal must break.",
  ),
];

const swingMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn when swing points are confirmed, the three phases a market can be in, strong and weak points, and the box method.",
  estimatedMinutes: 16,
  objectives: [
    "Confirm swing highs and higher lows at the right moment.",
    "Tell an uptrend, a downtrend and a consolidation apart.",
    "Use the box method to separate internal moves from structure.",
  ],
  position: 3,
  prerequisites: ["smc-valid-pullbacks"],
  relatedLessonIds: ["smc-valid-pullbacks", "smc-bos-and-choch"],
  seoDescription:
    "Swing highs and lows, the three market phases, strong and weak points, and the box method for reading trend.",
  seoTitle: "Swing Points, Trend and the Three Market Phases",
  slug: "smc-swing-points-and-trend",
  title: "Swing points, trend and the three market phases",
};

// ---------- Lesson 4: BOS and CHoCH ----------
const breakSections: LessonSection[] = [
  {
    title: "Break of structure: the trend continues",
    shortTitle: "Break of structure",
    blocks: [
      prose(
        "A break of structure (BOS) is a body close beyond the latest swing point in the direction of the trend: above the latest swing high in an uptrend, below the latest swing low in a downtrend. It says the trend has continued. It also confirms the low of the pullback before it as the new higher low (or, in a downtrend, the high as the new lower high).",
        "A BOS is not a signal to buy at the break. After a break, price often returns into the leg that made it before continuing, and buying the break means buying at the most expensive point of that leg. Later levels show where this path looks for entries; for now, treat a BOS as information about who is in control.",
        "Each BOS also resets your reference points. After a bullish BOS, the leg that made it has a new strong low, and the next BOS will be measured from the new high.",
      ),
      {
        type: "definition",
        term: "Break of structure (BOS)",
        children:
          "A candle body close beyond the latest swing high (in an uptrend) or swing low (in a downtrend). It signals continuation of the trend.",
      },
    ],
  },
  {
    title: "Change of character: which low must break",
    shortTitle: "Change of character",
    blocks: [
      prose(
        "A change of character (CHoCH) is the first body close against the trend beyond the point the trend depends on. In an uptrend, that point is the low that produced the latest break of structure. Follow the last BOS back to the swing low that launched it: a close below that low is a CHoCH.",
        "The most common mistake is to use a nearer low. After the latest high, price often makes small lower lows during its pullback. They are internal. A close below one of them shows the pullback is continuing, not that the trend has changed. Only the low that produced the last BOS, the strong low, carries the trend.",
        "In a downtrend the rule is mirrored: follow the last bearish BOS back to the swing high that launched it, and a body close above that high is a bullish CHoCH.",
      ),
      chart(
        "smc-l1-choch-origin",
        "After a break of structure, the protected low is the low that produced the new high. A close below an internal low is not a change of character; a close below the protected low is.",
        "The internal low after the latest high is not the level to watch. The CHoCH comes only when a body closes below the low that produced the latest high.",
      ),
      {
        type: "warning",
        title: "The nearer low is a trap",
        children:
          "Traders who sell a close below an internal low often place stops just above a nearby internal high. If the pullback is only a pullback, price returns above that high, the stops are taken, and the uptrend continues.",
      },
    ],
  },
  {
    title: "Minor and major changes of character",
    shortTitle: "Minor and major",
    blocks: [
      prose(
        "Some teachers separate two kinds of change of character. A minor CHoCH is a close beyond an internal point inside the current range. It says the internal structure has turned, which is useful for timing later, but it does not change the trend. A major CHoCH is a close beyond the strong low or high. That is the real shift, and it is what this path means by CHoCH unless it says otherwise.",
        "Keeping the two apart stops you from reversing your bias every time a pullback deepens. Level 2 builds on this with internal and external structure: the minor CHoCH belongs to the internal layer, the major CHoCH to the external one.",
      ),
      {
        type: "example",
        title: "One chart, two kinds of break",
        children: [
          "An uptrend's last BOS closed above 1.0900; the low that produced it is 1.0850. Price rises to 1.0940, falls to an internal low at 1.0915, bounces to 1.0930 and then closes at 1.0908.",
          "The close below 1.0915 is a minor CHoCH: internal structure has turned down. The trend is still up, because 1.0850 has not been closed below. Only a close under 1.0850 would be a major CHoCH.",
        ],
      },
    ],
  },
  {
    title: "Why changes of character fail",
    shortTitle: "Why CHoCHs fail",
    blocks: [
      prose(
        "A change of character tells you the side that was in control has lost it. It does not tell you the other side has taken over. After a bullish trend breaks down, the market may reverse, but it may also move sideways for a long time, or sweep the low and resume upwards.",
        "Two things make a change of character more convincing. First, a lower high before it: the trend failed to make a new high, then broke its strong low. Second, follow-through afterwards: a lower high and then a bearish BOS confirm that sellers are making structure of their own. Until that follow-through, treat a fresh CHoCH as a reason to stop buying, not yet a reason to sell.",
        "Breaks against the trend also fail often around obvious liquidity. A close just below a strong low that has many stops beneath it can be the start of a sweep that reverses on the next candle. The body-close rule still says the CHoCH happened; your plan should say what you need to see next.",
      ),
      {
        type: "comparisonTable",
        caption: "Break of structure and change of character compared",
        columns: ["Aspect", "Break of structure", "Change of character"],
        rows: [
          ["Direction", "With the trend", "Against the trend"],
          [
            "Level",
            "The latest swing high (uptrend) or low (downtrend)",
            "The swing that produced the last BOS",
          ],
          [
            "Confirmed by",
            "A body close beyond the level",
            "A body close beyond the level",
          ],
          [
            "What it tells you",
            "The trend continues",
            "The trend has lost control; wait for follow-through",
          ],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In an uptrend, the last BOS was a close above 1.3050, launched from a low at 1.2980. Price then makes an internal low at 1.3040. Which level must a candle close below for a CHoCH?",
        label: "Which low decides the CHoCH",
        answer:
          "1.2980, the low that produced the last BOS. A close below 1.3040 is only internal.",
        shows: "A CHoCH is measured from the swing that launched the last BOS.",
      },
      {
        prompt:
          "In a downtrend, a candle closes below the latest swing low. Is this a BOS or a CHoCH?",
        label: "Close below the latest low in a downtrend",
        answer: "A BOS: it breaks in the trend's direction.",
        shows: "Direction relative to the trend decides the name.",
      },
      {
        prompt:
          "A bullish trend has just made a CHoCH down. Price has not made a lower high yet. What does this path suggest?",
        label: "A fresh CHoCH",
        answer:
          "Stop looking for buys, but wait for a lower high and a bearish BOS before treating the trend as down.",
        shows: "A CHoCH means control was lost, not yet taken.",
      },
    ],
    "If you used the nearest low for any CHoCH, go back to the chart in section 2 and trace the last BOS to the low that launched it.",
  ),
  beforeMovingOn(
    [
      "I can define a break of structure and say what it confirms.",
      "I can explain why a BOS is not a signal to enter at the break.",
      "I can find the level a change of character must break.",
      "I can tell a minor CHoCH from a major one.",
      "I can explain why a change of character needs follow-through.",
    ],
    "A BOS says the trend continued; a CHoCH says it lost control. Both need a body close, and a CHoCH is always measured from the swing that produced the last BOS.",
    "Next, Mapping structure step by step puts the rules of this level together on one chart, in the order you will use them.",
  ),
];

const breakMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the difference between a break of structure and a change of character, which level a CHoCH must break, and why CHoCHs fail.",
  estimatedMinutes: 17,
  objectives: [
    "Define a break of structure and a change of character.",
    "Identify the swing a change of character must break.",
    "Explain why a change of character needs follow-through.",
  ],
  position: 4,
  prerequisites: ["smc-swing-points-and-trend"],
  relatedLessonIds: ["smc-swing-points-and-trend", "smc-mapping-structure"],
  seoDescription:
    "Break of structure versus change of character in Smart Money Concepts: which level a CHoCH must break and why CHoCHs fail.",
  seoTitle: "Break of Structure and Change of Character",
  slug: "smc-bos-and-choch",
  title: "Break of structure and change of character",
};

// ---------- Lesson 5: mapping structure ----------
const mappingSections: LessonSection[] = [
  {
    title: "Before you start: one timeframe, one clear swing",
    shortTitle: "Before you start",
    blocks: [
      prose(
        "Mapping structure means labelling a chart's swing points and breaks so that, at any moment, you can say which way the trend points and which level would change it. It is a skill of repetition. The rules are few; applying them the same way every time is the hard part.",
        "Start with a single timeframe. The one-hour chart is a good place to learn: it moves enough to show several swings a week without the noise of very low timeframes. Later levels add a higher timeframe for context and a lower one for entries, but mixing them now makes every rule harder to see.",
        "Then find a clear starting point: an obvious swing low or high, with a clear move away from it, roughly a hundred candles back. Mapping from a clear point is much easier than trying to label the latest candles first.",
      ),
      {
        type: "warning",
        title: "Map without looking ahead",
        children:
          "Scroll the chart so that the candles to the right of your current point are hidden, and move forward one candle at a time. Labels made with hindsight always look cleaner than the decisions you can make live.",
      },
    ],
  },
  {
    title: "The mapping routine",
    shortTitle: "The routine",
    blocks: [
      prose(
        "The routine below uses only the rules from this level: the body-close rule, the candle rule, the depth filter and the two kinds of break. Follow the steps in order. When a step cannot be completed, stop and wait for more candles rather than guessing.",
      ),
      {
        type: "keyPoint",
        title: "Seven steps for an uptrend (mirror them for a downtrend)",
        points: [
          "Step 1: Mark the starting swing low and follow the leg up.",
          "Step 2: Watch for a valid pullback with the candle rule.",
          "Step 3: Check its depth; below 38.2% of the leg, the leg continues.",
          "Step 4: Mark the top of the leg as the swing high once a counting pullback moves away from it.",
          "Step 5: When a body closes above that swing high, label the BOS and confirm the pullback low as the strong higher low.",
          "Step 6: Repeat from the new high, moving the strong low up after each BOS.",
          "Step 7: When a body closes below the strong low, label the CHoCH and start mapping a downtrend.",
        ],
      },
    ],
  },
  {
    title: "A worked chart",
    shortTitle: "Worked chart",
    blocks: [
      prose(
        "The chart below is an illustration with EUR/USD-style prices. It starts from a swing low at 1.0820. Price rises to 1.0865, pulls back deeply to 1.0845, and then closes above 1.0865: that is the first BOS, and 1.0845 becomes the strong higher low.",
        "The next leg rises to 1.0890 and pulls back to 1.0868, again beyond 38.2% of the leg. A close above 1.0890 is the second BOS, and the strong low moves up to 1.0868. Price then climbs to 1.0918, the highest high of the move.",
        "From 1.0918 price falls, bounces only to 1.0904 (a lower high, below 1.0918) and then closes below 1.0868. Because 1.0868 is the low that produced the last BOS, this is the CHoCH. A lower low follows. From here, the map is bearish until a close above the most recent lower high.",
      ),
      chart(
        "smc-l1-mapping",
        "A mapped chart: two breaks of structure in an uptrend, the highest high, a lower high, a change of character below the protected low, then a lower low.",
        "Steps 1 and 2: two breaks of structure. Step 3: the highest high. Step 4: a close below the protected low is the CHoCH. Step 5: a lower low confirms the new bearish leg.",
      ),
      {
        type: "example",
        title: "Checking one leg's depth",
        children:
          "The second leg runs from 1.0845 to 1.0890, which is 45 pips. The pullback to 1.0868 retraces 22 pips, about 49%, comfortably beyond 38.2%. So 1.0868 is a structural pullback, and it is the level the CHoCH is later measured from.",
      },
    ],
  },
  {
    title: "Common mapping mistakes",
    shortTitle: "Common mistakes",
    blocks: [
      prose(
        "Most mapping errors come from a handful of habits. Each one feels reasonable in the moment, which is why it helps to have them written down and to check your map against them after every session.",
      ),
      {
        type: "keyPoint",
        title: "Check your map for these",
        points: [
          "Labelling a wick beyond a level as a break.",
          "Measuring a CHoCH from an internal low instead of the low that produced the last BOS.",
          "Counting shallow dips as pullbacks, which creates swings that are not there.",
          "Moving the strong low to make the trend fit an idea you already have.",
          "Mapping several timeframes at once before one is mastered.",
          "Labelling with hindsight instead of candle by candle.",
        ],
      },
      prose(
        "A practical habit: after mapping a chart, write one sentence that states the trend, the level that would change it, and the level the trend would break next. If you cannot write that sentence, the map is not finished.",
      ),
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In the worked chart, why is the close below 1.0868 a CHoCH and not just a pullback?",
        label: "Why 1.0868 matters",
        answer:
          "Because 1.0868 is the low that produced the last BOS. A body close below it breaks the trend's strong low.",
        shows: "The strong low carries the trend.",
      },
      {
        prompt:
          "A leg runs from 1.1500 to 1.1560 and pulls back to 1.1545. Under the routine, what do you do next?",
        label: "Pullback to 1.1545",
        answer:
          "The pullback is 15 of 60 pips, 25%, so it does not count. Keep following the same leg from 1.1500.",
        shows: "Step 3 filters out shallow pullbacks.",
      },
      {
        prompt:
          "Write the one-sentence summary for a chart in an uptrend whose strong low is 1.2700 and whose latest high is 1.2790.",
        label: "The one-sentence summary",
        answer:
          "For example: the trend is up; a close below 1.2700 would change it; a close above 1.2790 would be the next BOS.",
        shows: "A finished map names the trend and both decisive levels.",
      },
    ],
    "Map at least five past charts with the routine before Level 2. Keep them: the next level adds internal and external layers to the same maps.",
  ),
  beforeMovingOn(
    [
      "I can explain why I start mapping on one timeframe from a clear swing.",
      "I can follow the seven-step routine in order.",
      "I can walk through a chart and label each BOS and the CHoCH.",
      "I can name the common mapping mistakes.",
      "I can summarise a map in one sentence.",
    ],
    "Mapping is the same few rules applied in the same order. A finished map always tells you the trend, the level that would change it and the next level to break.",
    "Level 2 adds the second layer: internal and external structure, major and minor points, and inducement. The Level 1 quiz checks this level first.",
  ),
];

const mappingMetadata: LessonMetadata = {
  ...common,
  description:
    "Put the Level 1 rules together in a seven-step mapping routine, follow a worked chart, and avoid the common mistakes.",
  estimatedMinutes: 18,
  objectives: [
    "Apply a step-by-step routine to map structure on one timeframe.",
    "Label breaks of structure and a change of character on a worked chart.",
    "Recognise and avoid common mapping mistakes.",
  ],
  position: 5,
  prerequisites: ["smc-bos-and-choch"],
  relatedLessonIds: ["smc-bos-and-choch", "smc-valid-pullbacks"],
  seoDescription:
    "A seven-step routine for mapping market structure, with a worked chart and the common mistakes to avoid.",
  seoTitle: "Mapping Market Structure Step by Step",
  slug: "smc-mapping-structure",
  title: "Mapping structure step by step",
};

export const smcLevel1Lessons = [
  smcLesson(closesMetadata, closesSections),
  smcLesson(pullbackMetadata, pullbackSections),
  smcLesson(swingMetadata, swingSections),
  smcLesson(breakMetadata, breakSections),
  smcLesson(mappingMetadata, mappingSections),
];
