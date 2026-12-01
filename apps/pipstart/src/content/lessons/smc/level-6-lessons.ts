// SMC-f: Smart Money Concepts Level 6 (Other PD arrays, and supply and demand). Original
// PipStart text compiled from the approved master outline; no wording is taken from any video.
import type { LessonMetadata, LessonSection } from "../../lesson-content";
import {
  beforeMovingOn,
  chart,
  practiceSection,
  prose,
  smcCommon,
  smcLesson,
} from "./shared";

const common = smcCommon("level-6", "smc-pd-arrays", "smc-breakers-and-zones");

// ---------- Lesson 1: breaker blocks ----------
const breakerSections: LessonSection[] = [
  {
    title: "PD arrays beyond the order block",
    shortTitle: "PD arrays",
    blocks: [
      prose(
        "Levels 4 and 5 covered fair value gaps and order blocks. SMC traders use a few more reference zones as well, and together these are often called PD arrays: places in the premium or discount part of a range where price may react. This level covers four of them: breaker blocks, mitigation blocks, rejection blocks, and supply and demand zones.",
        "None of these replaces structure, liquidity or inducement. Each is another way of answering one question: when price pulls back, where is it likely to find enough orders to turn? Level 7 shows how to rank all the PD arrays against each other.",
        "Start with the breaker block, the most widely used of the four. It forms when a zone that should have held fails after price has taken liquidity, and then works in the opposite direction.",
      ),
      {
        type: "definition",
        term: "PD array",
        children:
          "A reference zone in the premium or discount part of a range where price may react: old highs and lows, order blocks, fair value gaps, voids, breaker blocks, mitigation blocks and rejection blocks.",
      },
    ],
  },
  {
    title: "How a breaker block forms",
    shortTitle: "How it forms",
    blocks: [
      prose(
        "Take a bearish breaker. Price makes a swing low, rallies to a swing high, falls, and then rallies again, this time trading above that high. The run above the high takes the buy-side liquidity resting there; it may be a new high or just a sweep. Then price turns and falls hard, and a candle body closes below the swing low. That close is a change of character.",
        "The zone that failed is the last down-close candle at the swing low, the one the rally to the high started from. It was a bullish order block. Price has now closed through it, so it flips: it becomes a bearish breaker block, a zone to sell from when price returns to it.",
        "A bullish breaker is the mirror image: price takes the liquidity below a swing low, then a body closes above the swing high. The last up-close candle at that high, the one the fall started from, becomes a bullish breaker, a zone to buy from on the return.",
      ),
      chart(
        "smc-l6-breaker",
        "Price rallies from a low to a high, falls, then sweeps above the high and drops, closing below the low. The last down candle at the low is boxed as a bearish breaker, and price later rallies back into it and is rejected.",
        "A sweep of the high, then a body close below the low: the last down candle at the low becomes a bearish breaker, and the return to it is sold.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "A bearish breaker block",
        points: [
          "A swing low, then a swing high.",
          "Price trades above the high, taking its liquidity.",
          "A candle body closes below the swing low.",
          "The last down-close candle at that low is the breaker.",
          "It has not been revisited since the break.",
        ],
      },
    ],
  },
  {
    title: "Why breakers work",
    shortTitle: "Why they work",
    blocks: [
      prose(
        "Three groups of traders meet at a breaker. Traders who bought at the old bullish zone are now losing; many will close at breakeven if price returns, and closing a buy means selling. Traders who sold the break placed stops just above it, and some of that liquidity draws price back. And traders who read the break as a change of character see the zone as fresh supply.",
        "The liquidity run before the break is what separates a breaker from an ordinary failed zone. Taking the high first shows that the market collected the buy-side orders it needed and then reversed with intent, rather than simply drifting through a weak zone.",
        "A breaker is strongest when the move that broke it also left a fair value gap that overlaps the breaker. Some traders call that overlap a unicorn setup. The gap shows urgency, and the overlap gives two reasons to expect a reaction in the same place.",
      ),
      {
        type: "warning",
        title: "The break must be a close",
        children:
          "A wick below the swing low is a sweep, not a change of character, and it does not create a breaker. Wait for a candle body to close beyond the low, as with every break in this path.",
      },
    ],
  },
  {
    title: "Using a breaker",
    shortTitle: "Using a breaker",
    blocks: [
      prose(
        "Mark the breaker as the whole candle, wick to wick, as with order blocks. If several down-close candles sit together at the low, use the lowest one rather than the whole cluster; it gives a tighter zone. Its colour does not matter.",
        "Many traders divide the breaker in half and look for entries between its near edge and its middle, with the stop beyond the far edge. A sell from a bearish breaker targets the next liquidity below: the swing lows the new move has not yet taken.",
        "Breakers form on internal structure as well as external. A breaker against the structure of your trading timeframe is only a short-term idea; one that agrees with the higher timeframe carries more weight.",
      ),
      {
        type: "example",
        title: "A bearish breaker on EUR/USD",
        children:
          "On EUR/USD one hour, price rallies from a low of 1.0820 to 1.0874, dips to 1.0848, then spikes to 1.0881 and falls, closing at 1.0812, below 1.0820. The last down candle at the 1.0820 low ranged 1.0820 to 1.0833. That candle is now a bearish breaker. Price rallies back to 1.0830, is rejected, and falls towards the lows below.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price sweeps above a swing high, then falls and a candle wicks below the swing low but closes back above it. Is there a bearish breaker?",
        label: "Wick below the low",
        answer:
          "No. A wick is a sweep, not a change of character. No breaker forms until a body closes below the low.",
        shows: "Breakers need a body close.",
      },
      {
        prompt:
          "After a bullish breaker forms, the move that broke the swing high also left a gap overlapping the breaker. Why does that matter?",
        label: "Gap overlapping the breaker",
        answer:
          "The overlap gives two reasons for a reaction in the same place, which makes the zone stronger.",
        shows: "Breaker plus gap is a stronger zone.",
      },
      {
        prompt:
          "Three down-close candles sit together at a swing low that later becomes a bearish breaker. Which do you mark?",
        label: "Cluster of candles",
        answer:
          "The lowest of them, for a tighter zone, rather than the whole cluster.",
        shows: "Mark one candle where possible.",
      },
    ],
    "Find two changes of character on a one-hour chart that came after a sweep of the opposite swing. Mark each breaker and note how price behaved when it returned.",
  ),
  beforeMovingOn(
    [
      "I can explain what a PD array is.",
      "I can describe how a bearish and a bullish breaker form.",
      "I can explain why the liquidity run matters.",
      "I can explain why breakers work.",
      "I can mark and use a breaker.",
    ],
    "A breaker is a zone that failed after price took liquidity beyond the opposite swing, confirmed by a body close. It flips direction and is traded on the return.",
    "Next, Mitigation blocks covers the same shape without the liquidity run, and why that makes it weaker.",
  ),
];

const breakerMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what PD arrays are, how bearish and bullish breaker blocks form, why they work, and how to mark and use them.",
  estimatedMinutes: 16,
  objectives: [
    "Explain PD arrays.",
    "Identify bearish and bullish breaker blocks.",
    "Mark a breaker and explain why it works.",
  ],
  position: 1,
  prerequisites: ["smc-refining-order-blocks"],
  relatedLessonIds: ["smc-mitigation-blocks"],
  seoDescription:
    "Breaker blocks in Smart Money Concepts: how they form after a liquidity run and a change of character, and how to use them.",
  seoTitle: "Breaker Blocks",
  slug: "smc-breaker-blocks",
  title: "Breaker blocks",
};

// ---------- Lesson 2: mitigation blocks ----------
const mitigationBlockSections: LessonSection[] = [
  {
    title: "Same shape, no liquidity run",
    shortTitle: "No liquidity run",
    blocks: [
      prose(
        "A mitigation block forms like a breaker block with one difference: price does not take the liquidity beyond the opposite swing first. In the bearish case, price rallies but fails to reach the previous swing high, making a lower high instead. Then a candle body closes below the swing low.",
        "The failure to make a new high is the signal. Buyers tried and could not push past the last high, and then sellers broke the low. Some traders call this a swing failure. The zone at the swing low, the last down-close candle there, flips into a bearish mitigation block.",
        "The bullish version is the mirror: price falls but fails to make a lower low, then a body closes above the swing high. The last up-close candle at that high becomes a bullish mitigation block.",
      ),
      chart(
        "smc-l6-breaker-vs-mitigation",
        "Left: a bearish breaker, where price sweeps above the high before closing below the low. Right: a bearish mitigation block, where price fails to reach the high, makes a lower high, and then closes below the low.",
        "Left: the high is swept first, so the zone is a breaker. Right: the high is never reached, so the zone is a mitigation block.",
      ),
      {
        type: "definition",
        term: "Mitigation block",
        children:
          "A zone at a swing that failed after price could not make a new extreme on the other side, confirmed by a body close through the swing. It flips direction, like a breaker, but without a liquidity run first.",
      },
    ],
  },
  {
    title: "Not the same as mitigation",
    shortTitle: "A naming trap",
    blocks: [
      prose(
        "The names are confusing. Level 5 used mitigation to mean price returning into a zone and using it up. A mitigation block is a type of zone. The name comes from the idea that traders trapped in the failed zone use the return to it to mitigate, that is, to reduce, their loss by closing at or near breakeven.",
        "Keep the two apart. Mitigation is something that happens to any zone. A mitigation block is a specific zone formed by a failed swing and a break.",
        "And like every zone in this path, a mitigation block is used once. When price returns into it, it is mitigated.",
      ),
      {
        type: "comparisonTable",
        caption: "Two similar terms",
        columns: ["Term", "What it is", "Where it was taught"],
        rows: [
          [
            "Mitigation",
            "Price returning into a zone and using it up",
            "Level 5, lesson 4",
          ],
          [
            "Mitigation block",
            "A zone flipped by a failed swing and a break",
            "This lesson",
          ],
        ],
      },
    ],
  },
  {
    title: "Why it is weaker than a breaker",
    shortTitle: "Weaker than a breaker",
    blocks: [
      prose(
        "In a breaker, the liquidity beyond the opposite swing has already been taken. In a mitigation block, it has not. In the bearish case, the buy stops above the old swing high are still resting there.",
        "That untaken liquidity is a risk. A sell from a bearish mitigation block puts its stop above the block, and the old high with its resting orders sits above that. Price can rally through the block to collect those orders, stopping out the sellers first, before falling.",
        "So treat mitigation blocks as the lower-quality cousin of breakers. They work best when the higher timeframe agrees with the new direction, and when the move that broke the swing left a clear gap.",
      ),
      {
        type: "keyPoint",
        title: "Breaker or mitigation block?",
        points: [
          "Did price take the opposite swing before the break? Breaker.",
          "Did price fail to reach it? Mitigation block.",
          "Either way, the break must be a body close.",
          "A mitigation block leaves liquidity untaken, which is a risk to a stop.",
        ],
      },
    ],
  },
  {
    title: "Gaps that flip",
    shortTitle: "Gaps that flip",
    blocks: [
      prose(
        "The idea of a zone that fails and then works the other way is not limited to breakers and mitigation blocks. Level 4 taught the inverse gap: a fair value gap that a candle body closes through, which then often acts in the opposite direction.",
        "All three share one logic. A zone held orders for one side. A close through it shows those orders were overwhelmed. Traders caught there want out at a better price, and the zone becomes a place where the other side acts.",
        "When an inverse gap, a breaker or a mitigation block line up in the same price area, they reinforce each other. When they conflict with higher-timeframe structure, the higher timeframe usually wins.",
      ),
      {
        type: "example",
        title: "A bullish mitigation block",
        children:
          "On GBP/USD fifteen minutes, price falls from 1.2780 to 1.2741, rallies to 1.2766, then falls only to 1.2749, failing to reach 1.2741. A candle then closes at 1.2772, above 1.2766. The last up candle at the 1.2766 high, ranging 1.2757 to 1.2766, becomes a bullish mitigation block. The sell stops below 1.2741 are still there, so a stop placed just under the block is exposed.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price makes a lower high that stays below the previous swing high, then a body closes below the swing low. What zone forms at the swing low?",
        label: "Lower high, then a close below",
        answer:
          "A bearish mitigation block: the swing failed without a liquidity run, then the low was broken.",
        shows: "No sweep first means a mitigation block.",
      },
      {
        prompt: "Why is a stop just above a bearish mitigation block exposed?",
        label: "Stop above the block",
        answer:
          "The buy-side liquidity above the old swing high has not been taken, so price can run through the block to collect it.",
        shows: "Untaken liquidity is a risk.",
      },
      {
        prompt:
          "A student says a zone that price returned into is now a mitigation block. Are they right?",
        label: "Returned into a zone",
        answer:
          "No. That zone is mitigated, meaning used. A mitigation block is a specific zone formed by a failed swing and a break.",
        shows: "Mitigation and mitigation block are different things.",
      },
    ],
    "Go back to the changes of character you marked in lesson 1 and find two more. Sort them into breakers and mitigation blocks, and compare how often each held on the return.",
  ),
  beforeMovingOn(
    [
      "I can describe how a bearish and a bullish mitigation block form.",
      "I can tell a mitigation block from a breaker.",
      "I can tell a mitigation block from mitigation.",
      "I can explain why a mitigation block is weaker.",
      "I can explain the common logic of zones that flip.",
    ],
    "A mitigation block is a breaker without the liquidity run: a swing fails, a body closes through the other swing, and the zone flips. The untaken liquidity makes it weaker.",
    "Next, Rejection blocks looks at a zone made of wicks rather than candle bodies.",
  ),
];

const mitigationBlockMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn how mitigation blocks form after a failed swing, how they differ from breakers and from mitigation, and why they are weaker.",
  estimatedMinutes: 15,
  objectives: [
    "Identify bearish and bullish mitigation blocks.",
    "Tell a mitigation block from a breaker and from mitigation.",
    "Explain the risk of untaken liquidity.",
  ],
  position: 2,
  prerequisites: ["smc-breaker-blocks"],
  relatedLessonIds: ["smc-breaker-blocks", "smc-rejection-blocks"],
  seoDescription:
    "Mitigation blocks in Smart Money Concepts: the failed swing, how they differ from breaker blocks, and why they are weaker.",
  seoTitle: "Mitigation Blocks",
  slug: "smc-mitigation-blocks",
  title: "Mitigation blocks",
};

// ---------- Lesson 3: rejection blocks ----------
const rejectionSections: LessonSection[] = [
  {
    title: "A zone made of wicks",
    shortTitle: "Wicks",
    blocks: [
      prose(
        "A long wick at a high or a low shows that price went somewhere and was pushed back hard. Buyers took price up, then sellers overwhelmed them before the candle closed, or the reverse. SMC calls the wick area at such a swing a rejection block.",
        "Rejection blocks usually form after price takes liquidity: a run above a prior high or equal highs that closes back inside, or a run below a prior low. In price-action language that is a false breakout; in SMC it is a sweep. The long wick is what the sweep leaves behind.",
        "Rejection blocks often appear at important levels: higher-timeframe supply or demand, the previous day's or week's high or low, or the edge of a range. On their own, they are a modest signal; at a key level, they carry more weight.",
      ),
      {
        type: "definition",
        term: "Rejection block",
        children:
          "The wick area of the candle that forms a swing high or low, after price was pushed back strongly from beyond a level. It is marked from the candle's body to the tip of its wick.",
      },
    ],
  },
  {
    title: "Identifying one",
    shortTitle: "Identifying one",
    blocks: [
      prose(
        "For a bearish rejection block, look for a three-candle swing high where the middle candle has both the highest high and the highest close of the three. Its colour does not matter. Mark its whole upper wick, from the top of its body to the tip of the wick.",
        "For a bullish rejection block, look for a three-candle swing low where the middle candle has both the lowest low and the lowest close. Mark its whole lower wick, from the bottom of its body to the tip.",
        "If two candles at the swing both have long wicks, use the one that meets the rule. If neither has a clearly long wick, there is no rejection block; a short wick is not a rejection.",
      ),
      chart(
        "smc-l6-rejection",
        "An uptrend runs above a prior high with a long upper wick and closes back below it. The upper wick of that candle is shaded as a bearish rejection block. Price falls, later returns into the wick area, and is rejected again.",
        "The candle that swept the prior high closes back below it, leaving a long upper wick. The wick is the rejection block, and price is rejected there again on the return.",
      ),
      {
        type: "formula",
        expression:
          "Bearish: middle candle's high and close are both at or above those of its neighbours. Zone = top of body to top of wick.",
        explanation:
          "Bullish is the mirror: lowest low and lowest close; zone = bottom of body to bottom of wick.",
      },
    ],
  },
  {
    title: "Why price returns to the wick",
    shortTitle: "Why price returns",
    blocks: [
      prose(
        "The wick formed in seconds or minutes, so few orders traded inside it compared with the body. Buy stops and breakout buys that were triggered on the way up were absorbed by heavy selling. Some of that selling interest may still be there, and so may new buy stops placed above the wick by traders who sold the rejection.",
        "That second group matters. Stops above the wick are fresh liquidity. When price returns, it often pushes into the wick, sometimes beyond it, to collect them before falling again.",
        "This makes rejection blocks harder to trade with a limit order than other zones. The return may overshoot the wick tip, and a stop placed just above it is exactly where the liquidity is.",
      ),
      {
        type: "warning",
        title: "Beware the overshoot",
        children:
          "Price often trades beyond a rejection block on the return to take the stops placed there. Waiting for a reversal sign inside or just beyond the wick, rather than placing a limit order in advance, avoids many of those losses.",
      },
    ],
  },
  {
    title: "Using a rejection block",
    shortTitle: "Using one",
    blocks: [
      prose(
        "Many traders split the wick in half and treat the half closer to the body as the main area of interest, with the stop beyond the wick tip. The sources this path draws on prefer the conservative approach here: let price return into the wick, let any run on the stops beyond it finish, and act only on a visible reversal on a lower timeframe.",
        "Targets follow the usual logic: the nearest opposing zone or the next liquidity in the direction of the trade. For a bearish rejection block, that is the nearest demand or the next swing lows.",
        "Judge rejection blocks in context. A long upper wick against a strong uptrend, far from any higher-timeframe level, is more likely to be a pause than a reversal.",
      ),
      {
        type: "example",
        title: "A bearish rejection block",
        children:
          "On USD/CAD one hour, after a rally from 1.3640, a candle opens at 1.3693, spikes to 1.3712, above the prior high at 1.3698, and closes at 1.3690. It has the highest high and highest close of its neighbours, and its body top is 1.3693, so the rejection block runs from 1.3693 to 1.3712. A day later, price rallies to 1.3716, just beyond the wick, then a five-minute change of character forms and price falls back below 1.3690.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A swing-high candle has the highest high of three candles but not the highest close. Is it a bearish rejection block under the rule in this lesson?",
        label: "Highest high, not highest close",
        answer:
          "No. The middle candle needs both the highest high and the highest close.",
        shows: "Both conditions are required.",
      },
      {
        prompt:
          "A bearish rejection block's body top is 1.1050 and its wick tip is 1.1074. What is the zone, and where is its middle?",
        label: "Body 1.1050, wick 1.1074",
        answer:
          "1.1050 to 1.1074; the middle is (1.1074 + 1.1050) ÷ 2 = 1.1062.",
        shows: "The zone is the wick, from body to tip.",
      },
      {
        prompt:
          "Why do many traders wait for a reversal sign at a rejection block instead of placing a limit order?",
        label: "Why wait",
        answer:
          "Stops sit just beyond the wick tip, and price often overshoots to take them before reversing.",
        shows: "Rejection blocks are prone to overshoot.",
      },
    ],
    "On a daily chart, find three swing highs or lows with long wicks at a prior high or low. Mark each rejection block and note whether the return overshot the wick tip.",
  ),
  beforeMovingOn(
    [
      "I can explain what a rejection block shows.",
      "I can identify bearish and bullish rejection blocks with the three-candle rule.",
      "I can mark the zone from body to wick tip.",
      "I can explain why price often overshoots on the return.",
      "I can describe a conservative way to use one.",
    ],
    "A rejection block is the long wick of a swing candle that swept a level and closed back. Price often returns to it, and often overshoots, so a reversal sign is safer than a limit order.",
    "Next, Supply and demand zones steps back to the broadest zone of all: the base a strong move starts from.",
  ),
];

const rejectionMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what a rejection block is, how to identify and mark one with the three-candle rule, and why price often overshoots it on the return.",
  estimatedMinutes: 14,
  objectives: [
    "Identify bearish and bullish rejection blocks.",
    "Mark the zone and its middle.",
    "Explain the overshoot risk and a conservative way to act.",
  ],
  position: 3,
  prerequisites: ["smc-mitigation-blocks"],
  relatedLessonIds: ["smc-mitigation-blocks", "smc-supply-and-demand-zones"],
  seoDescription:
    "Rejection blocks in Smart Money Concepts: long wicks at swing highs and lows, how to mark them, and the overshoot risk.",
  seoTitle: "Rejection Blocks",
  slug: "smc-rejection-blocks",
  title: "Rejection blocks",
};

// ---------- Lesson 4: supply and demand zones ----------
const zoneSections: LessonSection[] = [
  {
    title: "Balance, then expansion",
    shortTitle: "Base and expansion",
    blocks: [
      prose(
        "Markets alternate between balance and imbalance. In balance, price moves sideways in a range while buyers and sellers trade at prices both accept. Then one side takes over and price expands quickly away from the range. Level 4 called that fast move the imbalance.",
        "A demand zone is the range, or base, just before a strong move up. A supply zone is the base just before a strong move down. The idea is that large participants cannot fill big orders at once without moving price, so they fill them quietly inside a range, and the expansion starts when they are done or when others notice.",
        "If part of those orders went unfilled, price may return to the base to fill them. That is why supply and demand traders wait for price to come back to the base rather than buying the breakout.",
      ),
      chart(
        "smc-l6-supply-demand",
        "A sideways base of small candles is followed by a strong rally. The base is boxed as a demand zone. Later price returns into the base and rallies again. Higher up, another base before a sharp fall is boxed as a supply zone.",
        "The base before the rally is demand; the base before the drop is supply. Price returns to the demand zone and rallies again.",
      ),
      {
        type: "definition",
        term: "Supply and demand zones",
        children:
          "A demand zone is the base before a strong rise; a supply zone is the base before a strong fall. Each is marked from the highest to the lowest price of the base candles.",
      },
    ],
  },
  {
    title: "Zones and order blocks",
    shortTitle: "Zones and order blocks",
    blocks: [
      prose(
        "A supply or demand zone is wider than an order block. It covers the whole base, which may be several candles, while an order block is one candle, usually the last opposing candle at the edge of that base. In that sense the order block is a refinement of the zone, just as Level 5 treated the order block as a refinement of the order flow.",
        "Use the same quality checks. The move away from the zone should be strong, leave a gap and break structure. The zone should be unmitigated. And the stronger the departure, the more likely unfilled orders were left behind.",
        "A zone also loses strength each time price returns to it. The first return uses some of the orders; later returns find fewer.",
      ),
      {
        type: "comparisonTable",
        caption: "Three zones of different widths",
        columns: ["Zone", "What it covers", "Width"],
        rows: [
          ["Supply or demand zone", "The whole base before the move", "Widest"],
          ["Order flow", "The last opposing leg before the move", "Medium"],
          ["Order block", "One candle at the edge of the move", "Narrowest"],
        ],
      },
    ],
  },
  {
    title: "The trend decides which zone wins",
    shortTitle: "Trend-aligned zones",
    blocks: [
      prose(
        "In any chart, supply and demand zones face each other. Price between them must eventually break one. The zone that agrees with the trend usually wins. In an uptrend, demand zones tend to hold, while supply zones may cause a short reaction and then break.",
        "This is the same idea as Level 4's filter for gaps and Level 5's rule to mark only order blocks with structure. A zone against the trend is a place for a pause, not a planned trade.",
        "Higher timeframes override lower ones. A one-hour supply zone in a short-term fall is a poor sell if the four-hour chart is bullish and price has just reacted from four-hour demand. Only a higher-timeframe change of character makes that supply worth selling.",
      ),
      {
        type: "keyPoint",
        title: "Choosing between facing zones",
        points: [
          "With-trend zones tend to hold; counter-trend zones tend to break.",
          "A higher-timeframe zone outranks a lower-timeframe one.",
          "The first return to a zone is the strongest.",
          "A strong departure with a gap marks a better zone.",
        ],
      },
    ],
  },
  {
    title: "Flips: when a zone breaks",
    shortTitle: "Flips",
    blocks: [
      prose(
        "When price reacts from a zone and then breaks through it, sentiment has changed. SMC calls this a flip. In a reversal flip, price in an uptrend is rejected from a higher-timeframe supply, falls to the last demand zone, bounces from it without making a new high, and then a body closes below that demand. The base the break started from becomes a supply flip zone.",
        "In a continuation flip, price breaks straight through an opposing zone in the direction of the trend. For example, in an uptrend, price drives through an unmitigated supply zone with a gap. The base that breakout started from becomes a demand flip zone, and the return to it is a buying opportunity.",
        "A valid flip has four parts: price reacted from a significant zone first, it then reacted from and broke the next zone, the break left a gap with a clear change of structure, and the flip zone is still unmitigated. Every reversal flip contains a change of character, but not every change of character is a flip; a flip needs the reaction and then the break.",
      ),
      chart(
        "smc-l6-flip",
        "An uptrend is rejected from a supply zone, falls to a demand zone, bounces without making a new high, then breaks below the demand with a gap. The base at the start of the break is boxed as a supply flip zone, and price later returns to it and falls.",
        "Rejected at supply, a weak bounce from demand, then a break with a gap: the base of the break becomes a supply flip zone.",
      ),
      {
        type: "example",
        title: "A continuation flip",
        children:
          "On EUR/USD four hours the trend is up. A one-hour supply zone at 1.0905 to 1.0918 sits above price. Instead of reversing there, price drives through it in two large candles, leaving a gap from 1.0912 to 1.0926. The base the breakout started from, 1.0884 to 1.0896, becomes a demand flip zone. Price later returns to 1.0893 and rallies.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price ranges for six candles between 1.2600 and 1.2620, then rallies hard to 1.2690. Where is the demand zone?",
        label: "Six-candle base, then a rally",
        answer: "1.2600 to 1.2620, the base before the rally.",
        shows: "Demand is the base before a strong rise.",
      },
      {
        prompt:
          "In a clear uptrend, price sits between a demand zone below and a supply zone above. Which is more likely to break?",
        label: "Facing zones in an uptrend",
        answer:
          "The supply zone, because it is against the trend. The demand zone is more likely to hold.",
        shows: "The trend decides which zone wins.",
      },
      {
        prompt:
          "Price falls through a demand zone without having reacted from it at all. Is that a reversal flip?",
        label: "Broke without a reaction",
        answer:
          "No. A reversal flip needs a reaction from the zone first, then the break.",
        shows: "No reaction, no flip.",
      },
    ],
    "On a four-hour chart, mark three demand and three supply zones. Note which agree with the trend, then follow each forward and record whether it held, broke, or flipped.",
  ),
  beforeMovingOn(
    [
      "I can explain balance, imbalance and the base before a move.",
      "I can mark supply and demand zones.",
      "I can compare zones, order flows and order blocks.",
      "I can explain why trend-aligned zones tend to win.",
      "I can describe reversal and continuation flips and their four parts.",
    ],
    "Supply and demand zones are the bases strong moves start from. With-trend zones tend to hold, the first return is the strongest, and a zone that reacts and then breaks becomes a flip zone the other way.",
    "Level 7 brings all the PD arrays together: drawing the dealing range, premium and discount, ranking the arrays, and the optimal trade entry zone. The Level 6 quiz checks this level first.",
  ),
];

const zoneMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn how supply and demand zones form from a base before an expansion, how they relate to order blocks, why trend-aligned zones win, and how flips work.",
  estimatedMinutes: 17,
  objectives: [
    "Mark supply and demand zones.",
    "Explain why trend-aligned zones tend to hold.",
    "Identify reversal and continuation flips.",
  ],
  position: 4,
  prerequisites: ["smc-rejection-blocks"],
  relatedLessonIds: ["smc-rejection-blocks", "smc-breaker-blocks"],
  seoDescription:
    "Supply and demand zones in Smart Money Concepts: the base before expansion, trend-aligned zones, and reversal and continuation flips.",
  seoTitle: "Supply and Demand Zones and Flips",
  slug: "smc-supply-and-demand-zones",
  title: "Supply and demand zones",
};

export const smcLevel6Lessons = [
  smcLesson(breakerMetadata, breakerSections),
  smcLesson(mitigationBlockMetadata, mitigationBlockSections),
  smcLesson(rejectionMetadata, rejectionSections),
  smcLesson(zoneMetadata, zoneSections),
];
