// SMC-i: Smart Money Concepts Level 9 (Entry models). Original PipStart text compiled from the
// approved master outline; no wording is taken from any video source.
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
  "level-9",
  "smc-entry-models",
  "smc-ways-into-a-trade",
);

// ---------- Lesson 1: aggressive and conservative entries ----------
const entryTypeSections: LessonSection[] = [
  {
    title: "Two ways into the same zone",
    shortTitle: "Two ways in",
    blocks: [
      prose(
        "Levels 5 to 8 ended with a short list: a few POIs, filtered by structure, range position, liquidity and time. This level is about the last step, getting into a trade at one of them. There are only two basic ways to do it, and this path teaches both.",
        "The aggressive entry places a limit order at the zone before price arrives. If price reaches the zone, the order fills automatically. The conservative entry waits for price to reach the zone and then for proof that it is turning, usually a change of character on a lower timeframe, before entering.",
        "Neither is the right one. They trade different costs. The aggressive entry pays with more losing trades; the conservative entry pays with more missed trades. The entry models in the rest of this level can each be taken either way.",
      ),
      {
        type: "comparisonTable",
        caption: "The two basic entries",
        columns: ["Aspect", "Aggressive", "Conservative"],
        rows: [
          [
            "How",
            "Limit order at the zone, placed in advance",
            "Wait for a lower-timeframe turn inside the zone",
          ],
          ["Price", "Best available", "Usually a little worse"],
          ["Missed trades", "Fewer", "More"],
          ["Losses from failed zones", "More", "Fewer"],
          ["Screen time", "Little", "More, while price is in the zone"],
        ],
      },
    ],
  },
  {
    title: "The aggressive entry",
    shortTitle: "Aggressive",
    blocks: [
      prose(
        "Place a buy limit order at the near edge of a bullish zone, or at a refined level inside it, with the stop a few pips beyond the zone's far edge. A more cautious stop sits beyond the range's strong low instead: it lowers the reward for risk but survives a deeper sweep.",
        "The advantage is that you catch moves that only touch the zone and leave. Many of the best reactions are fast: price taps the order block and rallies without giving a lower-timeframe pattern to trade. The limit order is also calmer, because the decision is made before price arrives.",
        "The cost is that the order fills whether the zone holds or not. A zone that is broken straight through takes the full loss. Use the aggressive entry where the context is strongest: the extreme POI, a zone reached after a clean sweep, or a zone in line with the higher-timeframe trend. And manage the order: cancel it if the target is reached before it fills, or if structure moves on and a new range forms.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Before leaving a limit order",
        points: [
          "The zone passed the context checklist from Level 8.",
          "The inducement has been taken.",
          "The stop and target are set with the order.",
          "You know what would make you cancel the order.",
        ],
      },
    ],
  },
  {
    title: "The conservative entry",
    shortTitle: "Conservative",
    blocks: [
      prose(
        "Wait for price to enter the zone. Then drop to the lower timeframe of your pair and wait for it to turn, exactly as Level 8 described: a body close beyond the lower-timeframe inducement is the change of character. Enter either on that close or, for a better price, at the small POI the turn leaves behind.",
        "Entered on the close of the change-of-character candle, the stop sits below the low of the reaction and is usually wider than for a limit at the zone edge. Entered at the lower-timeframe POI, the stop can be tighter, but price does not always come back to fill it.",
        "The advantage is that many failed zones never produce a turn, so they never produce a trade. The cost is the moves that leave the zone too fast to give one. This path's default for beginners is the conservative entry, because it removes the largest group of losing trades while you are still learning to read zones.",
      ),
      chart(
        "smc-l9-aggressive-conservative",
        "Two panels with the same bullish zone. Left: a limit order sits at the top of the zone; price wicks into it and rallies, and the entry, stop below the zone and target are marked. Right: price enters the zone and falls further inside it, then closes above a lower-timeframe high, the change of character, and the entry is taken after that close with a stop below the reaction low.",
        "Left, the aggressive entry fills at the zone as soon as price arrives. Right, the conservative entry waits for a change of character inside the zone, at a slightly worse price.",
      ),
    ],
  },
  {
    title: "Choosing and combining",
    shortTitle: "Choosing",
    blocks: [
      prose(
        "Choose one approach as your default and keep it for a test sample of trades, so that your results mean something. Switching between them trade by trade usually means taking the aggressive entry when you feel confident and the conservative one after a loss, which mixes two different methods into one unreadable record.",
        "Two combinations are common. One splits the position: half on the lower-timeframe change of character, and half with a limit at the small POI it left. If price never returns, you still have half a position. The other is a same-timeframe confirmation for traders who do not use a lower timeframe: on a thirty-minute to four-hour chart, wait for a candle that breaks out of the zone and engulfs the reaction candles, and enter on its close.",
        "The rest of this level gives four entry models, the places in a range where entries happen, and a lesson on confirmation and filters. Each model can be taken aggressively or conservatively.",
      ),
      {
        type: "example",
        title: "The same zone, two entries",
        children:
          "A bullish order block on EUR/USD one hour sits at 1.0812 to 1.0820; the target is the range high at 1.0880. Aggressive: a buy limit at 1.0820 with a stop at 1.0808 risks 12 pips for 60, a reward of 5 times the risk. Conservative: price trades to 1.0814, and a five-minute candle closes above the inducement at 1.0826, giving an entry there with a stop at 1.0811: 15 pips of risk for 54 pips, 3.6 times. If the zone had failed, the aggressive order would have lost; the conservative trader would never have entered.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Your buy limit is waiting at a zone, but price rallies to the target without reaching it. What do you do with the order?",
        label: "Target reached before the fill",
        answer:
          "Cancel it. The move it was meant to catch has happened, and the zone now belongs to an old range.",
        shows: "Limit orders need managing.",
      },
      {
        prompt:
          "Price taps a zone and rallies hard without any lower-timeframe pattern. Which entry caught it?",
        label: "Fast reaction",
        answer:
          "Only the aggressive entry. The conservative entry had no turn to act on, so it missed the move.",
        shows: "The conservative entry pays with missed trades.",
      },
      {
        prompt:
          "Price breaks straight through a zone with body closes. Which entry lost money?",
        label: "Zone fails",
        answer:
          "The aggressive entry, because the limit order filled. The conservative entry saw no turn and never entered.",
        shows: "The aggressive entry pays with losses at failed zones.",
      },
    ],
    "Pick one entry type as your default and write it down. On twenty past zones from your short lists, record what each entry would have done: filled and won, filled and lost, or missed.",
  ),
  beforeMovingOn(
    [
      "I can describe the aggressive and the conservative entry.",
      "I can name what each one costs.",
      "I can say when to cancel a limit order.",
      "I can describe a split entry and the same-timeframe engulfing entry.",
      "I can explain why to keep one default for a test sample.",
    ],
    "A limit at the zone gets the best price and takes every failed zone; waiting for a lower-timeframe turn avoids many failed zones and misses some fast moves. Choose a default and keep it long enough to judge it.",
    "Next, The inducement sweep entry shows the first place in a range where an entry can happen: the inducement itself.",
  ),
];

const entryTypeMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the aggressive limit entry and the conservative lower-timeframe entry, what each costs, how to manage limit orders, and how to combine them.",
  estimatedMinutes: 16,
  objectives: [
    "Place and manage an aggressive limit entry.",
    "Take a conservative entry after a lower-timeframe turn.",
    "Choose a default entry and keep it for a test sample.",
  ],
  position: 1,
  prerequisites: ["smc-weekly-outlook"],
  relatedLessonIds: ["smc-inducement-sweep-entry", "smc-refining-order-blocks"],
  seoDescription:
    "Aggressive and conservative entries in Smart Money Concepts: limit orders at the zone versus lower-timeframe confirmation.",
  seoTitle: "Aggressive and Conservative Entries",
  slug: "smc-aggressive-and-conservative-entries",
  title: "Aggressive and conservative entries",
};

// ---------- Lesson 2: the inducement sweep entry ----------
const idmSections: LessonSection[] = [
  {
    title: "Break or sweep",
    shortTitle: "Break or sweep",
    blocks: [
      prose(
        "Level 2 set the rule that no trade is taken before the inducement is taken. But price can take it in two ways. It can break it: a body close beyond the inducement level, after which the pullback continues towards the POIs. Or it can sweep it: a wick beyond the level that closes back inside, after which price may turn straight away.",
        "After a break, you map the POIs below and wait for them, as Levels 5 to 7 taught. After a sweep, the sweep itself can be the entry. The stops beyond the inducement have been taken, which is what the pullback needed, and the closing back inside shows that price was refused beyond it.",
        "This is the first entry model, because it is the first place in a range where a trade can happen. While a sweep holds, you do not need the deeper POIs. If it fails, they are still there.",
      ),
      {
        type: "comparisonTable",
        caption: "What happens at the inducement",
        columns: ["Event", "What it looks like", "What to do"],
        rows: [
          [
            "Break",
            "A body close beyond the inducement",
            "Map the POIs beyond it and wait",
          ],
          [
            "Sweep",
            "A wick beyond, a close back inside",
            "Consider the inducement sweep entry",
          ],
          [
            "Not reached",
            "Price stays above a bullish inducement",
            "No trade yet",
          ],
        ],
      },
    ],
  },
  {
    title: "The premium and discount filter",
    shortTitle: "The filter",
    blocks: [
      prose(
        "Take a bullish inducement sweep only if the sweep happens in discount of the dealing range, and a bearish one only in premium. Inducements often sit high in a bullish range, close to the high, because the latest pullback is often shallow. A sweep there is a buy in premium, with little room to the target and a long way to the strong low.",
        "This one filter removes many of the weakest sweep entries. It also explains why the model is less common than it sounds: many inducements sit in premium, and then the sweep is simply the event that unlocks the POIs below.",
      ),
      {
        type: "keyPoint",
        title: "When the sweep is tradeable",
        points: [
          "The range is confirmed and its inducement is marked.",
          "Price wicks beyond the inducement and closes back inside.",
          "For a buy, the sweep is in discount; for a sell, in premium.",
          "The context checklist from Level 8 still passes.",
        ],
      },
    ],
  },
  {
    title: "Confirmation, stop and target",
    shortTitle: "Managing it",
    blocks: [
      prose(
        "After the sweep candle closes back inside, wait for at least one more candle that closes in the trade direction. That candle is the confirmation; enter on its close. More conservative traders wait for two or three, as long as the sweep's extreme holds.",
        "Put the stop a few pips beyond the sweep's wick. The tightest option is exactly at the wick, but a small buffer survives the second touch that often follows. The target is the external liquidity of the range: the range high for a buy.",
        "If price breaks the sweep's extreme with a body close, the model is over. The sweep has become a break, and the inducement has simply been taken. Go back to the POI list and wait for the next model.",
      ),
      chart(
        "smc-l9-idm-sweep",
        "A bullish dealing range with its 50% line. The inducement low sits in the discount half. A candle wicks below the inducement and closes back above it, the next candle closes higher as confirmation, and the entry, the stop below the wick and the target at the range high are marked.",
        "A wick below the inducement that closes back above it, in discount, followed by a confirming candle. The stop goes below the wick and the target is the range high.",
      ),
    ],
  },
  {
    title: "A worked example",
    shortTitle: "Example",
    blocks: [
      prose(
        "Work through every number before you enter. A sweep entry is fast, and a calculation done in a hurry is where most mistakes happen.",
      ),
      {
        type: "example",
        title: "An inducement sweep on GBP/USD",
        children:
          "GBP/USD one hour: a bullish range from 1.2600 to 1.2720, equilibrium 1.2660. The inducement low is at 1.2648, in discount. A candle trades to 1.2641 and closes at 1.2652: a sweep. The next candle closes at 1.2659, the confirmation. Entry 1.2659, stop 1.2636 (a few pips below the wick), target 1.2720. Risk 23 pips, reward 61 pips: about 2.7 times the risk. Had the sweep candle closed at 1.2644, below the inducement, it would have been a break, and the plan would switch to the POIs below.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In a bullish range, a candle wicks below the inducement and closes back above it, but the inducement sits in premium. Do you buy?",
        label: "Sweep in premium",
        answer:
          "No. Take the sweep entry only in discount for buys. Here the sweep just unlocks the POIs below.",
        shows: "The premium and discount filter applies to sweeps.",
      },
      {
        prompt:
          "A candle closes below the bullish inducement with its body. Which model applies?",
        label: "Body close beyond the inducement",
        answer:
          "Not the sweep entry. It is a break: map the POIs below and wait for them.",
        shows: "A break and a sweep lead to different plans.",
      },
      {
        prompt:
          "After a valid sweep and a confirmation candle you are in a buy. A later candle closes below the sweep's low. What has happened?",
        label: "Sweep extreme broken",
        answer:
          "The model has failed and the stop should already be hit. The sweep turned into a break; return to the POI list.",
        shows: "The sweep extreme is the line in the sand.",
      },
    ],
    "On a one-hour chart, find ten inducements that were taken. Label each a break or a sweep, note whether the sweeps were in discount or premium, and record what price did next.",
  ),
  beforeMovingOn(
    [
      "I can tell an inducement break from an inducement sweep.",
      "I can apply the premium and discount filter to a sweep.",
      "I can say where the confirmation, entry, stop and target go.",
      "I can say when the model has failed.",
      "I can work out the reward for risk of a sweep entry.",
    ],
    "A wick beyond the inducement that closes back inside, in discount for buys or premium for sells, can be traded after a confirming candle, with the stop beyond the wick and the target at external liquidity. A body close beyond it is a break: wait for the POIs.",
    "Next, The decisional POI entry covers the second place in the range: the first POI beyond the inducement.",
  ),
];

const idmMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to tell an inducement break from a sweep, filter sweeps by premium and discount, and place the confirmation, stop and target.",
  estimatedMinutes: 15,
  objectives: [
    "Tell an inducement break from a sweep.",
    "Trade a sweep only in the correct half of the range.",
    "Place the confirmation, stop and target.",
  ],
  position: 2,
  prerequisites: ["smc-aggressive-and-conservative-entries"],
  relatedLessonIds: [
    "smc-aggressive-and-conservative-entries",
    "smc-decisional-poi-entry",
  ],
  seoDescription:
    "The inducement sweep entry in Smart Money Concepts: break or sweep, the premium and discount filter, and trade management.",
  seoTitle: "The Inducement Sweep Entry",
  slug: "smc-inducement-sweep-entry",
  title: "The inducement sweep entry",
};

// ---------- Lesson 3: the decisional POI entry ----------
const decisionalSections: LessonSection[] = [
  {
    title: "Setting up the range",
    shortTitle: "Set-up",
    blocks: [
      prose(
        "The decisional POI entry uses everything from Levels 2 to 7 in order. Each step depends on the one before, so do them in sequence and do not skip ahead to the zone.",
        "Level 5 defined the decisional POI as the first valid POI beyond the inducement: the first zone price meets after the inducement is taken. It is where price decides whether to turn from there or continue deeper, towards the extreme POI.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Building the set-up, bullish",
        points: [
          "A body close above the previous high: a valid break of structure.",
          "Mark the new range and its inducement.",
          "Wait for the inducement to be taken; the high is now confirmed.",
          "Draw the dealing range and split it at equilibrium.",
          "Map the POIs below the inducement: order flows first, then order blocks.",
          "Mark the engineered liquidity before the extreme POI.",
        ],
      },
    ],
  },
  {
    title: "Entering at the decisional POI",
    shortTitle: "The entry",
    blocks: [
      prose(
        "Take the decisional POI only if it sits in discount for a buy, or premium for a sell. A decisional zone in premium of a bullish range is skipped, and attention moves to the deeper zones.",
        "For the conservative entry on a single timeframe, wait for a reversal pattern at the zone. A common one is a three-candle turn: a candle in the direction of the pullback, a small candle with little body that shows the selling stalling, and then a strong candle in the trade direction that closes beyond the middle of the first. Enter on the close of the third candle. With a lower timeframe, use its change of character instead.",
        "Place the stop a few pips beyond the pattern's extreme. The target is the external liquidity of the range. Extending the target beyond it for a larger reward is possible, but this path keeps the range high as the default, because that is where the idea is complete.",
      ),
      chart(
        "smc-l9-decisional",
        "A bullish range split at 50%. Below the inducement, in discount, a decisional order block is shaded; deeper down, the engineered liquidity line and the extreme order block are marked. Price falls into the decisional block and forms a three-candle turn: a bearish candle, a small candle and a strong bullish candle. The entry is on the close of the third candle, with the stop below the pattern and the target at the range high.",
        "The first POI beyond the inducement, in discount. A three-candle turn there gives the entry; the deeper extreme POI is the fallback if it fails.",
      ),
    ],
  },
  {
    title: "A zone that often fails",
    shortTitle: "Often fails",
    blocks: [
      prose(
        "The decisional POI is, as its name says, where price decides. Treat it as close to a coin toss: price often turns there, and it often goes straight through to the deeper zones. That is not a flaw in the zone; it is the nature of the first zone in a pullback.",
        "So plan for failure before you enter. Know where the next model is: the engineered-liquidity sweep and the extreme POI below. A stop at the decisional POI is not a reason to doubt the range; it is often the move that takes the engineered liquidity on the way down.",
        "A coin toss can still be worth trading when the reward is several times the risk. With a reward of three times the risk, winning four trades in ten still makes money. But it needs the confirmation pattern, because the zone alone does not tip the odds.",
      ),
      {
        type: "formula",
        expression:
          "Result over ten trades = (wins × reward in R) − (losses × 1R)",
        explanation:
          "With 4 wins at 3R and 6 losses at 1R: 12R − 6R = +6R. With 4 wins at 1R: 4R − 6R = −2R. A low win rate needs a high reward for risk.",
      },
    ],
  },
  {
    title: "A worked example",
    shortTitle: "Example",
    blocks: [
      prose(
        "The example below follows the set-up checklist step by step, then checks the zone's place in the range before entering.",
      ),
      {
        type: "example",
        title: "A decisional POI on USD/JPY",
        children:
          "USD/JPY one hour breaks above 151.40 and runs to 152.20. The inducement at 151.85 is taken, confirming the high; the range runs from 151.00 to 152.20, equilibrium 151.60. The first POI below the inducement is an order block at 151.48 to 151.56, in discount. Price falls into it; a bearish candle, a small doji and a strong bullish candle closing at 151.64 form the turn. Entry 151.64, stop 151.42, target 152.20: 22 pips of risk for 56, about 2.5 times. The extreme order block at 151.05 to 151.15 is the plan if this one fails.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A bullish range's first POI beyond the inducement sits above equilibrium. Do you trade it?",
        label: "Decisional POI in premium",
        answer: "No. Skip it and look to the deeper zones in discount.",
        shows: "The decisional POI must be on the correct side of the range.",
      },
      {
        prompt:
          "What are the three candles of the turn pattern at a bullish zone?",
        label: "Three-candle turn",
        answer:
          "A bearish candle, a small candle showing the selling stalling, and a strong bullish candle closing beyond the middle of the first.",
        shows: "The pattern shows the pullback ending.",
      },
      {
        prompt:
          "Your decisional POI trade is stopped out. What does that say about the range?",
        label: "Stopped at the decisional POI",
        answer:
          "Nothing yet. The decisional POI often fails; the deeper models, the engineered-liquidity sweep and the extreme POI, are next.",
        shows: "Plan the next model before entering this one.",
      },
    ],
    "On past charts, find ten ranges and mark the decisional POI in each. Record whether price turned there or went deeper, and whether a three-candle turn appeared at the zone.",
  ),
  beforeMovingOn(
    [
      "I can build the set-up for the decisional POI in order.",
      "I can apply the discount or premium rule to it.",
      "I can describe the three-candle turn.",
      "I can explain why this zone often fails and what comes next.",
      "I can work out whether a low win rate can still make money.",
    ],
    "The decisional POI is the first valid zone beyond the inducement. Trade it only on the correct side of the range, with a confirmation, and with the deeper zones planned in case it fails.",
    "Next, Liquidity sweep entries covers the engineered-liquidity sweep and sweep reversals at key levels.",
  ),
];

const decisionalMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to build the set-up for the decisional POI entry, confirm it with a reversal pattern, and plan for the times it fails.",
  estimatedMinutes: 15,
  objectives: [
    "Build the decisional POI set-up step by step.",
    "Enter on a confirmation pattern in the correct half of the range.",
    "Plan the next model before entering.",
  ],
  position: 3,
  prerequisites: ["smc-inducement-sweep-entry"],
  relatedLessonIds: [
    "smc-inducement-sweep-entry",
    "smc-extreme-and-decisional-pois",
  ],
  seoDescription:
    "The decisional POI entry in Smart Money Concepts: the set-up, the confirmation pattern, and planning for failure.",
  seoTitle: "The Decisional POI Entry",
  slug: "smc-decisional-poi-entry",
  title: "The decisional POI entry",
};

// ---------- Lesson 4: liquidity sweep entries ----------
const sweepSections: LessonSection[] = [
  {
    title: "Engineered liquidity, placed correctly",
    shortTitle: "Placing it",
    blocks: [
      prose(
        "Level 3 introduced engineered liquidity: the last small valid pullback price makes on its way into the extreme zone, with stops resting beyond it. Its sweep is the third entry model, and it depends on marking it in the right place.",
        "Mark it from the extreme POI you actually plan to use. Level 5 ranked an unmitigated order flow above the order blocks inside it, so if the extreme POI is an order flow, the engineered liquidity is the pullback just before that order flow, not the one before an order block inside it. Marking it off the wrong zone puts the line too deep, and the real sweep is missed.",
      ),
      {
        type: "definition",
        term: "Engineered-liquidity sweep",
        children:
          "A wick beyond the last valid pullback before the extreme POI that closes back inside: the stops there are taken right before price reaches the deepest zone.",
      },
    ],
  },
  {
    title: "The engineered-liquidity sweep entry",
    shortTitle: "The entry",
    blocks: [
      prose(
        "In a bullish range, wait for a candle to wick below the engineered liquidity and close back above it, in discount. Then wait for a later candle to trade above the high of that sweep candle. That break of the sweep candle's high is the confirmation: enter on it.",
        "Put the stop a few pips below the range's strong low rather than just below the sweep. Price often sweeps a second time, a little deeper, before it turns, and a tight stop under the first sweep is exactly the liquidity that second move takes. The wider stop lowers the reward for risk, but it keeps you in the trades that work. The target is the range high.",
        "If the sweep candle closes weakly, or price breaks its low before any candle breaks its high, there is no entry. The extreme POI is next.",
      ),
      chart(
        "smc-l9-eng-sweep",
        "A bullish range with an extreme order flow at its base. The engineered-liquidity line sits below the last small pullback just above the order flow; a second, greyed line below a pullback further down is labelled as the wrong placement. Price wicks below the engineered-liquidity line and closes back above it; a later candle breaks the sweep candle's high, which is the entry. The stop is below the range low and the target at the range high.",
        "Mark engineered liquidity from the extreme POI you will use. Enter when a candle breaks the high of the sweep candle, with the stop below the range low.",
      ),
    ],
  },
  {
    title: "Sweep reversals at key levels",
    shortTitle: "Sweep reversals",
    blocks: [
      prose(
        "The same idea works beyond the range's own liquidity. A sweep of a key level, such as the previous day's low, the Asia low or a set of equal lows, into a higher-timeframe POI is one of the most common reversal set-ups. There are two ways to take it.",
        "Without a change of character: a strong rejection candle at the sweep, then a break of the sweep candle's high, as above. It is fast and gets a good price, but it acts before structure has turned. With a change of character: wait for a lower-timeframe body close beyond the inducement, as Level 8 described. It is slower and the price is worse, but structure now agrees with the trade.",
        "Use the faster version only where the context is strongest: in line with the higher-timeframe trend and inside a session window. Otherwise wait for the change of character.",
      ),
      {
        type: "comparisonTable",
        caption: "Two ways to take a sweep reversal",
        columns: ["Aspect", "Without a CHoCH", "With a CHoCH"],
        rows: [
          [
            "Trigger",
            "Break of the sweep candle's high",
            "Lower-timeframe close beyond the inducement",
          ],
          ["Speed", "Fast", "Slower"],
          ["Price", "Better", "Worse"],
          ["Structure", "Not yet turned", "Turned"],
          ["Best used", "Strongest context only", "As the default"],
        ],
      },
    ],
  },
  {
    title: "Sweep or run",
    shortTitle: "Sweep or run",
    blocks: [
      prose(
        "Level 3 separated a sweep from a run. In a sweep, price takes the liquidity and closes back inside: the orders were used to fill positions in the other direction. In a run, price takes the liquidity and keeps going with body closes: the orders were fuel for continuation.",
        "Every sweep entry in this lesson depends on that close back inside. A wick that is still forming is not a sweep. Wait for the candle to close, on the timeframe you are using, before calling it one. If it closes beyond the level, it is a run, and buying it is buying into a falling market.",
      ),
      {
        type: "example",
        title: "An engineered-liquidity sweep on EUR/USD",
        children:
          "EUR/USD one hour: a bullish range from 1.0750 to 1.0890, equilibrium 1.0820. The extreme order flow is at 1.0752 to 1.0770, and the last pullback before it made a low at 1.0778: the engineered liquidity. A candle trades to 1.0772 and closes at 1.0783, a sweep. Two candles later, price trades above the sweep candle's high at 1.0788: entry 1.0789. The stop at 1.0745, below the range low, risks 44 pips for 101 to the 1.0890 target, about 2.3 times. The wide stop costs reward, so check the minimum in lesson 6 before entering. Had the sweep candle closed at 1.0774, it would have been a run.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "The extreme POI is an unmitigated order flow with two order blocks inside it. From which zone do you mark the engineered liquidity?",
        label: "Order flow with order blocks inside",
        answer: "From the order flow: the last valid pullback just before it.",
        shows: "Engineered liquidity follows the POI you will use.",
      },
      {
        prompt:
          "After an engineered-liquidity sweep, what is the trigger for the entry?",
        label: "Trigger",
        answer: "A later candle trading above the sweep candle's high.",
        shows: "Breaking the sweep candle's high confirms the rejection.",
      },
      {
        prompt:
          "Why place the stop below the range low rather than just below the sweep?",
        label: "Wide stop",
        answer:
          "Price often sweeps again a little deeper before turning; a tight stop is the liquidity that second move takes.",
        shows: "A wider stop trades reward for survival.",
      },
    ],
    "On past charts, mark the engineered liquidity in ten ranges from the extreme POI. Record whether it was swept, whether the sweep candle's high was broken, and how deep any second sweep went.",
  ),
  beforeMovingOn(
    [
      "I can mark engineered liquidity from the correct POI.",
      "I can describe the engineered-liquidity sweep entry.",
      "I can explain why the stop goes below the range low.",
      "I can take a sweep reversal with or without a change of character.",
      "I can tell a sweep from a run on a closed candle.",
    ],
    "Mark engineered liquidity from the extreme POI you will use. A close back inside after the sweep, then a break of the sweep candle's high, gives the entry; a close beyond the level is a run, not a sweep.",
    "Next, The extreme POI with confirmation covers the last and strongest model in the range.",
  ),
];

const sweepMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to place engineered liquidity correctly, trade its sweep, take sweep reversals at key levels with or without a change of character, and tell a sweep from a run.",
  estimatedMinutes: 16,
  objectives: [
    "Trade the engineered-liquidity sweep.",
    "Take sweep reversals at key levels.",
    "Tell a sweep from a run.",
  ],
  position: 4,
  prerequisites: ["smc-decisional-poi-entry"],
  relatedLessonIds: ["smc-decisional-poi-entry", "smc-engineered-liquidity"],
  seoDescription:
    "Liquidity sweep entries in Smart Money Concepts: the engineered-liquidity sweep, sweep reversals and sweep versus run.",
  seoTitle: "Liquidity Sweep Entries",
  slug: "smc-liquidity-sweep-entries",
  title: "Liquidity sweep entries",
};

// ---------- Lesson 5: the extreme POI with confirmation ----------
const extremeSections: LessonSection[] = [
  {
    title: "The last line in the range",
    shortTitle: "Last line",
    blocks: [
      prose(
        "The extreme POI is the deepest valid zone in the range, at the origin of the impulse. It is the fourth model and the last chance in the range: if it fails with a body close beyond it, the strong low is usually next, and with it the bias.",
        "Because it is the last line, it is also where the reward for risk is best and where many traders consider the odds strongest. The engineered liquidity above it has usually been taken by the time price arrives, which is the sequence the earlier lessons described.",
        "Four models now sit in one range, from the shallowest to the deepest. Price may give an entry at any of them, or at none. Taking them in order, and accepting the losses along the way, is how the method is meant to work.",
      ),
      chart(
        "smc-l9-four-models",
        "One bullish range with the four entry models marked in order from top to bottom: the inducement sweep, the decisional POI, the engineered-liquidity sweep and the extreme POI. Price falls through the first three, marked as no trade, stopped out and no confirmation, and then turns at the extreme POI, marked as the winning entry, and rallies to the range high.",
        "Four chances in one range: the inducement sweep, the decisional POI, the engineered-liquidity sweep and the extreme POI. Here the first three fail and the last one works.",
      ),
    ],
  },
  {
    title: "Confirmation at the extreme",
    shortTitle: "Confirmation",
    blocks: [
      prose(
        "The extreme POI suits both entries. Aggressive traders place a limit order there. Conservative traders drop to the lower timeframe and wait for its change of character, as Level 8 described: a body close beyond the inducement of the falling leg.",
        "A second confirmation some traders read is absorption. As price falls into the zone, selling keeps coming but stops making progress: several bearish candles with small bodies and long lower wicks, each failing to go much lower. Buyers are taking everything sellers offer. When the last small high of that stalling area breaks, the sellers have run out. Enter on that break, or at the small zone it leaves.",
        "Whatever confirmation you use, the rule is the same: the zone tells you where to look, and the confirmation tells you when.",
      ),
      {
        type: "keyPoint",
        title: "Signs of absorption at a bullish zone",
        points: [
          "Bearish candles keep printing but make little new ground.",
          "Lower wicks grow as buyers push back.",
          "Bodies shrink.",
          "A break of the last small high ends it.",
        ],
      },
    ],
  },
  {
    title: "Two high-quality order blocks",
    shortTitle: "Quality blocks",
    blocks: [
      prose(
        "Two lower-timeframe order blocks are worth recognising at the extreme. The first forms at a turn. In a bearish example, price sweeps a high, such as the Asia high, and then falls hard enough to close below the swing low that started the last push up, a change of character. The last up candle that made the sweep is a high-quality bearish order block: it took liquidity, it led to a change of character, and it is the origin of the new move.",
        "The second forms in a continuation. After a bullish change of character, the pullback looks bearish on the lower timeframe: lower highs and lower lows that trap sellers. Wait for that pullback to turn with its own internal change of character back up. The order block that caused it, especially if it sits below a liquidity level such as the Asia low, is a high-quality bullish zone.",
        "Both apply the house rule from Level 5: liquidity taken first, a break of structure, a gap and an unmitigated zone. They are simply the order blocks where all of those are clearest.",
      ),
      {
        type: "comparisonTable",
        caption: "Two high-quality order blocks",
        columns: ["Name", "Where it forms", "What makes it strong"],
        rows: [
          [
            "Sweep and shift",
            "At a turn: a sweep, then a change of character",
            "Took liquidity and turned structure in one move",
          ],
          [
            "Continuation trap",
            "In the pullback after a change of character",
            "Traps sellers, then turns back in the new direction",
          ],
        ],
      },
    ],
  },
  {
    title: "One range, four chances",
    shortTitle: "Example",
    blocks: [
      prose(
        "The example follows one range through all four models. Notice how many of them did not produce a winning trade, and that the result was still positive.",
      ),
      {
        type: "example",
        title: "All four models in one range",
        children:
          "AUD/USD one hour, bullish range 0.6500 to 0.6620, equilibrium 0.6560. First, price sweeps the inducement at 0.6572, but in premium, so no trade; then it breaks the sweep's low. Second, the decisional order block at 0.6548 to 0.6555 gives a three-candle turn; the buy is stopped out, a loss of 1R. Third, price sweeps the engineered liquidity at 0.6522, but the sweep candle closes weakly and its low breaks: no entry. Fourth, the extreme order block at 0.6503 to 0.6512 gives a fifteen-minute change of character; entry 0.6518, stop 0.6497, target 0.6620, a gain of about 4.9R. Net result for the range: about +3.9R.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price closes below the extreme POI of a bullish range with its body. What does that suggest?",
        label: "Extreme POI fails",
        answer:
          "The range is failing. The strong low is usually next, and with it a possible change of bias.",
        shows: "The extreme POI is the last line in the range.",
      },
      {
        prompt:
          "At a bullish zone, several bearish candles in a row have small bodies, long lower wicks and make little new ground. What might that be?",
        label: "Stalling candles",
        answer:
          "Absorption: buyers taking everything sellers offer. A break of the last small high would confirm it.",
        shows: "Absorption is a confirmation at the extreme.",
      },
      {
        prompt:
          "In a range, the decisional POI trade lost 1R and the extreme POI trade made 4R. What was the net result?",
        label: "Net result",
        answer: "+3R. One loss and one larger win.",
        shows: "Losses along the way are part of the method.",
      },
    ],
    "Take ten past ranges and mark all four models in each. Record which of them gave an entry, which entries won and lost, and the net result for each range.",
  ),
  beforeMovingOn(
    [
      "I can explain why the extreme POI is the last line in the range.",
      "I can list the four models in order.",
      "I can confirm an extreme POI entry with a change of character or absorption.",
      "I can describe the sweep-and-shift and continuation-trap order blocks.",
      "I can add up the result of several models in one range.",
    ],
    "The extreme POI is the deepest and last model in the range. Confirm it with a lower-timeframe change of character or absorption, and judge the four models together, not one trade at a time.",
    "Next, Confirmation and filters gathers the confirmation candles used in this level and adds the checks that decide whether a set-up is worth taking at all.",
  ),
];

const extremeMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to trade the extreme POI with lower-timeframe confirmation or absorption, recognise two high-quality order blocks, and follow all four models through one range.",
  estimatedMinutes: 17,
  objectives: [
    "Confirm an entry at the extreme POI.",
    "Recognise the sweep-and-shift and continuation-trap order blocks.",
    "Judge the four models together across a range.",
  ],
  position: 5,
  prerequisites: ["smc-liquidity-sweep-entries"],
  relatedLessonIds: [
    "smc-liquidity-sweep-entries",
    "smc-confirmation-and-filters",
  ],
  seoDescription:
    "The extreme POI entry in Smart Money Concepts: confirmation, absorption, high-quality order blocks and four models in one range.",
  seoTitle: "The Extreme POI with Confirmation",
  slug: "smc-extreme-poi-entry",
  title: "The extreme POI with confirmation",
};

// ---------- Lesson 6: confirmation and filters ----------
const filterSections: LessonSection[] = [
  {
    title: "Confirmation candles",
    shortTitle: "Confirmation",
    blocks: [
      prose(
        "The entry models in this level used a handful of confirmations on the trading timeframe. They all show the same thing: the pullback has stopped, and price is moving in the trade direction again. Learn a small set and use them consistently.",
        "A strong candle in the trade direction, with a large body and small wicks, closing beyond the previous candle. An indecision candle, such as a doji or an inside candle, followed by a strong candle in the trade direction. The three-candle turn from lesson 3. A break of the sweep candle's extreme, from lesson 4. And, on the thirty-minute to four-hour charts, an engulfing candle that breaks out of the zone and covers the reaction candles before it.",
        "A confirmation counts only at a zone that already passed the context checks. The same candle in the middle of a range means nothing.",
      ),
      chart(
        "smc-l9-confirmation",
        "Four small panels of bullish confirmation patterns at a shaded zone. First: a strong bullish candle closing above the previous candle. Second: a doji followed by a strong bullish candle. Third: a three-candle turn of a bearish candle, a small candle and a strong bullish candle. Fourth: a sweep candle with a long lower wick, then a candle breaking above its high.",
        "Four common confirmations at a bullish zone: a strong candle, indecision then momentum, a three-candle turn, and a break of the sweep candle's high.",
      ),
    ],
  },
  {
    title: "Filters before the trade",
    shortTitle: "Filters",
    blocks: [
      prose(
        "A confirmed set-up still has to pass a few checks before it becomes a trade. Reward for risk: this path's minimum is two units of reward for one of risk, to the first logical target. Many traders use three. Do not push the target further away just to reach the minimum; if the logical target does not give enough, the trade does not either.",
        "Path to target: the route to the target should be clear of strong opposing zones. News: no new trade in the hours before a high-impact release. Time in trade: look at how long similar moves took recently, so that you do not close a trade early simply because it is slow.",
        "And your own state. If you are tired, ill, angry, or trying to win back a loss, do not trade that day. That filter has nothing to do with the chart and matters as much as any that do.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Pre-trade filters",
        points: [
          "At least 2R to the first logical target, without stretching it.",
          "A clear path to the target.",
          "No high-impact release due within a few hours.",
          "A realistic idea of how long the trade may take.",
          "Rested, calm and not chasing a loss.",
        ],
      },
    ],
  },
  {
    title: "The one-sentence check",
    shortTitle: "One sentence",
    blocks: [
      prose(
        "Before entering, describe the trade in one sentence that names the context, the zone, the confirmation and the reward. For example: four-hour bullish, price swept the Asia low into the extreme order block in discount, fifteen-minute change of character, 3R to the range high.",
        "If the sentence comes easily, the trade is probably clear. If you need a paragraph, with exceptions and maybes, the set-up is probably not clean enough. The check also catches missing pieces: if you cannot name the confirmation, there is not one yet.",
        "Write the sentence in your journal with the trade. Level 10 uses it to review trades later.",
      ),
      {
        type: "example",
        title: "Two sentences",
        children:
          'Clear: "One-hour bearish, inducement swept in premium, confirmation candle closed, 2.8R to the range low." Unclear: "Daily is maybe turning, the four-hour could be a pullback, there is an order block that is sort of in discount, and if London pushes it might work out." The second describes a hope, not a trade.',
      },
    ],
  },
  {
    title: "Skipping weak set-ups",
    shortTitle: "Skipping",
    blocks: [
      prose(
        "Most of the work in this method is saying no. A set-up that fails one check is not a smaller trade; it is no trade. Skipping is a decision, and it is often the best one available.",
        "Keep a short list of red flags and check it before every entry: a zone in the wrong half of the range, the inducement not taken, no confirmation, less than 2R, an obstructed path, a release due, outside the time windows, or a sentence that will not come.",
        "Record the set-ups you skip as well as the ones you take. Over a few months, that record shows whether your filters are protecting you or costing you, which is the evidence you need to change them.",
      ),
      {
        type: "comparisonTable",
        caption: "Red flags before an entry",
        columns: ["Red flag", "Why it matters", "What to do"],
        rows: [
          [
            "Zone in the wrong half of the range",
            "Poor reward and far from invalidation",
            "Skip",
          ],
          [
            "Inducement not taken",
            "Price may still be collecting liquidity",
            "Wait",
          ],
          ["No confirmation", "Nothing shows the turn yet", "Wait or skip"],
          ["Less than 2R", "Losses outweigh wins too easily", "Skip"],
          ["Release due soon", "Price may move erratically", "Skip"],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A set-up gives 1.6R to the range high. A swing high further away would give 2.4R. What do you do?",
        label: "1.6R to the logical target",
        answer:
          "Skip it. The logical target is the range high, and stretching the target to reach the minimum defeats the filter.",
        shows: "The target comes from the chart, not from the minimum.",
      },
      {
        prompt:
          "A strong bullish candle closes above the previous candle, in the middle of a range, away from any zone. Is it a confirmation?",
        label: "Strong candle, no zone",
        answer:
          "No. A confirmation only counts at a zone that passed the context checks.",
        shows: "Confirmation tells you when, not where.",
      },
      {
        prompt:
          "You lost two trades this morning and feel you need to win it back. A set-up appears. What do you do?",
        label: "Chasing losses",
        answer:
          "Do not trade it. Trying to win back a loss fails the personal-state filter.",
        shows: "Your state is a filter too.",
      },
    ],
    "For your next twenty set-ups, real or on a demo account, write the one-sentence check and run the red-flag list before each one. Record which you took, which you skipped and why.",
  ),
  beforeMovingOn(
    [
      "I can name the confirmation candles used in this level.",
      "I can apply the pre-trade filters, including my own state.",
      "I can write a one-sentence check for a trade.",
      "I can list the red flags that mean no trade.",
      "I can explain why skipped set-ups should be recorded too.",
    ],
    "A confirmation at a qualified zone says when to enter; the filters say whether to enter at all. If the trade does not fit in one clear sentence and pass the red-flag list, skip it.",
    "Level 10 covers risk, trade management, the trading plan and testing: where stops and targets go, how to build a written plan, and how to test it without fooling yourself. The Level 9 quiz checks this level first.",
  ),
];

const filterMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the confirmation candles used across the entry models, the filters a set-up must pass, a one-sentence trade check, and the red flags that mean no trade.",
  estimatedMinutes: 16,
  objectives: [
    "Use a small, consistent set of confirmation candles.",
    "Apply pre-trade filters and the one-sentence check.",
    "Skip weak set-ups and record them.",
  ],
  position: 6,
  prerequisites: ["smc-extreme-poi-entry"],
  relatedLessonIds: [
    "smc-extreme-poi-entry",
    "smc-aggressive-and-conservative-entries",
  ],
  seoDescription:
    "Confirmation and filters in Smart Money Concepts: confirmation candles, pre-trade filters and the one-sentence trade check.",
  seoTitle: "Confirmation and Filters",
  slug: "smc-confirmation-and-filters",
  title: "Confirmation and filters",
};

export const smcLevel9Lessons = [
  smcLesson(entryTypeMetadata, entryTypeSections),
  smcLesson(idmMetadata, idmSections),
  smcLesson(decisionalMetadata, decisionalSections),
  smcLesson(sweepMetadata, sweepSections),
  smcLesson(extremeMetadata, extremeSections),
  smcLesson(filterMetadata, filterSections),
];
