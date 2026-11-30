// SMC-c: Smart Money Concepts Level 3 (Liquidity). Original PipStart text compiled from the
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

const common = smcCommon("level-3", "smc-liquidity", "smc-where-orders-rest");

// ---------- Lesson 1: what liquidity is ----------
const whatSections: LessonSection[] = [
  {
    title: "Liquidity means orders",
    shortTitle: "Liquidity is orders",
    blocks: [
      prose(
        "In everyday trading language, a liquid market is one where you can buy or sell quickly without moving the price much. Smart Money Concepts use the word more narrowly: liquidity is the resting orders at particular prices, the orders that a large trade could fill against if price reached them.",
        "Those orders come from three places. Traders waiting to enter leave pending orders. Traders already in positions leave stop losses, which become market orders when touched. And the same traders leave take-profit orders. Every one of them is an order that someone else's trade can be matched with.",
        "Level 0 showed why this matters. A participant who needs to buy or sell a very large amount cannot do it at one price without a large number of orders on the other side. Places where many orders rest are therefore places where large trades can be filled. In this view, a trader's stop is not hunted because the trader is wrong; it is used because it is needed.",
      ),
      {
        type: "definition",
        term: "Liquidity (in SMC)",
        children:
          "The resting orders at a price: pending entries, stop losses and take-profit orders. Places where many of them gather are called liquidity pools.",
      },
      {
        type: "keyPoint",
        title: "Where the orders come from",
        points: [
          "Entries: pending orders of traders waiting to buy or sell.",
          "Stop losses: orders that close losing positions when price reaches them.",
          "Take-profits: orders that close winning positions at a target.",
        ],
      },
    ],
  },
  {
    title: "Buy-side and sell-side liquidity",
    shortTitle: "Buy-side and sell-side",
    blocks: [
      prose(
        "Above an obvious high, two groups of buy orders tend to gather. Traders who sold below the high place their stop losses above it, and a stop on a short position is a buy order. Breakout traders place buy-stop orders above it to join a move higher. Together these are called buy-side liquidity.",
        "Below an obvious low the picture is mirrored. Buyers' stop losses are sell orders, and breakdown traders place sell-stop orders to join a move lower. Together these are sell-side liquidity.",
        "The names describe the orders, not the direction price will go. Buy-side liquidity is a pool of buy orders above a high. A large seller can fill against it, which is why a move into buy-side liquidity is sometimes followed by a fall.",
      ),
      chart(
        "smc-l3-bsl-ssl",
        "Buy-side liquidity rests above a swing high and sell-side liquidity rests below a swing low.",
        "Buy orders gather above the swing high and sell orders gather below the swing low. Each pool is made of stop losses and breakout orders.",
      ),
      {
        type: "comparisonTable",
        caption: "The two kinds of liquidity",
        columns: ["Aspect", "Buy-side liquidity", "Sell-side liquidity"],
        rows: [
          ["Where", "Above highs", "Below lows"],
          [
            "Orders resting there",
            "Stops of sellers, breakout buy orders",
            "Stops of buyers, breakdown sell orders",
          ],
          ["Who can fill against it", "Large sellers", "Large buyers"],
        ],
      },
    ],
  },
  {
    title: "Why price is drawn to liquidity",
    shortTitle: "Why price goes there",
    blocks: [
      prose(
        "Many SMC teachers say price moves for two reasons: to reach liquidity, or to rebalance an imbalance left by a fast move. Level 4 covers imbalance. This level covers the first reason.",
        "A large seller who sells into a market with few buyers pushes price down and gets a poor average price. If price first rises into a pool of buy orders above a high, the seller can fill against those orders at good prices. The same logic works in reverse for a large buyer and the sell orders below a low.",
        "Two habits follow. Price tends to move away from liquidity it has just taken, because those orders are used up. And it tends to move towards liquidity that has not been touched yet. Neither is a law, but together they explain why SMC traders mark liquidity before they mark anything else.",
      ),
      {
        type: "example",
        title: "Why a large seller waits",
        children: [
          "A participant wants to sell 2,000 lots of EUR/USD near 1.0900. Only a few hundred lots are bid at each price below, so selling at once would push price down many pips and worsen the average fill.",
          "Above a clear high at 1.0920, stop losses of earlier sellers and breakout buy orders add up to a large pool of buying. If price trades into that pool, the participant can sell much of the position against it near 1.0920 to 1.0925, with far less slippage.",
        ],
      },
    ],
  },
  {
    title: "What liquidity is not",
    shortTitle: "Limits",
    blocks: [
      prose(
        "Liquidity on a retail chart is an estimate. You cannot see the orders resting above a high; you infer that they are likely to be there because of how traders commonly behave. Some pools are larger than others, some are taken and some are never reached.",
        "Liquidity also does not give direction on its own. A pool above a high and a pool below a low are both on the chart; which one price reaches first is a question for structure. That is why this path teaches structure first: structure tells you which way the trend points, and liquidity tells you where price may travel inside it.",
      ),
      {
        type: "warning",
        title: "An estimate, not a map of real orders",
        children:
          "No retail chart shows where the stop losses actually are. Treat every liquidity level as a likely cluster of orders, test your reading on past charts, and never treat a level as certain to be reached.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Name the three kinds of orders that make up liquidity, and say which kind a trader's stop loss on a short position is.",
        label: "Three kinds of orders",
        answer:
          "Entries, stop losses and take-profits. A stop loss on a short position is a buy order.",
        shows: "Every resting order is potential liquidity.",
      },
      {
        prompt:
          "Where does sell-side liquidity rest, and which large participant could fill against it?",
        label: "Sell-side liquidity",
        answer:
          "Below obvious lows. A large buyer could fill against the sell orders resting there.",
        shows: "The name describes the orders, not the next move.",
      },
      {
        prompt:
          "Price has just traded through a pool of buy-side liquidity above a high. Where does SMC suggest it is more likely to head next: back to that pool or to untouched liquidity?",
        label: "After a pool is taken",
        answer:
          "Towards untouched liquidity. The orders in the pool it just took are used up.",
        shows:
          "Price moves away from taken liquidity and towards untouched liquidity.",
      },
    ],
    "If you described buy-side liquidity as a signal to buy, re-read section 2: it is a pool of buy orders, and large sellers fill against it.",
  ),
  beforeMovingOn(
    [
      "I can define liquidity as resting orders and name the three kinds.",
      "I can explain buy-side and sell-side liquidity and where each rests.",
      "I can explain why a large participant needs liquidity to fill an order.",
      "I can explain why price tends to move away from taken liquidity.",
      "I can explain why liquidity is an estimate and needs structure for direction.",
    ],
    "Liquidity is resting orders: buy-side above highs and sell-side below lows. Structure gives direction; liquidity shows where price may travel.",
    "Next, Where liquidity rests lists the places on a chart where the largest pools tend to gather, including session highs and lows.",
  ),
];

const whatMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what Smart Money Concepts mean by liquidity, the difference between buy-side and sell-side liquidity, and why price is drawn to it.",
  estimatedMinutes: 15,
  objectives: [
    "Define liquidity as resting entries, stop losses and take-profits.",
    "Explain buy-side and sell-side liquidity.",
    "Explain why large orders need liquidity and why it is only an estimate.",
  ],
  position: 1,
  prerequisites: ["smc-choppy-markets-and-trendlines"],
  relatedLessonIds: ["smc-where-liquidity-rests"],
  seoDescription:
    "What liquidity means in Smart Money Concepts: resting orders, buy-side and sell-side liquidity, and why price is drawn to it.",
  seoTitle: "What Liquidity Is: Buy-side and Sell-side",
  slug: "smc-what-liquidity-is",
  title: "What liquidity is: buy-side and sell-side",
};

// ---------- Lesson 2: where liquidity rests ----------
const whereSections: LessonSection[] = [
  {
    title: "Highs, lows and equal levels",
    shortTitle: "Equal levels",
    blocks: [
      prose(
        "The most common place for liquidity is the simplest: beyond obvious swing highs and lows. Every trader can see them, so stop losses and breakout orders gather there.",
        "Equal highs and equal lows attract even more. When price turns at the same level twice or three times, traders treat it as strong resistance or support. Sellers at the level put their stops just above it, and breakout traders wait just above it too. Each touch adds orders. The cleaner the level looks, the larger the pool beyond it is likely to be.",
        "Levels do not need to be exactly equal. Highs within a few pips of each other on a one-hour chart look equal to most traders, and the orders above them gather in the same place. Double tops and double bottoms are the same idea under another name.",
      ),
      chart(
        "smc-l3-equal-highs",
        "Three highs at almost the same price. Each touch adds sellers whose stops rest just above, building a pool of buy-side liquidity.",
        "Each touch of the same high adds traders who sell the level and place stops just above it, so the pool of buy-side liquidity grows.",
      ),
      {
        type: "definition",
        term: "Equal highs and equal lows",
        children:
          "Two or more highs (or lows) at almost the same price. They are treated as a liquidity pool because many traders place stops and breakout orders just beyond them.",
      },
    ],
  },
  {
    title: "Trendlines, support and resistance",
    shortTitle: "Lines and levels",
    blocks: [
      prose(
        "Level 2 showed that a clean trendline collects orders just beyond it: stops of traders who bought each touch, and orders of traders waiting to sell a break. The same is true of horizontal support and resistance, and of the edges of channels and ranges.",
        "What these places share is visibility. Liquidity gathers where many traders make the same decision for the same reason. When you look at a chart, ask where an ordinary trader would place a stop, and that is where to look for a pool.",
      ),
      {
        type: "keyPoint",
        title: "Common places for liquidity",
        points: [
          "Beyond swing highs and lows.",
          "Beyond equal highs and equal lows, and double tops and bottoms.",
          "Just beyond clean trendlines and channel edges.",
          "Beyond support and resistance levels with several touches.",
          "Beyond the edges of a range.",
          "Beyond session highs and lows, and previous day, week and month highs and lows.",
        ],
      },
    ],
  },
  {
    title: "Session and time-based highs and lows",
    shortTitle: "Sessions",
    blocks: [
      prose(
        "Forex trades around the clock, but activity comes in waves as financial centres open. Many traders mark the high and low of each session (Asia, London and New York) and the previous day's, week's and month's highs and lows. Stops and breakout orders gather beyond them like any other high or low.",
        "One pattern appears often in the sources this path draws on. Price moves in a narrow range during the Asian session. When London opens and activity rises, price frequently trades beyond one side of the Asian range, taking the orders there, before the main move of the day. Some teachers treat a sweep of the Asian high or low as a required step before they consider a trade.",
        "Session times are given here as a guide. Many traders watch London from roughly 02:00 to 05:00 New York time and New York from roughly 07:00 to 10:00 New York time. Check how your platform labels sessions, and remember that summer time changes shift them.",
      ),
      chart(
        "smc-l3-sessions",
        "Price ranges during the Asian session. At the London open it trades below the Asian low and closes back inside, then rallies through the Asian high towards the previous day's high.",
        "The Asian session builds a range. London trades below the Asian low and closes back inside, then rallies through the Asian high towards the previous day's high.",
      ),
      {
        type: "comparisonTable",
        caption: "Time-based levels many traders mark",
        columns: ["Level", "Why orders gather there"],
        rows: [
          [
            "Asian session high and low",
            "A quiet range that breakout traders watch at the London open",
          ],
          [
            "London and New York session highs and lows",
            "The extremes of the busiest hours of the day",
          ],
          [
            "Previous day's high and low",
            "Watched by day traders and many automated systems",
          ],
          [
            "Previous week's and month's highs and lows",
            "Larger, slower pools that matter on higher timeframes",
          ],
        ],
      },
    ],
  },
  {
    title: "Ranking liquidity",
    shortTitle: "Ranking",
    blocks: [
      prose(
        "Not every pool is equal. Liquidity beyond a weekly high is watched by more traders and holds more orders than liquidity beyond a five-minute high. Liquidity beyond a level touched three times is more obvious than beyond a level touched once. And liquidity that has already been taken is spent: those orders have been filled.",
        "A simple ranking helps when a chart has many levels. Prefer higher-timeframe levels to lower ones, obvious levels to subtle ones, and untouched levels to taken ones. When two pools sit on opposite sides of price, structure decides which is the more likely next target, which is the subject of lesson 4.",
      ),
      {
        type: "example",
        title: "Choosing between pools",
        children:
          "On the one-hour chart, EUR/USD sits at 1.0880. Above it are the Asian high at 1.0892 and equal highs at 1.0910 that are also the previous day's high. Below it is a single minor low at 1.0868 that was already swept earlier today. The equal highs are the strongest untouched pool, and the swept low below is spent.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A one-hour chart has highs at 1.2655, 1.2657 and 1.2654. How do most traders see this, and where does liquidity gather?",
        label: "Three nearby highs",
        answer:
          "As equal highs, a resistance level. Buy-side liquidity gathers just above about 1.2657.",
        shows: "Levels within a few pips act as equal.",
      },
      {
        prompt:
          "During the Asian session price moves between 1.0850 and 1.0872. Which levels would many traders watch at the London open?",
        label: "An Asian range",
        answer:
          "The Asian high at 1.0872 and low at 1.0850, where stops and breakout orders gather.",
        shows: "Session extremes are liquidity.",
      },
      {
        prompt:
          "You see a weekly high and a five-minute high near the current price. Which is likely to hold more liquidity, and why?",
        label: "Weekly or five-minute",
        answer:
          "The weekly high: more traders watch it, so more orders gather beyond it.",
        shows: "Higher-timeframe levels hold larger pools.",
      },
    ],
    "Open a past chart and mark every level from the list in section 2. Then rank them with the rules in section 4 and keep only the strongest three on each side.",
  ),
  beforeMovingOn(
    [
      "I can explain why equal highs and lows build larger pools.",
      "I can list the common places where liquidity rests.",
      "I can name the session and time-based levels many traders mark.",
      "I can describe the Asian range and London sweep pattern.",
      "I can rank liquidity by timeframe, obviousness and whether it has been taken.",
    ],
    "Liquidity gathers where many traders make the same decision: beyond obvious highs and lows, equal levels, lines and session extremes. Higher-timeframe, obvious, untouched pools matter most.",
    "Next, Engineered liquidity looks at liquidity that is built on purpose, and at the last pool taken on the way into a zone.",
  ),
];

const whereMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn where liquidity gathers on a chart: equal highs and lows, trendlines, support and resistance, sessions and previous-day levels, and how to rank them.",
  estimatedMinutes: 17,
  objectives: [
    "Identify equal highs and lows and other common liquidity locations.",
    "Mark session and time-based highs and lows.",
    "Rank liquidity pools by timeframe, visibility and whether they are spent.",
  ],
  position: 2,
  prerequisites: ["smc-what-liquidity-is"],
  relatedLessonIds: ["smc-what-liquidity-is", "smc-engineered-liquidity"],
  seoDescription:
    "Where liquidity rests: equal highs and lows, trendlines, session highs and lows and previous-day levels, and how to rank them.",
  seoTitle: "Where Liquidity Rests: Equal Levels, Lines and Sessions",
  slug: "smc-where-liquidity-rests",
  title: "Where liquidity rests: equal levels, lines and sessions",
};

// ---------- Lesson 3: engineered liquidity ----------
const engineeredSections: LessonSection[] = [
  {
    title: "When liquidity is built, not found",
    shortTitle: "Built liquidity",
    blocks: [
      prose(
        "Some liquidity forms naturally, beyond any high or low that traders can see. SMC also describes liquidity that appears to be built: a range or pattern that draws traders into predictable positions, so that their orders can be used later. This is often called engineered liquidity.",
        "Level 2 introduced inducement, the most common example: the first pullback after a break of structure tempts early traders in and gives their stops a place to rest. Equal highs and lows, clean trendlines and partly filled gaps can play the same role.",
        "Whether anyone deliberately engineers these patterns cannot be proven from a chart. What can be tested is the behaviour: price often takes such pools before the move that follows. This path uses the idea in that tested sense only.",
      ),
      {
        type: "definition",
        term: "Engineered liquidity",
        children:
          "Liquidity that builds because a pattern draws traders into similar positions, such as a pullback, equal levels or a trendline, and that price often takes before the next move.",
      },
    ],
  },
  {
    title: "Range, manipulation, expansion",
    shortTitle: "Range to expansion",
    blocks: [
      prose(
        "A common description of how large positions are built has three phases. First a range: price moves sideways while a large participant fills orders in small pieces, absorbing the other side without moving price far. Then a manipulation: price briefly trades beyond one edge of the range, taking the stops and breakout orders there and filling more of the position against them. Then an expansion: once the opposing orders are used up, price leaves the range quickly in the other direction.",
        "Some teachers call this accumulation, manipulation and distribution, or the power of three. The names vary; the sequence is the same. For a reader of charts, the useful part is the middle step. A sweep of a range edge followed by a body close back inside is a warning that the break was a manipulation rather than the start of a trend.",
      ),
      {
        type: "example",
        title: "Range, sweep and expansion",
        children:
          "EUR/USD moves between 1.0840 and 1.0870 for most of the day. A candle trades down to 1.0832, below the range, and closes at 1.0846, back inside. Over the next hours price rises through 1.0870 and reaches 1.0905. The trade below 1.0840 took the sell stops of range buyers and breakdown sellers' entries; the expansion went the other way.",
      },
    ],
  },
  {
    title: "Engineered liquidity before the extreme zone",
    shortTitle: "Before the zone",
    blocks: [
      prose(
        "One source this path draws on gives engineered liquidity a precise place. After the inducement is taken, price retraces towards the deepest zone in the range, the extreme zone (Level 5 covers how to find it). On the way, it often makes one last small valid pullback just before that zone. The liquidity beyond that last pullback is engineered liquidity: in an uptrend, the sell stops just below its low.",
        "Price frequently sweeps that pool on its way into the extreme zone, and only then turns. So a complete map of a range has two liquidity marks below the high: the inducement, which is taken first, and the engineered liquidity, which is taken last, right before the zone.",
        "Marking both keeps you from acting too early. A buyer who enters at the last pullback before the zone has a stop sitting right where the engineered liquidity rests.",
      ),
      chart(
        "smc-l3-engineered",
        "After the inducement is taken, price makes one more small pullback just above the extreme zone. The sell stops under its low are swept on the way into the zone, and price then rallies to the external high.",
        "Price takes the inducement, makes a last pullback above the extreme zone, sweeps the liquidity below it on the way into the zone, then rallies to the external high.",
      ),
      {
        type: "keyPoint",
        title: "Two liquidity marks inside a bullish range",
        points: [
          "Inducement: below the latest valid pullback on the impulse; taken first.",
          "Engineered liquidity: below the last valid pullback before the extreme zone; taken last.",
          "Both are swept before the zone is expected to hold.",
        ],
      },
    ],
  },
  {
    title: "Using engineered liquidity as a filter",
    shortTitle: "As a filter",
    blocks: [
      prose(
        "The practical value of this lesson is a filter. When price reaches a zone without first taking the obvious liquidity just before it, treat the zone with more caution. Unswept liquidity just beyond a zone can make the zone itself the liquidity: price may run through it to reach the orders on the far side.",
        "The same idea protects your stops. If you plan a trade, look at where your stop loss would sit. If it would sit just beyond an obvious pool, such as equal lows or the low of the last pullback before a zone, your stop is part of the pool. Either wait for that pool to be swept before entering, or reconsider the trade.",
      ),
      {
        type: "warning",
        title: "Do not put your stop in the pool",
        children:
          "A stop loss placed just beyond obvious equal lows, a session low or the last pullback before a zone is exactly where SMC expects liquidity to be taken. Wait for the sweep, or place the trade elsewhere.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Describe the three phases of the range, manipulation and expansion sequence.",
        label: "The three phases",
        answer:
          "A range where orders are absorbed, a brief move beyond one edge that takes stops, then a fast move away in the other direction.",
        shows: "The manipulation is a sweep of a range edge.",
      },
      {
        prompt:
          "In a bullish range, the inducement has been taken. Just above the extreme zone, price makes a small valid pullback with a low at 1.2730. Where is the engineered liquidity?",
        label: "Before the extreme zone",
        answer:
          "Just below 1.2730, the low of the last valid pullback before the extreme zone.",
        shows:
          "Engineered liquidity sits beyond the last pullback before the zone.",
      },
      {
        prompt:
          "Your planned buy has a stop just below equal lows that have not been swept. What does this lesson suggest?",
        label: "Stop below equal lows",
        answer:
          "Your stop is part of the pool. Wait for the equal lows to be swept, or reconsider the trade.",
        shows: "Do not place stops where obvious liquidity rests.",
      },
    ],
    "On your mapped charts, mark the inducement and the engineered liquidity for each range, and note whether price took both before turning.",
  ),
  beforeMovingOn(
    [
      "I can explain what engineered liquidity means in this path.",
      "I can describe range, manipulation and expansion.",
      "I can find the engineered liquidity before an extreme zone.",
      "I can explain why unswept liquidity just beyond a zone is a warning.",
      "I can check whether my stop sits inside a liquidity pool.",
    ],
    "Some pools are built by patterns that draw traders in. The inducement is taken first and the engineered liquidity last, just before the zone; until both are taken, wait.",
    "Next, Internal and external range liquidity explains how the current range decides which pool price is most likely to reach next.",
  ),
];

const engineeredMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn how patterns build liquidity, the range, manipulation and expansion sequence, and the engineered liquidity taken just before an extreme zone.",
  estimatedMinutes: 17,
  objectives: [
    "Explain engineered liquidity and the range, manipulation and expansion sequence.",
    "Mark the engineered liquidity before an extreme zone.",
    "Use unswept liquidity as a filter for zones and stops.",
  ],
  position: 3,
  prerequisites: ["smc-where-liquidity-rests"],
  relatedLessonIds: [
    "smc-where-liquidity-rests",
    "smc-internal-and-external-range-liquidity",
  ],
  seoDescription:
    "Engineered liquidity in Smart Money Concepts: range, manipulation and expansion, and the last pool taken before an extreme zone.",
  seoTitle: "Engineered Liquidity",
  slug: "smc-engineered-liquidity",
  title: "Engineered liquidity",
};

// ---------- Lesson 4: internal and external range liquidity ----------
const rangeSections: LessonSection[] = [
  {
    title: "The dealing range and its two kinds of liquidity",
    shortTitle: "Dealing range",
    blocks: [
      prose(
        "The dealing range is the current external range of your structure timeframe: from the strong low to the high in an uptrend, or from the strong high to the low in a downtrend. Level 2 called this the external structure. This lesson looks at the liquidity around and inside it.",
        "External range liquidity is the liquidity beyond the range: buy-side above the range high and sell-side below the range low. Internal range liquidity is what lies inside the range: the gaps left by fast moves, the zones where moves started, and the smaller highs and lows of the internal structure.",
        "Many sources describe price as moving between the two. It reaches external liquidity, then retraces into internal liquidity, then sets off for the next external pool.",
      ),
      {
        type: "definition",
        term: "Internal and external range liquidity",
        children:
          "External range liquidity rests beyond the dealing range's high and low. Internal range liquidity is inside the range: gaps, zones and internal highs and lows.",
      },
    ],
  },
  {
    title: "From internal to external and back",
    shortTitle: "The rhythm",
    blocks: [
      prose(
        "After price takes external liquidity, for example by breaking above the range high, the orders there are used up. The next thing it often does is retrace into the range, filling part of a gap left by the move or reaching a zone. That is internal range liquidity. From there, if the trend is intact, it sets off again for the next external pool.",
        "This rhythm gives each move a likely purpose. A move into the range is usually seeking internal liquidity; a move out of it is usually seeking external liquidity. When price reaches internal liquidity and reacts, the next external pool in the trend's direction becomes the likely target.",
      ),
      chart(
        "smc-l3-range-liquidity",
        "A dealing range from a swing low to a swing high. Price first returns to a gap inside the range, which is internal range liquidity, then runs above the range high, which is external range liquidity.",
        "Step 1: price returns into a gap inside the range, internal range liquidity. Step 2: it then runs above the range high, external range liquidity.",
      ),
      {
        type: "example",
        title: "One cycle in numbers",
        children:
          "The one-hour dealing range runs from 1.2600 to 1.2700. A fast rise from 1.2640 to 1.2680 left a gap between 1.2652 and 1.2664. Price breaks above 1.2700, retraces to 1.2660 inside the gap, reacts, and rises to the next untouched highs at 1.2735.",
      },
    ],
  },
  {
    title: "Context decides which liquidity matters next",
    shortTitle: "Context",
    blocks: [
      prose(
        "A chart always has liquidity in both directions. The most common liquidity mistake is to ignore context and treat every pool as an equal target. Structure decides which one matters next.",
        "In an uptrend, the sell-side liquidity below the strong low is outside the current range. While the trend holds, it is not the next target, however obvious it looks. The likely next target is the buy-side liquidity above the high. Inside the range, the internal liquidity below current price is where a pullback may end. After a change of character, the roles reverse: the old sell-side pool becomes the likely target.",
        "Put simply: knowing where price may eventually go is less useful than knowing where it is likely to go next.",
      ),
      {
        type: "comparisonTable",
        caption: "Which liquidity is likely next",
        columns: ["Situation", "Likely next draw", "Not the next draw"],
        rows: [
          [
            "Uptrend, price near the high",
            "A pullback into internal liquidity",
            "The sell-side pool below the strong low",
          ],
          [
            "Uptrend, price has reacted from internal liquidity",
            "Buy-side liquidity above the high",
            "The sell-side pool below the strong low",
          ],
          [
            "Fresh bearish CHoCH",
            "A pullback, then sell-side liquidity below",
            "Buy-side above the old high",
          ],
        ],
      },
    ],
  },
  {
    title: "Draws on liquidity",
    shortTitle: "Draws",
    blocks: [
      prose(
        "The pool price is most likely to reach next is often called the draw on liquidity. Choosing it is a short routine: take the direction from structure, look in that direction, and pick the nearest obvious untouched pool, preferring higher-timeframe levels. Later in the path the draw becomes your trade's target.",
        "A draw is a reasoned expectation, not a promise. If price reaches internal liquidity and does not react, or closes beyond the strong point, the draw changes. Write it down before the session so that you can check afterwards whether your reasoning held.",
      ),
      {
        type: "keyPoint",
        title: "Choosing the draw",
        points: [
          "Take the direction from the external structure.",
          "Look in that direction for untouched pools.",
          "Prefer obvious, higher-timeframe levels.",
          "Pick the nearest one as the draw, and write it down.",
          "Change it when structure changes, not when price is uncomfortable.",
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "The one-hour range runs from a strong low at 1.0800 to a high at 1.0900. Where is external range liquidity?",
        label: "External range liquidity",
        answer:
          "Buy-side above 1.0900 and sell-side below 1.0800, beyond the range.",
        shows: "External liquidity rests beyond the dealing range.",
      },
      {
        prompt:
          "In that uptrend, price has just broken above 1.0900. What does this lesson suggest it often seeks next?",
        label: "After taking external liquidity",
        answer:
          "Internal range liquidity: a retrace into a gap or zone inside the range.",
        shows: "Price alternates between external and internal liquidity.",
      },
      {
        prompt:
          "A trader in that uptrend says the obvious target is the sell-side liquidity below 1.0800. What is wrong with that view?",
        label: "The wrong target",
        answer:
          "It ignores context. While the strong low holds, the sell-side below it is not the next draw; buy-side above the high is.",
        shows: "Structure decides which liquidity matters next.",
      },
    ],
    "For each mapped chart, write the current draw on liquidity before you scroll forward, then check whether price reached it.",
  ),
  beforeMovingOn(
    [
      "I can define the dealing range and its internal and external liquidity.",
      "I can describe the rhythm from external to internal and back.",
      "I can explain why context decides which pool is next.",
      "I can explain why the pool beyond the strong low is not the next draw in an uptrend.",
      "I can choose and write down a draw on liquidity.",
    ],
    "External liquidity rests beyond the range; internal liquidity is inside it. Structure decides which one is next, and the nearest untouched pool in the trend's direction is the draw.",
    "Next, Sweep or run shows how to tell whether price is using a pool to reverse or to continue.",
  ),
];

const rangeMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn internal and external range liquidity, how price moves between them, and how structure decides the next draw on liquidity.",
  estimatedMinutes: 16,
  objectives: [
    "Distinguish internal and external range liquidity.",
    "Explain how price alternates between them.",
    "Choose the next draw on liquidity from structure.",
  ],
  position: 4,
  prerequisites: ["smc-engineered-liquidity"],
  relatedLessonIds: ["smc-engineered-liquidity", "smc-sweep-or-run"],
  seoDescription:
    "Internal and external range liquidity in Smart Money Concepts, and how structure decides the next draw on liquidity.",
  seoTitle: "Internal and External Range Liquidity",
  slug: "smc-internal-and-external-range-liquidity",
  title: "Internal and external range liquidity",
};

// ---------- Lesson 5: sweep or run ----------
const sweepSections: LessonSection[] = [
  {
    title: "Two things price can do at a pool",
    shortTitle: "Sweep or run",
    blocks: [
      prose(
        "When price reaches a pool of liquidity, the orders there are filled. What happens next shows how they were used. In a sweep, the orders are used to fill positions in the opposite direction: price trades beyond the level, closes back inside, and moves away. In a run, the orders are used as fuel: price closes beyond the level and keeps going.",
        "The difference is decided by the close, exactly as in Level 1. A wick beyond the level with the body back inside is a sweep. A body close beyond the level is a run, and in structure terms it is a break.",
      ),
      chart(
        "smc-l3-sweep-run",
        "Left: price trades above equal highs and closes back below, then falls: a sweep. Right: price closes above the equal highs and keeps rising: a run.",
        "Left: a wick above the equal highs closes back below and price falls, a sweep. Right: a close above the equal highs and continuation, a run.",
      ),
      {
        type: "comparisonTable",
        caption: "Sweep and run compared",
        columns: ["Aspect", "Sweep", "Run"],
        rows: [
          [
            "What price does",
            "Trades beyond, closes back inside",
            "Closes beyond and continues",
          ],
          [
            "How the orders are used",
            "To fill opposite positions",
            "As fuel for the move",
          ],
          [
            "What it suggests",
            "A possible reversal, at least to the next zone",
            "Continuation in the direction of the break",
          ],
        ],
      },
    ],
  },
  {
    title: "Reading a sweep",
    shortTitle: "Reading a sweep",
    blocks: [
      prose(
        "A sweep is an early sign that price may reverse, at least as far as the next zone or pool. It is not a full reversal signal on its own. Several things make it more convincing: a fast move away from the level after the sweep, a strong candle in the opposite direction straight afterwards, and above all a change of character on your timeframe that follows it.",
        "A sweep followed by a change of character is the strongest form. The sweep shows the pool was used for opposite positions; the change of character shows control has passed. Later levels build entry models on exactly this sequence.",
        "Some teachers also count a single candle that closes just beyond a level, followed at once by a close back inside, as a sweep. Under this path's rule, that first close is a break. A break that is reversed straight away is worth noting as a sign of weakness, but your map records the break.",
      ),
      {
        type: "keyPoint",
        title: "A stronger sweep has",
        points: [
          "A wick beyond an obvious pool and a body close back inside.",
          "A fast move away from the level.",
          "A strong candle in the opposite direction straight afterwards.",
          "A change of character on your timeframe that follows.",
        ],
      },
    ],
  },
  {
    title: "Reading a run",
    shortTitle: "Reading a run",
    blocks: [
      prose(
        "In a run, the stops and breakout orders beyond a level push price further: triggered buy stops are market buy orders, and they add to the move. Runs are common in the direction of the trend, often after a range in which positions were built in that direction.",
        "A run in the direction of the external trend is continuation, and fading it, trading against it because it looks stretched, is one of the most common ways to lose. After a run through a high, the old high is often where price returns to before continuing, which later levels use for entries.",
      ),
      {
        type: "example",
        title: "A run through equal highs",
        children:
          "In a one-hour uptrend, equal highs sit at 1.2810. A candle closes at 1.2826, well beyond them, and the next two candles close at 1.2838 and 1.2851. That is a run: the buy-side liquidity at 1.2810 became fuel for continuation, and the trend's next draw is the following pool above.",
      },
    ],
  },
  {
    title: "Why sweeps fail",
    shortTitle: "When sweeps fail",
    blocks: [
      prose(
        "Many apparent sweeps are followed by a run. Price wicks above equal highs, closes back inside, and a few candles later closes above them and keeps going. The first wick took some of the liquidity; the rest was taken by the run.",
        "Sweeps against a strong trend fail most often. A sweep of a high in a powerful uptrend is more likely to be a pause than a reversal. Sweeps without a following change of character fail often too, and so do sweeps during high-impact news, when quotes are thin and price can spike through both sides.",
      ),
      {
        type: "warning",
        title: "A sweep alone is not a trade",
        children:
          "Treat a sweep as a reason to watch, not to act. Wait for structure to confirm, usually a change of character on your timeframe, and be most sceptical of sweeps against a strong trend or during major news.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Equal lows sit at 1.3150. A candle trades to 1.3141 and closes at 1.3158. Sweep or run?",
        label: "Wick to 1.3141, close 1.3158",
        answer:
          "A sweep: price traded beyond the equal lows and closed back inside.",
        shows: "The close decides between sweep and run.",
      },
      {
        prompt: "What would make that sweep more convincing as a reversal?",
        label: "Strengthening a sweep",
        answer:
          "A fast move away, a strong bullish candle straight after, and above all a bullish change of character on your timeframe.",
        shows: "A sweep plus a change of character is the strongest form.",
      },
      {
        prompt:
          "In a strong uptrend, price wicks above a high and closes back inside. A trader sells immediately. What is the risk?",
        label: "Selling a sweep in a strong uptrend",
        answer:
          "Sweeps against a strong trend often fail and become runs. Without a change of character, the trend is still up.",
        shows: "Sweeps against the trend fail most often.",
      },
    ],
    "Find five sweeps on past charts and note which were followed by a change of character. Compare how far price moved in those cases with the others.",
  ),
  beforeMovingOn(
    [
      "I can tell a sweep from a run by the close.",
      "I can explain how the orders are used in each.",
      "I can list what makes a sweep more convincing.",
      "I can explain why fading a run in the trend's direction is risky.",
      "I can explain why many sweeps fail.",
    ],
    "A sweep closes back inside and may reverse; a run closes beyond and continues. A sweep becomes meaningful when structure confirms it.",
    "Next, Marking key liquidity levels puts this level together in a routine and a worked chart.",
  ),
];

const sweepMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to tell a liquidity sweep from a liquidity run, what makes a sweep convincing, and why many sweeps fail.",
  estimatedMinutes: 16,
  objectives: [
    "Distinguish a sweep from a run by the candle close.",
    "Judge how convincing a sweep is.",
    "Explain why sweeps against a strong trend often fail.",
  ],
  position: 5,
  prerequisites: ["smc-internal-and-external-range-liquidity"],
  relatedLessonIds: [
    "smc-internal-and-external-range-liquidity",
    "smc-marking-liquidity",
  ],
  seoDescription:
    "Liquidity sweep versus liquidity run in Smart Money Concepts: reversal fuel or continuation fuel, and why sweeps fail.",
  seoTitle: "Sweep or Run: Reversal Fuel or Continuation Fuel",
  slug: "smc-sweep-or-run",
  title: "Sweep or run: reversal fuel or continuation fuel",
};

// ---------- Lesson 6: marking liquidity ----------
const markingSections: LessonSection[] = [
  {
    title: "A routine for the liquidity map",
    shortTitle: "The routine",
    blocks: [
      prose(
        "A liquidity map is drawn after the structure map, never before. Structure tells you the direction and the dealing range; liquidity tells you where price may travel inside that picture. The routine below takes a few minutes per chart and ends with one written sentence.",
      ),
      {
        type: "keyPoint",
        title: "Seven steps",
        points: [
          "Step 1: Map structure on your timeframe: direction, strong point, high or low.",
          "Step 2: Mark external range liquidity beyond the range high and low.",
          "Step 3: Mark equal highs and lows inside and near the range.",
          "Step 4: Add session highs and lows and the previous day's high and low.",
          "Step 5: Mark the inducement and any clean trendline.",
          "Step 6: Remove pools that have already been taken.",
          "Step 7: Write the draw in the trend's direction and the main pool against you.",
        ],
      },
    ],
  },
  {
    title: "A worked chart",
    shortTitle: "Worked chart",
    blocks: [
      prose(
        "The chart below is an illustration with EUR/USD-style prices on a one-hour chart. Structure is bullish: the strong low is 1.0845 and the trend's high is 1.0972.",
        "After the high, price moves sideways under equal highs near 1.0972 and above equal lows near 1.0920. The equal highs are buy-side liquidity and the draw in the trend's direction. The equal lows are sell-side liquidity inside the range: the main pool against a buyer. The strong low at 1.0845 has sell-side liquidity below it too, but while the trend holds it is not the next draw.",
        "Price then trades below the equal lows and closes back inside: a sweep of the pool against buyers. A few candles later it closes above the equal highs and continues: a run through the draw. The written sentence before the session would have read: bullish above 1.0845, draw 1.0972 equal highs, main pool against buyers 1.0920 equal lows.",
      ),
      chart(
        "smc-l3-worked-map",
        "An uptrend pauses under equal highs and above equal lows. Price sweeps the equal lows, then runs through the equal highs; the strong low far below is not the next draw while the trend holds.",
        "1: equal highs, the buy-side draw. 2: equal lows, the pool against buyers. 3: the strong low, not the next draw. 4: a sweep of the equal lows. 5: a run through the equal highs.",
      ),
    ],
  },
  {
    title: "Liquidity against you",
    shortTitle: "Against you",
    blocks: [
      prose(
        "The pool against you matters as much as the draw. If you buy while obvious sell-side liquidity sits just below your entry, your stop is likely inside that pool, and price often takes it before moving your way. Several sources make this a rule: wait for the key liquidity against your idea to be taken before entering.",
        "In the worked chart, a buyer who entered while price sat above the equal lows would have been stopped by the sweep. A buyer who waited for the sweep and a sign that buyers had regained control would have entered after the pool was used.",
      ),
      {
        type: "example",
        title: "Waiting for the pool to be taken",
        children:
          "Bias is bullish, the draw is the equal highs at 1.0972 and the equal lows at 1.0920 are untouched. Rather than buy at 1.0935 with a stop at 1.0915, the plan is to wait for a sweep below 1.0920, a close back inside and a lower-timeframe change of character before looking for a buy.",
      },
    ],
  },
  {
    title: "Keeping the map clean",
    shortTitle: "A clean map",
    blocks: [
      prose(
        "A liquidity map with twenty lines is no more useful than one with none. Keep only the strongest pools, label each with its timeframe and type, and delete pools as soon as they are taken. Lines from higher timeframes can be set to show only on those timeframes so that lower-timeframe charts stay readable.",
      ),
      {
        type: "keyPoint",
        title: "Habits for a clean map",
        points: [
          "Keep about three pools on each side of price.",
          "Label each line with its timeframe and type, such as 1H equal highs or Asia low.",
          "Delete pools once they are taken.",
          "Review the map at the end of each session against what price did.",
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt: "Why is the liquidity map drawn after the structure map?",
        label: "Order of the maps",
        answer:
          "Structure gives the direction and the dealing range; without it you cannot tell which pool is the draw and which is against you.",
        shows: "Structure first, then liquidity.",
      },
      {
        prompt:
          "Write the one-sentence summary for a bearish one-hour chart with a strong high at 1.3420, equal lows at 1.3310 and an untouched Asian high at 1.3385.",
        label: "A bearish summary",
        answer:
          "For example: bearish below 1.3420; draw 1.3310 equal lows; main pool against sellers the Asian high at 1.3385.",
        shows: "Name the bias, the draw and the pool against you.",
      },
      {
        prompt:
          "Your map has fourteen lines and several were taken yesterday. What do you do?",
        label: "A crowded map",
        answer:
          "Delete the taken pools and keep about three of the strongest on each side, labelled by timeframe and type.",
        shows: "A clean map is a usable map.",
      },
    ],
    "Before Level 4, draw liquidity maps on the charts you mapped for structure, write the sentence for each, and keep them: the next level adds imbalances to the same charts.",
  ),
  beforeMovingOn(
    [
      "I can follow the seven-step liquidity routine.",
      "I can walk through the worked chart and name each mark.",
      "I can explain why I wait for liquidity against me to be taken.",
      "I can keep a liquidity map clean and labelled.",
      "I can write the bias, the draw and the pool against me in one sentence.",
    ],
    "Map structure first, then the strongest pools on each side. Name the draw in the trend's direction and the pool against you, and wait for that pool to be taken.",
    "Level 4 studies imbalance and fair value gaps, the second reason price moves. The Level 3 quiz checks this level first.",
  ),
];

const markingMetadata: LessonMetadata = {
  ...common,
  description:
    "Put Level 3 together: a seven-step routine for mapping liquidity, a worked chart, the pool against you and a clean map.",
  estimatedMinutes: 17,
  objectives: [
    "Map liquidity on a chart with a seven-step routine.",
    "Identify the draw and the pool against your idea.",
    "Keep a clean, labelled liquidity map.",
  ],
  position: 6,
  prerequisites: ["smc-sweep-or-run"],
  relatedLessonIds: ["smc-sweep-or-run", "smc-where-liquidity-rests"],
  seoDescription:
    "How to mark key liquidity levels on a chart, with a seven-step routine, a worked example and the pool against you.",
  seoTitle: "Marking Key Liquidity Levels",
  slug: "smc-marking-liquidity",
  title: "Marking key liquidity levels",
};

export const smcLevel3Lessons = [
  smcLesson(whatMetadata, whatSections),
  smcLesson(whereMetadata, whereSections),
  smcLesson(engineeredMetadata, engineeredSections),
  smcLesson(rangeMetadata, rangeSections),
  smcLesson(sweepMetadata, sweepSections),
  smcLesson(markingMetadata, markingSections),
];
