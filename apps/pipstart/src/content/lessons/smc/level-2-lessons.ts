// SMC-b: Smart Money Concepts Level 2 (Internal and external structure, and inducement). Original
// PipStart text compiled from the approved master outline; no wording is taken from any video source.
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
  "level-2",
  "smc-structure-in-depth",
  "smc-internal-structure-and-inducement",
);

// ---------- Lesson 1: internal and external structure ----------
const layersSections: LessonSection[] = [
  {
    title: "Two layers of the same chart",
    shortTitle: "Two layers",
    blocks: [
      prose(
        "Every chart carries two layers of structure at once. The external layer is made of the swing points you mapped in Level 1: the strong low that produced the last break of structure, and the high the trend has reached. The internal layer is everything that happens between them: the smaller highs, lows and breaks inside a pullback or inside a leg.",
        "The two layers often disagree. During a pullback in an uptrend, the internal layer makes lower highs and lower lows, so it looks bearish. The external layer is still bullish, because no candle has closed below the strong low. Both readings are true at the same time. What matters is which one you use for which decision.",
        "In this path, direction comes from the external layer. The internal layer is used for timing: later levels look inside a pullback for the moment its internal structure turns back towards the external trend.",
      ),
      {
        type: "definition",
        term: "External and internal structure",
        children:
          "External structure is the swing structure of your chosen timeframe: the range from the strong low to the high (or the strong high to the low). Internal structure is the smaller swings and breaks inside that range.",
      },
      chart(
        "smc-l2-internal-external",
        "An external range from a swing low to a swing high. Inside it, the pullback makes its own lower lows and internal breaks, while the external structure stays bullish until price closes above the external high.",
        "The shaded range is external. Inside it, the pullback makes internal breaks downwards (iBOS), yet the external trend stays up and the next external BOS continues it.",
      ),
    ],
  },
  {
    title: "Pick a lane",
    shortTitle: "Pick a lane",
    blocks: [
      prose(
        "External and internal only make sense relative to a timeframe. A one-hour chart's internal swings are a five-minute chart's external swings. If you try to follow the external structure of every timeframe at once, you will always find one that disagrees with you.",
        "So pick one timeframe for structure and stay in that lane. The one-hour chart is a sensible default: it gives a few opportunities a week without the noise of very short timeframes. A four-hour or daily chart gives fewer setups that develop more slowly. Write down your choice and map external structure only on it.",
        "Using more than one timeframe is not wrong; it is how Level 8 builds a top-down routine. The rule is that each timeframe has one job. A higher timeframe gives context, your structure timeframe gives direction, and a lower timeframe will later give timing.",
      ),
      {
        type: "comparisonTable",
        caption: "Common timeframe roles (examples, not rules)",
        columns: ["Style", "Context", "Structure (direction)", "Timing"],
        rows: [
          ["Swing", "Weekly", "Daily", "4-hour or 1-hour"],
          ["Intraday", "Daily or 4-hour", "1-hour", "15-minute or 5-minute"],
          ["Short-term", "1-hour", "15-minute", "5-minute or 1-minute"],
        ],
      },
    ],
  },
  {
    title: "Reading the internal layer",
    shortTitle: "Internal layer",
    blocks: [
      prose(
        "Internal structure follows the same rules as external structure, on a smaller scale. A body close below an internal low during a pullback is an internal break of structure, often written iBOS. A body close back above the internal high that produced the latest internal low is an internal change of character, often written iCHoCH.",
        "The internal layer is most useful when it turns back towards the external trend. In an uptrend, a pullback's internal structure is bearish by definition. When that internal structure makes an iCHoCH upwards, the pullback may be ending. Later levels combine that turn with a zone from the external layer to time entries.",
        "While the internal layer is still moving against the trend, it is not a reason to change your external bias. It only tells you the pullback is still in progress.",
      ),
      {
        type: "example",
        title: "Both layers in one pullback",
        children: [
          "The external range on the one-hour chart runs from a strong low at 1.2600 to a high at 1.2750. The pullback falls to 1.2700, bounces to 1.2720 and falls again to 1.2680, closing below 1.2700: an internal BOS down.",
          "Price then closes above 1.2720, the internal high that produced the low at 1.2680: an internal CHoCH up. The external trend never changed, because 1.2600 held. The internal turn suggests the pullback may be over.",
        ],
      },
    ],
  },
  {
    title: "The most common mistake",
    shortTitle: "Common mistake",
    blocks: [
      prose(
        "The most common mapping mistake at this stage is to read internal structure as external. A trader sees a pullback make a lower low, calls the trend bearish, and sells into the middle of a bullish range just before it resumes. Often the internal low they sold is exactly where earlier buyers had placed their stops, and the move that takes those stops is the end of the pullback.",
        "The check is simple. Before calling a trend change, ask which low or high was broken. If it was not the strong point that produced the last external BOS, you are looking at the internal layer.",
      ),
      {
        type: "warning",
        title: "Internal breaks are not trend changes",
        children:
          "A break of an internal low inside an uptrend's pullback is internal structure, and it often takes liquidity before the trend resumes. Only a body close beyond the external strong point changes the external trend.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "On the one-hour chart the strong low is 1.0700 and the high is 1.0820. During the pullback, a candle closes below an internal low at 1.0760. Is the one-hour trend still up?",
        label: "Close below 1.0760",
        answer:
          "Yes. 1.0760 is internal. The external trend changes only with a close below 1.0700.",
        shows: "Direction comes from the external layer.",
      },
      {
        prompt:
          "You chose the one-hour chart for structure. The five-minute chart has just made a bearish CHoCH. Does your bias change?",
        label: "A five-minute CHoCH",
        answer:
          "No. The five-minute chart is internal to your one-hour structure; it can help with timing later but does not set direction.",
        shows: "Pick one lane for direction.",
      },
      {
        prompt:
          "During a bullish pullback, internal structure has been making lower lows. What internal event would suggest the pullback may be ending?",
        label: "The end of a pullback",
        answer:
          "An internal CHoCH upwards: a body close above the internal high that produced the latest internal low.",
        shows: "The internal layer is used for timing.",
      },
    ],
    "If any answer changed your external bias because of an internal break, return to section 1 and redraw the external range before reading on.",
  ),
  beforeMovingOn(
    [
      "I can explain external and internal structure on one chart.",
      "I can explain why direction comes from the external layer.",
      "I can choose one timeframe for structure and give each timeframe one job.",
      "I can identify an internal BOS and an internal CHoCH.",
      "I can explain why internal breaks are not trend changes.",
    ],
    "External structure sets direction; internal structure shows what a pullback is doing. Map both, but never let an internal break change the external trend.",
    "Next, Major and minor structure gives this path's rule for the two words and shows how engulfed pullbacks are treated.",
  ),
];

const layersMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the difference between external and internal structure, why direction comes from the external layer, and how to pick one timeframe.",
  estimatedMinutes: 17,
  objectives: [
    "Separate external and internal structure on one chart.",
    "Choose one timeframe for structure and give other timeframes a single job.",
    "Read internal breaks without changing the external bias.",
  ],
  position: 1,
  prerequisites: ["smc-mapping-structure"],
  relatedLessonIds: ["smc-major-and-minor-structure"],
  seoDescription:
    "Internal versus external market structure in Smart Money Concepts, and why you should map one timeframe for direction.",
  seoTitle: "Internal and External Structure",
  slug: "smc-internal-and-external-structure",
  title: "Internal and external structure",
};

// ---------- Lesson 2: major and minor structure ----------
const majorSections: LessonSection[] = [
  {
    title: "What major and minor mean in this path",
    shortTitle: "Major and minor",
    blocks: [
      prose(
        "Major and minor are used loosely across SMC teaching, and different teachers mean different things by them. This path follows the meaning most of its sources agree on: major structure is external structure, and minor structure is internal structure. A major high or low is a swing point of your structure timeframe; a minor high or low is a swing inside it.",
        "The same labels carry over to everything built on structure. A major pullback is a pullback that shapes the external range; a minor pullback sits inside it. In the next lesson, a major inducement is the one taken from a major pullback, and a minor inducement is the one taken from a minor pullback.",
        "Using the words this way keeps one idea behind them: major is what decides direction, minor is detail inside it.",
      ),
      {
        type: "keyPoint",
        title: "This path's rule",
        points: [
          "Major structure = external structure of your timeframe.",
          "Minor structure = internal structure inside the major range.",
          "The labels apply the same way to pullbacks and to inducement.",
        ],
      },
    ],
  },
  {
    title: "Engulfed pullbacks",
    shortTitle: "Engulfed pullbacks",
    blocks: [
      prose(
        "Often a leg contains two pullbacks: a small one early on, and a deeper one later whose range covers the small one. When the deeper pullback's low is below the small pullback's low, the small pullback is engulfed: it sits entirely inside the larger correction's range. The small one is minor; the deeper one is major.",
        "This matters because the major pullback is the one that defines structure. Its low is the candidate strong low, and in the next lesson it is the level inducement is measured from. The engulfed pullback's low has already been taken by the deeper move, so it no longer has any liquidity under it.",
        "In practice, whenever you find two pullbacks in a leg, ask whether one contains the other. If it does, keep the outer one and set the inner one aside.",
      ),
      chart(
        "smc-l2-major-minor",
        "An impulse with a small pullback and a deeper pullback. The small pullback sits inside the deeper pullback's range, so it is minor; the deeper one is major.",
        "The early, small pullback lies inside the range of the later, deeper pullback. The deeper one is major, and its low is the one structure is measured from.",
      ),
      {
        type: "example",
        title: "Which pullback is major",
        children:
          "A bullish leg rises from 1.1000 to 1.1050, dips to 1.1040, rises to 1.1080 and pulls back to 1.1030 before rallying. The pullback to 1.1030 runs from 1.1080 to 1.1030 and covers 1.1040, so the dip to 1.1040 is minor and engulfed. The major pullback low is 1.1030.",
      },
    ],
  },
  {
    title: "Major and minor across timeframes",
    shortTitle: "Across timeframes",
    blocks: [
      prose(
        "Because major means external to a chosen timeframe, the same swing can be major on one chart and minor on another. A four-hour swing low is major on the four-hour chart and appears as a large, obvious low on the one-hour chart; a one-hour swing low is major there but minor on the four-hour chart.",
        "This is why a market can be bullish and bearish at the same time. The daily chart can be in a bearish leg while the one-hour chart has just made a bullish break of structure inside the daily pullback. Neither reading is wrong. A bias is only complete when it says which timeframe it belongs to.",
      ),
      {
        type: "comparisonTable",
        caption: "One market, three readings",
        columns: [
          "Timeframe",
          "Structure",
          "What it means for a one-hour trader",
        ],
        rows: [
          [
            "Daily",
            "Bearish: lower highs and lower lows",
            "Context: the larger move is down",
          ],
          [
            "One-hour",
            "Bullish BOS inside the daily pullback",
            "Direction on the chosen timeframe is up, against the daily",
          ],
          [
            "Five-minute",
            "Bearish internal pullback",
            "Detail: the one-hour leg is pulling back",
          ],
        ],
      },
    ],
  },
  {
    title: "Strong and weak points, and a variant you may meet",
    shortTitle: "Strong and weak",
    blocks: [
      prose(
        "Level 1 introduced strong and weak points. With major and minor in place they become more precise. In an uptrend the major strong low is the low that produced the last external BOS; the major weak high is the latest external high. Minor strong and weak points exist inside the range too, and they are usually the first to be taken.",
        "A useful extra marker: when a trend fails to make a new high and then changes character, the high it failed to break becomes strong. It is a level the market could not take, and it often caps the next rally.",
        "You will also meet a different use of the words. Some teachers call a pullback before a break of structure minor and a pullback after it major. That is a timing distinction, not a size one, and it can lead to a different inducement level. This path uses the external and internal meaning throughout. If you study other material, check which meaning it uses before comparing charts.",
      ),
      {
        type: "warning",
        title: "Same words, different meanings",
        children:
          "Before comparing your chart with any other source, check what it means by major and minor. In this path, major always means external structure and minor always means internal.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish leg has a pullback to 1.3020 and later a deeper pullback from 1.3080 to 1.3010. Which pullback is major?",
        label: "Pullbacks to 1.3020 and 1.3010",
        answer:
          "The pullback to 1.3010. Its range from 1.3080 to 1.3010 covers 1.3020, so the earlier pullback is engulfed and minor.",
        shows: "An engulfed pullback is minor.",
      },
      {
        prompt:
          "The daily chart is bearish and your one-hour chart has just made a bullish BOS. What is your bias on the one-hour chart?",
        label: "Daily bearish, one-hour BOS up",
        answer:
          "Bullish on the one-hour chart, against the daily context. State both: one-hour up, daily down.",
        shows: "A bias needs a timeframe.",
      },
      {
        prompt:
          "An uptrend fails to break its high at 1.4520 and then makes a CHoCH down. What role does 1.4520 now play?",
        label: "A high the market could not take",
        answer:
          "It is a strong high: a level the market failed to break, often a cap on the next rally.",
        shows: "Failed highs become strong points.",
      },
    ],
    "When two pullbacks overlap, always draw both ranges before deciding. The outer range is the one that counts.",
  ),
  beforeMovingOn(
    [
      "I can state this path's meaning of major and minor.",
      "I can identify an engulfed pullback and say why it is minor.",
      "I can explain why the same swing can be major on one timeframe and minor on another.",
      "I can name the strong and weak points of an uptrend.",
      "I can explain the timing-based variant of major and minor that some teachers use.",
    ],
    "Major is external and decides direction; minor is internal detail. When pullbacks overlap, the outer one is major.",
    "Next, Inducement uses the major pullback to mark where early traders are likely to be trapped, and why this path waits for that level to be taken.",
  ),
];

const majorMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn this path's rule for major and minor structure, how to treat engulfed pullbacks, and how strong and weak points fit.",
  estimatedMinutes: 16,
  objectives: [
    "Apply this path's meaning of major and minor structure.",
    "Identify engulfed pullbacks and keep the major one.",
    "State a bias with its timeframe and name strong and weak points.",
  ],
  position: 2,
  prerequisites: ["smc-internal-and-external-structure"],
  relatedLessonIds: ["smc-internal-and-external-structure", "smc-inducement"],
  seoDescription:
    "Major and minor market structure in Smart Money Concepts, engulfed pullbacks, and strong and weak highs and lows.",
  seoTitle: "Major and Minor Structure",
  slug: "smc-major-and-minor-structure",
  title: "Major and minor structure",
};

// ---------- Lesson 3: inducement ----------
const inducementSections: LessonSection[] = [
  {
    title: "What inducement is",
    shortTitle: "What it is",
    blocks: [
      prose(
        "After a break of structure, many traders want to join the trend at the first dip. They buy the first small pullback and place their stops just below it. That cluster of stops, sitting just beyond the latest valid pullback, is what SMC calls inducement: liquidity that tempts traders in early and is then taken.",
        "The idea is that price often needs that liquidity before it can continue. A pullback that goes far enough to take the inducement triggers the early buyers' stops, which provides sellers for larger buyers further down. Only after that has happened is the high above considered confirmed, and only then does this path look for a zone to trade from.",
        "Inducement is a description of where orders are likely to rest, not a fact about anyone's intentions. Treat it as a filter: it tells you when not to trade yet.",
      ),
      {
        type: "definition",
        term: "Inducement (IDM)",
        children:
          "The liquidity resting just beyond the latest valid pullback on the impulse leg that made the break of structure: below its low in an uptrend, above its high in a downtrend.",
      },
    ],
  },
  {
    title: "Marking the inducement",
    shortTitle: "Marking it",
    blocks: [
      prose(
        "Inducement is marked on the impulse, never on the correction. In an uptrend, find the impulse leg that made the latest break of structure and its latest valid pullback, using the candle rule from Level 1. The low of that pullback is the inducement level, and the liquidity sits just below it.",
        "If price has made no valid pullback since the break, use the last valid pullback before the break. After a change of character, the leg that made the CHoCH becomes the impulse, and the inducement is its first valid pullback.",
        "When pullbacks overlap, use the major one, following the previous lesson. An engulfed inner pullback has already had its liquidity taken.",
      ),
      chart(
        "smc-l2-inducement",
        "After a break of structure, the latest valid pullback on the impulse marks the inducement. Price later trades below it, which confirms the high, reaches a zone below, and breaks structure again.",
        "The pullback on the impulse after the BOS marks the inducement. Price later trades below it, which confirms the high; it then reaches a zone below and breaks structure again.",
      ),
      {
        type: "keyPoint",
        title: "Marking rules",
        points: [
          "Use the latest valid pullback on the impulse leg that made the BOS.",
          "No valid pullback since the BOS: use the last one before it.",
          "After a CHoCH: use the first valid pullback of the CHoCH leg.",
          "With overlapping pullbacks: use the major (outer) one.",
          "Never mark inducement on the corrective leg.",
        ],
      },
    ],
  },
  {
    title: "When the inducement shifts",
    shortTitle: "Shifting",
    blocks: [
      prose(
        "Inducement is not fixed. If price keeps climbing and makes a new valid pullback before the current inducement has been taken, the inducement shifts to the newer pullback. The older level is left behind; the newer one is now the nearest liquidity on the impulse.",
        "Inducement is taken when price trades beyond it, by a wick or a close; either is enough, because the point is that the resting orders were reached. Once it is taken, the highest point above it is the confirmed high, and the leg's swing points are settled.",
        "Some teachers also require the move that takes the inducement to contain at least three candles against the trend. This path treats that as a guideline: a single fast candle through the level still takes the orders, but a very small, quick dip deserves less weight than a proper pullback.",
      ),
      chart(
        "smc-l2-idm-shift",
        "A new valid pullback forms before the first inducement is taken, so the inducement shifts to the newer pullback. Price takes the shifted inducement, which confirms the high.",
        "A newer valid pullback formed before the first inducement was taken, so the inducement shifted up to it. Taking the shifted level confirms the high.",
      ),
      {
        type: "example",
        title: "Following the inducement",
        children: [
          "After a BOS above 1.0950, price rises to 1.0985 and pulls back validly to 1.0968: the inducement is just below 1.0968. Price then rises to 1.1010 and pulls back validly to 1.0995 without reaching 1.0968, so the inducement shifts to just below 1.0995.",
          "Price then rises to 1.1020 and falls to 1.0988, through 1.0995. The inducement is taken, and 1.1020, the highest point reached above it, becomes the confirmed high.",
        ],
      },
    ],
  },
  {
    title: "No trade before it is taken",
    shortTitle: "Wait for it",
    blocks: [
      prose(
        "The practical rule is short: no trade from a zone until the inducement has been taken. Zones that sit above the inducement in an uptrend are where early buyers enter, and they often fail as price drops through them to take the stops below. Later levels call these zones traps.",
        "Once the inducement is taken, the picture changes. The high is confirmed, the early buyers' stops have provided liquidity, and zones below the inducement, closer to the strong low, become the places this path studies for entries in Levels 5, 6 and 9.",
        "Inducement does not guarantee anything. Sometimes price takes the inducement, keeps falling and closes below the strong low: a change of character instead of a continuation. The rule only makes sure you are not among the first traders to be stopped.",
      ),
      {
        type: "comparisonTable",
        caption: "Four forms of inducement you will meet later",
        columns: ["Form", "What it looks like", "Covered in"],
        rows: [
          [
            "Structural",
            "A pullback low (or high) that early traders treat as support",
            "This lesson",
          ],
          [
            "Liquidity pool",
            "Equal highs or lows that look like strong levels",
            "Level 3",
          ],
          [
            "Fair value gap",
            "A gap partly filled to draw traders in before a full fill",
            "Level 4",
          ],
          [
            "Order block",
            "A nearer zone traded early before price reaches the main zone",
            "Level 5",
          ],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "After a bullish BOS, the impulse made a valid pullback to 1.2210 and the correction now forming has an internal low at 1.2190. Where is the inducement?",
        label: "Impulse pullback or correction low",
        answer:
          "Just below 1.2210, the latest valid pullback on the impulse. The 1.2190 low is on the correction and is not used.",
        shows: "Inducement is marked on the impulse.",
      },
      {
        prompt:
          "The inducement is below 1.0968. Before price reaches it, a new valid pullback forms at 1.0995. What happens to the inducement?",
        label: "A new pullback forms",
        answer: "It shifts to just below 1.0995, the newest valid pullback.",
        shows: "Inducement shifts to the newest valid pullback.",
      },
      {
        prompt:
          "A zone sits above the inducement in an uptrend and price reaches it first. What does this path suggest?",
        label: "A zone before the inducement",
        answer:
          "No trade. The inducement has not been taken, so the zone is likely a trap.",
        shows: "Wait for the inducement to be taken.",
      },
    ],
    "Mark the inducement on the five charts you mapped in Level 1, and note how often price took it before continuing.",
  ),
  beforeMovingOn(
    [
      "I can define inducement and say where it sits.",
      "I can mark the inducement on the impulse, including the no-pullback and after-CHoCH cases.",
      "I can explain when and why the inducement shifts.",
      "I can say when the inducement counts as taken and what that confirms.",
      "I can explain why this path does not trade a zone before the inducement is taken.",
    ],
    "Inducement is the nearest liquidity on the impulse. Mark it on the impulse, shift it when a newer pullback forms, and wait for it to be taken before trading any zone.",
    "Next, Choppy markets, consolidation and trendlines shows when structure stops being readable, and how trendlines create liquidity of their own.",
  ),
];

const inducementMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what inducement is, how to mark it on the impulse, when it shifts, and why this path waits for it to be taken.",
  estimatedMinutes: 18,
  objectives: [
    "Define inducement and mark it on the impulse leg.",
    "Shift the inducement correctly when a newer pullback forms.",
    "Explain why no trade is taken before the inducement is taken.",
  ],
  position: 3,
  prerequisites: ["smc-major-and-minor-structure"],
  relatedLessonIds: [
    "smc-major-and-minor-structure",
    "smc-choppy-markets-and-trendlines",
  ],
  seoDescription:
    "Inducement in Smart Money Concepts: where it sits, how to mark and shift it, and why to wait until it is taken.",
  seoTitle: "Inducement: Marking It and Waiting for It",
  slug: "smc-inducement",
  title: "Inducement: marking it and waiting for it",
};

// ---------- Lesson 4: choppy markets and trendlines ----------
const chopSections: LessonSection[] = [
  {
    title: "Recognising a choppy market",
    shortTitle: "Choppy markets",
    blocks: [
      prose(
        "Structure is only useful when it is readable. In a choppy market it is not: price breaks in one direction and then the other, candles overlap heavily, wicks poke out on both sides of a range, and no break gets follow-through. Mapping such a chart produces a change of character every few candles.",
        "The honest reading of a choppy chart is neutral. Neither buyers nor sellers are in control, so the external structure has no direction to follow. This path's advice is simple: do not force a map onto it. Wait until a body close leaves the area and the next leg makes structure of its own.",
        "Not trading is a position. You do not need to trade every day, and the days when structure is unclear are where many avoidable losses come from.",
      ),
      chart(
        "smc-l2-chop-trendline",
        "Left: a sideways range where wicks poke out on both sides without holding, so there is no clear structure. Right: lows rest on a rising trendline; price runs through the line, taking the orders beneath it, then rallies.",
        "Left: wicks on both sides of a range and no follow-through, so there is no clear structure. Right: lows rest on a rising line, price runs through it to take the orders below, then rallies.",
      ),
      {
        type: "keyPoint",
        title: "Signs of chop",
        points: [
          "Breaks in both directions within a short time.",
          "Heavily overlapping candles with no follow-through.",
          "Repeated wicks beyond both the range high and the range low.",
          "Pullbacks that fail the depth filter in both directions.",
        ],
      },
    ],
  },
  {
    title: "Consolidation inside structure",
    shortTitle: "Consolidation",
    blocks: [
      prose(
        "Consolidation is not always chop. Inside a clear trend, price often pauses in a range: a high and a low that both hold for a while. Many traders read these ranges as places where large orders are being filled, which is why a sharp move often follows them.",
        "A range builds liquidity on both sides. Buy stops collect above its high and sell stops below its low. It is common for one side to be swept before the real move: price wicks below the range low, takes the stops, and then leaves the range upwards, or the reverse. Under the body-close rule, a wick out of the range is a sweep; only a close beyond it starts a new leg.",
        "When a range forms inside an uptrend and above its strong low, the external trend is still up. Treat the range as a pause, mark its high and low, and wait for a close beyond one of them.",
      ),
      {
        type: "example",
        title: "A range inside an uptrend",
        children:
          "After a BOS, EUR/USD moves between 1.0880 and 1.0910 for a day; the strong low is 1.0840. A candle wicks to 1.0872 and closes at 1.0886, back inside: a sweep of the range low. Later a candle closes at 1.0918, above the range: the uptrend's next leg has started.",
      },
    ],
  },
  {
    title: "Trendlines as liquidity",
    shortTitle: "Trendlines",
    blocks: [
      prose(
        "Many traders draw trendlines through a trend's lows and buy each touch, with stops just below the line. Others wait to sell when the line breaks. Both habits put orders in the same place: just beneath the line. The neater the line, and the more touches it has, the more orders are likely to rest there.",
        "SMC therefore treats a clean trendline as liquidity. A fast move through the line can take those orders and then reverse in the trend's direction, especially when the run ends near a zone or below the inducement. A trendline break on its own is not a change of character. The trend changes only when a body closes below the strong low.",
        "Trendlines are also subjective: two traders rarely draw the same one. This path uses them only as a guide to where liquidity may rest, never as the structure itself.",
      ),
      {
        type: "warning",
        title: "A trendline break is not a CHoCH",
        children:
          "Price can break a rising trendline while the external trend stays up. Check the strong low: unless a body has closed below it, the trend has not changed character.",
      },
    ],
  },
  {
    title: "When to stand aside",
    shortTitle: "Stand aside",
    blocks: [
      prose(
        "The rules of this level and the last give you a short list of conditions under which this path does not look for trades. Use it as a checklist before every session. If any line is true, the chart needs more time.",
      ),
      {
        type: "keyPoint",
        title: "Stand aside when",
        points: [
          "The structure timeframe shows breaks in both directions with no follow-through.",
          "Price is inside a range and no body has closed beyond it.",
          "The external trend has just made a CHoCH without follow-through.",
          "The inducement for the current leg has not been taken.",
          "You cannot write the one-sentence summary of the map.",
        ],
      },
      prose(
        "Standing aside is part of the method, not a failure of it. Every level from here on adds conditions for trading; this list is the starting set of conditions for waiting.",
      ),
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Over the last day the one-hour chart has closed above its high, then below its low, then above again, with every break reversing within two candles. How do you read it?",
        label: "Breaks both ways",
        answer:
          "Choppy and neutral. Do not map a trend; wait for a break with follow-through.",
        shows: "Unreadable structure is a reason to wait.",
      },
      {
        prompt:
          "Inside an uptrend, price wicks below a range low and closes back inside. What happened, and has the trend changed?",
        label: "A wick below the range low",
        answer:
          "A sweep of the stops below the range. The trend has not changed; a close beyond the range is still needed.",
        shows: "A wick out of a range is a sweep.",
      },
      {
        prompt:
          "Price breaks a clean rising trendline but stays above the strong low. Is this a change of character?",
        label: "A trendline break",
        answer:
          "No. Only a body close below the strong low is a CHoCH. The run through the line may have taken liquidity.",
        shows: "Trendlines mark liquidity, not structure.",
      },
    ],
    "Look back at your mapped charts and mark the periods you would have stood aside. Many of the hardest-to-label sections should be among them.",
  ),
  beforeMovingOn(
    [
      "I can recognise a choppy market and explain why it is neutral.",
      "I can explain how a range builds liquidity on both sides.",
      "I can tell a sweep of a range from a break out of it.",
      "I can explain why a clean trendline is treated as liquidity.",
      "I can list the conditions under which this path stands aside.",
    ],
    "When structure is unreadable, wait. Ranges and trendlines build liquidity that is often taken before the real move, and neither a wick out of a range nor a trendline break changes the trend.",
    "Level 3 studies liquidity itself: where resting orders gather, how sessions create it, and the difference between a sweep and a run. The Level 2 quiz checks this level first.",
  ),
];

const chopMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to recognise choppy markets, read consolidation inside a trend, treat trendlines as liquidity, and know when to stand aside.",
  estimatedMinutes: 16,
  objectives: [
    "Recognise choppy, neutral price action and wait it out.",
    "Read consolidation and its sweeps inside a trend.",
    "Treat trendlines as liquidity rather than structure.",
  ],
  position: 4,
  prerequisites: ["smc-inducement"],
  relatedLessonIds: ["smc-inducement", "smc-internal-and-external-structure"],
  seoDescription:
    "Choppy markets, consolidation and trendline liquidity in Smart Money Concepts, and when to stand aside.",
  seoTitle: "Choppy Markets, Consolidation and Trendlines",
  slug: "smc-choppy-markets-and-trendlines",
  title: "Choppy markets, consolidation and trendlines",
};

export const smcLevel2Lessons = [
  smcLesson(layersMetadata, layersSections),
  smcLesson(majorMetadata, majorSections),
  smcLesson(inducementMetadata, inducementSections),
  smcLesson(chopMetadata, chopSections),
];
