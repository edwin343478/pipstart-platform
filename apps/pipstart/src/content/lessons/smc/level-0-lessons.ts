// SMC-a: Smart Money Concepts Level 0 (Orientation and Honest Limits). Original PipStart text
// compiled from the approved master outline; no wording is taken from any video source.
import type {
  LessonDocument,
  LessonMetadata,
  LessonSection,
} from "../../lesson-content";
import { flattenSections } from "../../lesson-content";

const sources = [
  {
    title: "CFTC — Eight Things You Should Know Before Trading Forex",
    url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html",
  },
  {
    title: "SEC Investor Bulletin — Foreign Currency Exchange Trading",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/foreign",
  },
  {
    title: "CME Group — Technical Analysis",
    url: "https://www.cmegroup.com/education/courses/technical-analysis",
  },
] as const satisfies LessonMetadata["sources"];

const common = {
  affiliateDisclosureRequired: false,
  approved: true,
  author: "PipStart Curriculum Team",
  course: "smc-orientation",
  learningPath: "smc",
  level: "level-0",
  module: "smc-orientation-and-honest-limits",
  publishedDate: "2026-11-30",
  relatedTermSlugs: [],
  reviewer: "PipStart Course Owner",
  reviewDate: "2026-11-30",
  riskWarningRequired: true,
  sources: [...sources],
  status: "published",
} as const satisfies Partial<LessonMetadata>;

const riskNotice = {
  type: "riskNotice",
  children:
    "Smart Money Concepts describe how some traders read charts; they do not guarantee results. The charts in this lesson are illustrations, not real market data. Trading carries a risk of loss, and leverage can make losses larger. Practise on a demo account first.",
} as const;

// ---------- Lesson 1 ----------
const sections1: LessonSection[] = [
  {
    title: "Why this path starts with words, not setups",
    shortTitle: "Why this lesson",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "Smart Money Concepts (SMC) is a way of reading a price chart that has become popular with retail traders. It comes with its own vocabulary: break of structure, change of character, liquidity, order block, fair value gap, inducement. Before learning any rule, you need to know what each word refers to on a chart, and what it does not claim.",
          "This path teaches SMC as one set of chart-reading rules among many. Each word you learn here becomes a rule in a later level, with a clear test you can apply to a chart. If a word cannot be turned into something you can check, it is not useful yet.",
        ],
      },
      {
        type: "takeaway",
        title: "Key takeaway",
        children:
          "SMC is a vocabulary and a checklist for describing price. It is not a way to see what banks are doing, and it does not predict the future.",
      },
    ],
  },
  {
    title: "The core claim behind Smart Money Concepts",
    shortTitle: "The core claim",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "SMC starts from an observation about size. Banks, funds and other large participants trade amounts that cannot be filled at one price in one moment. To buy a large amount, they need many sellers; to sell, many buyers. The places where many orders are waiting are therefore important to them.",
          "Many retail traders place stop losses and entry orders in similar places: just beyond obvious highs and lows, beyond trendlines and beyond round numbers. SMC calls these clusters of resting orders liquidity, and suggests that price often travels to them before a larger move.",
        ],
      },
      {
        type: "definition",
        term: "Liquidity",
        children:
          "The orders resting at a price: stop losses of traders already in a position, take-profit orders, and pending orders of traders waiting to enter. Liquidity tends to gather just above clear highs and just below clear lows.",
      },
      {
        type: "warning",
        title: "An idea, not a fact",
        children:
          "The chart shows only price and time. Statements about what large participants intended are interpretations. This path uses them as a way to organise the chart, never as proof.",
      },
    ],
  },
  {
    title: "The four building blocks",
    shortTitle: "Building blocks",
    blocks: [
      {
        type: "keyPoint",
        title: "Almost every SMC rule combines four ideas",
        points: [
          "Market structure: which way price is trending, and when that changes.",
          "Liquidity: where orders are likely resting, and when they are taken.",
          "Order blocks: the zone a strong move started from.",
          "Fair value gaps: the imbalance a strong move leaves behind.",
        ],
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "Later levels add tools built on these four: inducement, premium and discount, dealing ranges, and entry models. Each of them is a refinement, not a new idea.",
        ],
      },
    ],
  },
  {
    title: "A short dictionary of SMC terms",
    shortTitle: "Dictionary",
    blocks: [
      {
        type: "comparisonTable",
        caption:
          "SMC terms, their closest classic idea, and what this path means by them",
        columns: ["SMC term", "Closest classic idea", "Meaning in this path"],
        rows: [
          [
            "Break of structure (BOS)",
            "Breakout in the trend direction",
            "A candle body closes beyond the last swing high (uptrend) or swing low (downtrend).",
          ],
          [
            "Change of character (CHoCH)",
            "Trend break",
            "A candle body closes beyond the swing that produced the last break, against the trend.",
          ],
          [
            "Liquidity",
            "Stops beyond support or resistance",
            "Resting orders above highs (buy-side) and below lows (sell-side).",
          ],
          [
            "Sweep",
            "False breakout",
            "Price trades through a level and closes back inside it.",
          ],
          [
            "Order block",
            "Supply or demand zone",
            "The last opposite candle before a strong move that left a gap and broke structure.",
          ],
          [
            "Fair value gap",
            "Gap or imbalance",
            "A three-candle pattern where the first and third candles do not overlap.",
          ],
          [
            "Inducement",
            "Trap",
            "Liquidity resting beyond the latest valid pullback, which price often takes first.",
          ],
        ],
      },
    ],
  },
  {
    title: "Where the vocabulary comes from",
    shortTitle: "Origins",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "Most SMC terms grew out of online trading communities over the last decade and spread through videos and forums. Different teachers use the same word in slightly different ways. For example, some accept a wick beyond a high as a break of structure, and others accept only a candle body close.",
          "Where sources disagree, this path chooses one rule and says so. The house rules are listed in the last section of this lesson so you can find them again.",
        ],
      },
      {
        type: "example",
        title: "Same word, different rules",
        children:
          "Two traders look at the same candle on EUR/USD. Its wick reaches above the previous high, but the body closes below it. A trader who accepts wicks calls it a break of structure; a trader who requires a close calls it a sweep. Their next decisions are opposite. A rule written down in advance removes this ambiguity.",
      },
    ],
  },
  {
    title: "What SMC can and cannot do",
    shortTitle: "Limits",
    blocks: [
      {
        type: "keyPoint",
        title: "SMC can help you…",
        points: [
          "Describe trend and changes of trend with consistent rules.",
          "Mark zones and levels before price reaches them, instead of reacting late.",
          "Plan where a trade idea is wrong, which gives a logical stop.",
          "Compare setups with a checklist instead of a feeling.",
        ],
      },
      {
        type: "keyPoint",
        title: "SMC cannot…",
        points: [
          "Tell you what any bank or fund is actually doing.",
          "Guarantee that a zone will hold or a level will break.",
          "Remove losing trades; every rule in this path loses some of the time.",
          "Replace risk management, which decides whether losses are survivable.",
        ],
      },
    ],
  },
  {
    title: "The house rules used in this path",
    shortTitle: "House rules",
    blocks: [
      {
        type: "keyPoint",
        title: "When sources disagree, this path uses these rules",
        points: [
          "A break of structure or change of character needs a full candle body close beyond the level. A wick alone is a sweep.",
          "A pullback is spotted when a candle trades beyond the previous candle's low (in an uptrend) or high (in a downtrend), and counts for structure when it retraces about 38.2% or more of the leg.",
          "Major structure is the swing structure of your trading timeframe; minor structure is the swings inside it.",
          "A valid order block left a fair value gap, led to a break of structure, and has not been revisited.",
          "A limit order at a zone is an aggressive entry; waiting for a lower-timeframe reversal is a conservative entry. Both are taught.",
        ],
      },
      riskNotice,
    ],
  },
  {
    title: "Practice and answers",
    shortTitle: "Practice",
    blocks: [
      {
        type: "exercise",
        prompt: "In your own words, what does SMC mean by liquidity?",
      },
      {
        type: "exercise",
        prompt:
          "A wick trades above the previous high and the body closes below it. Under this path's rules, is that a break of structure?",
      },
      {
        type: "exercise",
        prompt: "Name one thing SMC cannot do for a trader.",
      },
      {
        type: "comparisonTable",
        caption: "Check your answers after trying them",
        columns: ["Question", "Worked answer", "What it shows"],
        rows: [
          [
            "What liquidity means",
            "The resting orders, such as stop losses and pending entries, that gather just beyond obvious highs and lows.",
            "Liquidity is about orders, not the money in an account.",
          ],
          [
            "Wick above, body below",
            "No. Without a body close beyond the high it is a sweep, not a break of structure.",
            "This path confirms a break only with a full body close.",
          ],
          [
            "One limit of SMC",
            "For example: it cannot show what banks are doing, guarantee a zone holds, or remove losing trades.",
            "SMC organises the chart; it does not predict it.",
          ],
        ],
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "If an answer differed from yours, go back to the section it came from and try the question again before reading on. Saying the rule aloud, as if explaining it to someone else, is a good test that it has stuck.",
        ],
      },
    ],
  },
  {
    title: "Before moving on",
    shortTitle: "Final check",
    blocks: [
      {
        type: "keyPoint",
        checklist: true,
        title: "Explain these in your own words",
        points: [
          "I can explain the core claim of SMC without saying it shows what banks are doing.",
          "I can name the four building blocks and what each one describes.",
          "I can define liquidity, a sweep, an order block and a fair value gap in one sentence each.",
          "I can explain why this path needs a full body close for a break of structure.",
          "I can name the aggressive and the conservative entry this path teaches.",
        ],
      },
      {
        type: "takeaway",
        children:
          "SMC gives names to what price does around resting orders. This path turns each name into a rule you can check, and writes the rule down where sources disagree.",
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "Next, How price really moves looks inside a candle at the orders behind it, so that liquidity and order blocks make sense as mechanics rather than labels.",
        ],
      },
    ],
  },
];

const metadata1: LessonMetadata = {
  ...common,
  description:
    "Learn what Smart Money Concepts claim, the vocabulary they use, and the house rules this path follows.",
  estimatedMinutes: 14,
  objectives: [
    "Explain the core claim of Smart Money Concepts in plain language.",
    "Define the main SMC terms and their classic equivalents.",
    "State the house rules this path uses where sources disagree.",
  ],
  position: 1,
  prerequisites: [],
  relatedLessonIds: ["smc-how-price-really-moves"],
  seoDescription:
    "What Smart Money Concepts claim, the vocabulary they use and the limits of the method, explained in plain language.",
  seoTitle: "What Smart Money Concepts Claim",
  slug: "smc-what-smart-money-concepts-claim",
  title: "What Smart Money Concepts claim, and the language they use",
};

// ---------- Lesson 2 ----------
const sections2: LessonSection[] = [
  {
    title: "Why look inside a candle",
    shortTitle: "Why this lesson",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "Every SMC idea assumes something about orders: that they rest at certain prices, that large orders take time to fill, and that price moves when one side runs out. This lesson shows the simple mechanics behind those assumptions, so that later rules make sense instead of sounding like magic.",
        ],
      },
    ],
  },
  {
    title: "Bids, asks and the order book",
    shortTitle: "Order book",
    blocks: [
      {
        type: "definition",
        term: "Bid and ask",
        children:
          "The bid is the highest price a buyer is currently willing to pay; the ask is the lowest price a seller is willing to accept. The list of all waiting buy and sell orders at each price is the order book.",
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "Orders that wait at a price are passive (limit orders). Orders that trade immediately at the best available price are aggressive (market orders). A trade happens only when an aggressive order meets a passive one: for every buyer there is a seller.",
        ],
      },
      {
        type: "diagram",
        src: "/images/lessons/smc/smc-order-book.svg",
        alt: "An illustrative order book: resting sell orders of 5, 12 and 30 lots at 1.1006, 1.1007 and 1.1008, and resting buy orders below. Beside it, a candle with open 1.1005, high 1.1008, low 1.1001 and close 1.1003.",
        caption:
          "An aggressive buy consumes resting sell orders level by level, which lifts price. Later selling hits the bids, so the candle closes below its open with an upper wick.",
        width: 1520,
        height: 680,
      },
    ],
  },
  {
    title: "How a candle is built",
    shortTitle: "Building a candle",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "A new candle opens at the price where the last one closed. In the illustration, a buyer arrives wanting 20 lots at once. There are only 5 lots for sale at 1.1006, so those fill and price moves to the next level. Then 12 lots fill at 1.1007, and the last 3 fill at 1.1008. Price has risen three levels because sellers at each price ran out.",
          "Later in the same period, larger sell orders arrive and hit the waiting buy orders, pushing price down to 1.1001. When the period ends at 1.1003, the candle records only four numbers: open, high, low and close. Everything in between is summarised.",
        ],
      },
      {
        type: "takeaway",
        title: "Key takeaway",
        children:
          "Price moves when aggressive orders use up the passive orders at one price. A wick shows a price that traded but was not accepted at the close.",
      },
    ],
  },
  {
    title: "Why large orders are filled slowly",
    shortTitle: "Large orders",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "A participant who needs to buy a very large amount faces a problem: if they buy everything at once, they use up every seller at each level and push price far against themselves. Their average price becomes much worse than the price they saw.",
          "The common answer is to fill gradually, often while price moves sideways and enough sellers are available. A sideways range followed by a sharp move away is therefore a place SMC watches: some orders may have been left unfilled there, and price may react if it returns.",
        ],
      },
      {
        type: "example",
        title: "Slippage on a small scale",
        children:
          "You place a market order to buy 3 lots while only 1 lot is offered at the best price. Your order fills partly at that price and partly at the next levels. The difference between the price you saw and your average fill is slippage. Large participants face the same effect at a much bigger size.",
      },
    ],
  },
  {
    title: "Where stops and entries gather",
    shortTitle: "Resting orders",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "Traders who bought often put their stop loss just below a recent low, and traders who sold put theirs just above a recent high. Breakout traders place buy orders above highs and sell orders below lows. These habits create clusters of orders in predictable places.",
        ],
      },
      {
        type: "keyPoint",
        title: "Orders resting above a clear high",
        points: [
          "Stop losses of traders who are short (a stop on a short position is a buy order).",
          "Take-profit orders of traders who are long.",
          "Pending buy orders of breakout traders.",
        ],
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "Below a clear low the picture is the mirror image. This is why SMC treats obvious highs and lows as liquidity, and why later levels study what price does when it reaches them.",
        ],
      },
    ],
  },
  {
    title: "Balance and imbalance",
    shortTitle: "Balance",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "When buyers and sellers agree on value, price moves sideways and many trades happen in a narrow range. When one side becomes much stronger, price moves quickly through levels where few trades happen. A sharp move like this can leave a visible gap between candles, which SMC calls a fair value gap.",
          "Markets tend to alternate: ranges (balance), expansion (imbalance), and new ranges. Much of SMC is about locating the range a move came from and the gap it left behind.",
        ],
      },
    ],
  },
  {
    title: "Limits of the order-book picture",
    shortTitle: "Limits",
    blocks: [
      {
        type: "warning",
        title: "A simplified model",
        children:
          "Spot Forex is traded across many banks and platforms, so there is no single central order book a retail trader can see. The illustration is a teaching model. Use it to understand why price moves, not as a picture of any real market at any moment.",
      },
      riskNotice,
    ],
  },
  {
    title: "Practice and answers",
    shortTitle: "Practice",
    blocks: [
      {
        type: "exercise",
        prompt:
          "Asks of 4, 6 and 20 lots rest at three rising prices. An aggressive buyer takes 12 lots. At which level does the buying stop?",
      },
      {
        type: "exercise",
        prompt:
          "Why might a large participant prefer to buy during a sideways range?",
      },
      {
        type: "exercise",
        prompt: "What does an upper wick on a candle tell you?",
      },
      {
        type: "comparisonTable",
        caption: "Check your answers after trying them",
        columns: ["Question", "Worked answer", "What it shows"],
        rows: [
          [
            "Where the buying stops",
            "At the third level: 4 and 6 lots fill at the first two prices, and the last 2 lots fill at the third price.",
            "Price rises when the resting orders at each level run out.",
          ],
          [
            "Buying in a range",
            "Enough sellers are available there, so the orders can fill without pushing price far against them.",
            "Ranges are where large orders can fill without moving price far.",
          ],
          [
            "An upper wick",
            "Price traded at those higher levels during the period but closed below them; the higher prices were not accepted at the close.",
            "A wick marks prices that traded but were not accepted at the close.",
          ],
        ],
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "If an answer differed from yours, go back to the section it came from and try the question again before reading on. Saying the rule aloud, as if explaining it to someone else, is a good test that it has stuck.",
        ],
      },
    ],
  },
  {
    title: "Before moving on",
    shortTitle: "Final check",
    blocks: [
      {
        type: "keyPoint",
        checklist: true,
        title: "Explain these in your own words",
        points: [
          "I can explain bids, asks, passive orders and aggressive orders.",
          "I can describe how an aggressive order moves price level by level.",
          "I can explain what a candle's open, high, low and close record, and what a wick shows.",
          "I can explain why large orders are often filled gradually.",
          "I can name where stop losses and breakout orders tend to gather.",
        ],
      },
      {
        type: "takeaway",
        children:
          "Price moves when aggressive orders use up the resting orders at a price. SMC's zones are places where orders are thought to rest, or to have been left unfilled.",
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "Next, Risks, myths and a map of the path shows how structure, liquidity, order blocks and fair value gaps fit together on one chart.",
        ],
      },
    ],
  },
];

const metadata2: LessonMetadata = {
  ...common,
  description:
    "See how bids, asks and the order book build every candle, and why large orders and resting stops matter to SMC.",
  estimatedMinutes: 15,
  objectives: [
    "Explain bids, asks, passive and aggressive orders.",
    "Describe how an order book produces a candle's open, high, low and close.",
    "Explain why large orders fill gradually and where stops tend to gather.",
  ],
  position: 2,
  prerequisites: ["smc-what-smart-money-concepts-claim"],
  relatedLessonIds: [
    "smc-what-smart-money-concepts-claim",
    "smc-risks-myths-and-path-map",
  ],
  seoDescription:
    "How bids, asks and resting orders build every candle, and why that matters for Smart Money Concepts.",
  seoTitle: "How Price Really Moves: Orders and Candles",
  slug: "smc-how-price-really-moves",
  title: "How price really moves: orders, auctions and candles",
};

// ---------- Lesson 3 ----------
const sections3: LessonSection[] = [
  {
    title: "Why a map comes before the details",
    shortTitle: "Why this lesson",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "The next ten levels each go deep into one idea. Before that, it helps to see how the ideas fit together, so that each new rule has a place to land. This lesson gives you that map, using simplified charts, and ends with the myths and risks to keep in mind throughout.",
        ],
      },
      {
        type: "keyPoint",
        title: "The four building blocks",
        points: [
          "Market structure: which way price is trending, and when that changes.",
          "Liquidity: where orders are likely resting, and when they are taken.",
          "Order blocks: the zone a strong move started from.",
          "Fair value gaps: the imbalance a strong move leaves behind.",
        ],
      },
    ],
  },
  {
    title: "Market structure: BOS and CHoCH",
    shortTitle: "Structure",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "In an uptrend price makes higher highs and higher lows. Each time a candle body closes above the previous high, the trend has continued: this is a break of structure (BOS). The first time a body closes below the low that produced the latest high, the pattern has broken against the trend: this is a change of character (CHoCH).",
        ],
      },
      {
        type: "diagram",
        src: "/images/lessons/smc/smc-structure.svg",
        alt: "Illustrative chart: higher highs and higher lows, a break of structure above the previous high, then a lower high and a change of character below the last higher low.",
        caption:
          "Higher highs and higher lows, a BOS that confirms the trend, then a lower high and a CHoCH below the last higher low.",
        width: 1520,
        height: 680,
      },
      {
        type: "takeaway",
        title: "Key takeaway",
        children:
          "A wick beyond a high or low is not a break. Only a candle body closing beyond the level confirms it.",
      },
    ],
  },
  {
    title: "Liquidity and the sweep",
    shortTitle: "Liquidity",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "Two or more highs at almost the same price are an obvious place for stop losses and breakout orders, so the area just above them holds buy-side liquidity. Equal lows hold sell-side liquidity in the same way. A sweep happens when price trades through that level, triggers the resting orders, and then closes back inside the range. A close beyond the level is a breakout instead.",
        ],
      },
      {
        type: "diagram",
        src: "/images/lessons/smc/smc-liquidity.svg",
        alt: "Illustrative chart: equal highs marked as buy-side liquidity; a candle wicks above them and closes back below, then price falls.",
        caption:
          "Equal highs collect resting buy stops. The sweep candle trades above them and closes back below, and price moves away.",
        width: 1520,
        height: 680,
      },
      {
        type: "warning",
        title: "A sweep alone is not an entry",
        children:
          "Many sweeps are followed by a real breakout. Wait for structure to confirm, usually a change of character on your entry timeframe, before treating a sweep as a reversal.",
      },
    ],
  },
  {
    title: "Order blocks",
    shortTitle: "Order blocks",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "A bullish order block is the last down candle before a strong move up; a bearish order block is the last up candle before a strong move down. Large orders may have been filled there and some may remain, so price often reacts when it returns to that candle.",
        ],
      },
      {
        type: "diagram",
        src: "/images/lessons/smc/smc-order-block.svg",
        alt: "Illustrative chart: the last bearish candle before a strong rally is boxed as an order block; the rally breaks structure and price later returns to the box.",
        caption:
          "The last down candle before the impulse becomes the order block. The impulse breaks structure; the later return to the block is where buyers step in again.",
        width: 1520,
        height: 680,
      },
      {
        type: "keyPoint",
        title: "A valid order block, as this path teaches it",
        points: [
          "The move away from it left a fair value gap.",
          "The move away from it broke structure.",
          "Price has not returned to it yet: it is unmitigated.",
          "A plus: the candle first swept nearby liquidity.",
        ],
      },
    ],
  },
  {
    title: "Fair value gaps",
    shortTitle: "Fair value gaps",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "A fair value gap is a three-candle pattern. In a bullish gap the middle candle moves up so fast that the high of the first candle and the low of the third candle do not overlap. That range was barely traded, and price often returns to fill part or all of it.",
        ],
      },
      {
        type: "formula",
        expression: "Bullish gap: candle 3 low > candle 1 high",
        explanation:
          "The zone runs from candle 1 high to candle 3 low. A bearish gap is the mirror image: candle 3 high is below candle 1 low.",
      },
      {
        type: "diagram",
        src: "/images/lessons/smc/smc-fvg.svg",
        alt: "Illustrative chart: a large up candle leaves a gap between the first candle high and the third candle low; price later returns into the shaded zone.",
        caption:
          "The shaded zone between candle 1 high and candle 3 low is the gap. Price returns into it before the next leg up.",
        width: 1520,
        height: 680,
      },
      {
        type: "example",
        title: "Measuring a gap",
        children:
          "On EUR/USD, candle 1 has a high of 1.0850 and candle 3 a low of 1.0868. The gap runs from 1.0850 to 1.0868, an 18-pip zone. A trader using gaps would watch for price to return into that zone and react before considering a buy.",
      },
    ],
  },
  {
    title: "Myths about Smart Money Concepts",
    shortTitle: "Myths and risks",
    blocks: [
      {
        type: "keyPoint",
        title: "Common claims this path does not make",
        points: [
          "That SMC shows what banks are actually doing. The chart only shows price; the rest is interpretation.",
          "That a pattern guarantees a result. Every rule in this path loses some of the time.",
          "That more confluence always means a better trade. Too many rules can hide the one that matters.",
          "That a high risk to reward makes losses unimportant. A run of losses still has to be survivable.",
        ],
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "Each level ends with practice on past charts. Treat every rule as an idea to test on a demo account, record the results, and only then decide whether it suits you.",
        ],
      },
      riskNotice,
    ],
  },
  {
    title: "Putting it together: one complete plan",
    shortTitle: "Worked example",
    blocks: [
      {
        type: "section",
        title: "",
        paragraphs: [
          "The building blocks are most useful in sequence. The example below is bearish; the same steps work in reverse for a buy.",
        ],
      },
      {
        type: "diagram",
        src: "/images/lessons/smc/smc-full-example.svg",
        alt: "Illustrative chart: equal highs are swept, price closes below the change-of-character level, then returns to a bearish order block; entry, stop and target are marked.",
        caption:
          "Sweep of equal highs, change of character, return to the bearish order block, entry with the stop above the sweep high and the target at lower liquidity.",
        width: 1520,
        height: 680,
      },
      {
        type: "keyPoint",
        title: "The five steps, in order",
        points: [
          "Step 1: Mark liquidity: the equal highs where buy stops are resting.",
          "Step 2: Wait for the sweep: a candle trades above them and closes back below.",
          "Step 3: Confirm with structure: a body closes below the last swing low (the CHoCH level).",
          "Step 4: Find the zone: the last up candle before the drop is the bearish order block.",
          "Step 5: Plan the trade: sell on the return to the block, stop above the sweep high, target the next sell-side liquidity.",
        ],
      },
      {
        type: "example",
        title: "The numbers",
        children:
          "Entry 66.5, stop 77.5, target 38.0 (chart units). Risk is 77.5 − 66.5 = 11.0; reward is 66.5 − 38.0 = 28.5; 28.5 ÷ 11.0 ≈ 2.6, so risk to reward is about 1 : 2.6.",
      },
    ],
  },
  {
    title: "Practice and answers",
    shortTitle: "Practice",
    blocks: [
      {
        type: "exercise",
        prompt:
          "In the structure chart, why is the first close below the last higher low a CHoCH and not a BOS?",
      },
      {
        type: "exercise",
        prompt:
          "In the liquidity chart, what would turn the sweep into a breakout?",
      },
      {
        type: "exercise",
        prompt:
          "Candle 1 high is 1.2710 and candle 3 low is 1.2724. Is there a bullish gap, and how wide is it?",
      },
      {
        type: "comparisonTable",
        caption: "Check your answers after trying them",
        columns: ["Question", "Worked answer", "What it shows"],
        rows: [
          [
            "CHoCH or BOS",
            "It breaks against the uptrend, so it signals a possible change of direction; a BOS breaks in the trend direction.",
            "The direction of the break, relative to the trend, decides its name.",
          ],
          [
            "Sweep or breakout",
            "A candle body would have to close above the equal highs and price keep holding above them.",
            "Acceptance beyond a level separates a breakout from a sweep.",
          ],
          [
            "Measuring the gap",
            "Yes: 1.2724 is above 1.2710, so the gap runs from 1.2710 to 1.2724, a 14-pip zone.",
            "A gap is measured from candle 1 high to candle 3 low.",
          ],
        ],
      },
      {
        type: "section",
        title: "",
        paragraphs: [
          "If an answer differed from yours, go back to the section it came from and try the question again before reading on. Saying the rule aloud, as if explaining it to someone else, is a good test that it has stuck.",
        ],
      },
    ],
  },
  {
    title: "Before moving on",
    shortTitle: "Final check",
    blocks: [
      {
        type: "keyPoint",
        title: "Explain these in your own words",
        checklist: true,
        points: [
          "I can name the four building blocks and what each describes.",
          "I can explain why a body close, not a wick, confirms a break.",
          "I can tell a sweep from a breakout.",
          "I can list the conditions for a valid order block and measure a fair value gap.",
          "I can name two myths about SMC and why testing comes first.",
        ],
      },
      {
        type: "keyPoint",
        title: "Where the path goes next",
        points: [
          "Levels 1–2: structure, valid pullbacks and inducement.",
          "Levels 3–6: liquidity, fair value gaps, order blocks and other zones.",
          "Levels 7–8: premium and discount, bias and top-down analysis.",
          "Levels 9–10: entry models, risk, a written plan and testing.",
        ],
      },
      {
        type: "takeaway",
        title: "Key takeaway",
        children:
          "SMC is a vocabulary and a checklist, not a prediction. The rest of the path turns each word into a rule you can test.",
      },
    ],
  },
];

const metadata3: LessonMetadata = {
  ...common,
  description:
    "See how structure, liquidity, order blocks and fair value gaps fit together, and which myths and risks to keep in mind.",
  estimatedMinutes: 14,
  objectives: [
    "Name the four building blocks of Smart Money Concepts and what each one describes.",
    "Explain why a body close, not a wick, confirms a break of structure.",
    "Recognise common myths about Smart Money Concepts and why testing comes before real money.",
  ],
  position: 3,
  prerequisites: ["smc-how-price-really-moves"],
  relatedLessonIds: ["smc-how-price-really-moves"],
  seoDescription:
    "A map of the Smart Money Concepts path: structure, liquidity, order blocks and fair value gaps, with the myths and risks.",
  seoTitle: "SMC Risks, Myths and a Map of the Path",
  slug: "smc-risks-myths-and-path-map",
  title: "Risks, myths and a map of the path",
};

const lesson = (
  metadata: LessonMetadata,
  sections: LessonSection[],
): LessonDocument => ({
  blocks: flattenSections(sections),
  metadata,
  sections,
});

export const smcLevel0Lessons: LessonDocument[] = [
  lesson(metadata1, sections1),
  lesson(metadata2, sections2),
  lesson(metadata3, sections3),
];
