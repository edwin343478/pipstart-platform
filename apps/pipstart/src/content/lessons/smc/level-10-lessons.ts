// SMC-j: Smart Money Concepts Level 10 (Risk, trade management, plan and testing). Original
// PipStart text compiled from the approved master outline; no wording is taken from any video
// source.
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
  "level-10",
  "smc-risk-and-plan",
  "smc-managing-and-testing",
);

// ---------- Lesson 1: stop placement and position size ----------
const stopSections: LessonSection[] = [
  {
    title: "The stop marks where the idea is wrong",
    shortTitle: "Invalidation",
    blocks: [
      prose(
        "A stop loss is not a guess at how far price might wander against you. It sits at the price where the reason for the trade no longer holds. For a buy from a bullish zone, that is just beyond the zone, or beyond the swing low the zone protects: if price closes past it, the zone has failed and the idea is wrong.",
        "Put the stop a few pips beyond that level, not exactly on it. The spread widens at times, and price often trades a little beyond an obvious level before turning. The buffer should be small and the same every time, so that it does not quietly grow trade by trade.",
        "Once the trade is open, the stop can move towards profit but never further away. Widening a stop because price is close to it turns a planned small loss into an unplanned large one.",
      ),
      {
        type: "definition",
        term: "Invalidation",
        children:
          "The price at which the reason for a trade no longer holds. The stop goes a small, fixed buffer beyond it.",
      },
    ],
  },
  {
    title: "Tight and conservative stops",
    shortTitle: "Stop choices",
    blocks: [
      prose(
        "Level 9 showed several places a stop can go. A tight stop sits just beyond the entry zone or the sweep wick. It gives the largest reward for the risk, but price often sweeps a little deeper before turning and takes it. A conservative stop sits beyond the range's strong low. It gives a smaller reward for the risk, but it survives the second sweep and is only hit when the range itself fails.",
        "Neither is right in every case. What matters is that the choice comes from your plan, not from the moment. Many traders use the conservative stop with the sweep models, where deeper sweeps are common, and the tight stop with refined lower-timeframe entries, where the zone is small and well defined.",
        "Whichever you use, the stop decides the position size. A wider stop means a smaller position, so the money at risk stays the same.",
      ),
      chart(
        "smc-l10-stops",
        "A bullish entry inside a zone near the bottom of a range, with three stop levels marked below it: a tight stop just under the zone, a stop under the sweep wick, and a conservative stop under the range low. Each is labelled with the reward for risk it gives to the same target at the range high.",
        "The tighter the stop, the larger the reward for the risk, and the more often a deeper sweep takes it. The stop under the range low is hit only if the range fails.",
      ),
      {
        type: "comparisonTable",
        caption: "Where the stop can go, for a buy",
        columns: ["Stop", "Reward for risk", "Main risk"],
        rows: [
          [
            "Just beyond the entry zone",
            "Highest",
            "A deeper sweep stops you out",
          ],
          [
            "Just beyond the sweep wick",
            "High",
            "A second sweep stops you out",
          ],
          [
            "Beyond the range's strong low",
            "Lower",
            "Smaller reward; hit only if the range fails",
          ],
        ],
      },
    ],
  },
  {
    title: "Position size from the stop",
    shortTitle: "Position size",
    blocks: [
      prose(
        "Decide first how much of the account you will risk on one trade, as a percentage. While you are learning, this path suggests 1% or less. Then the stop distance decides the position size, so that a stop-out always costs the same fraction of the account, whether the stop is 10 pips or 40.",
        "This is what makes the reward-for-risk numbers in this path real. A trade that makes 3R makes three times the planned risk only if the risk was the same on every trade. Sizing by feel, larger when confident and smaller after a loss, breaks that link and makes the record impossible to judge.",
        "Check the pip value for the pair and your account currency before sizing; it differs between pairs. Most platforms and many online calculators show it.",
      ),
      {
        type: "formula",
        expression:
          "Position size = (account balance × risk %) ÷ (stop distance in pips × pip value per unit of size)",
        explanation:
          "A 5,000 account risking 1% has 50 to risk. With a 25-pip stop and a pip value of 10 per standard lot, 50 ÷ (25 × 10) = 0.2 standard lots. If the stop were 50 pips, the size would halve to 0.1 lots and the risk would still be 50.",
      },
    ],
  },
  {
    title: "Moving the stop",
    shortTitle: "Moving it",
    blocks: [
      prose(
        "Moving the stop to the entry price, called breakeven, removes the risk from a trade but also gives price less room. Move it too early and normal pullbacks will close many trades that would have reached the target. A rule helps: move to breakeven only after price has made a new break of structure in your favour, or has reached a set point such as 2R.",
        "Trailing goes a step further. After each new break of structure in your favour, move the stop to just beyond the new higher low for a buy, or lower high for a sell. The stop follows the structure, so it is hit only when structure turns.",
        "Write the rule into your plan and apply it the same way every time. Managing a trade by feel produces the same problem as sizing by feel: results that cannot be compared.",
      ),
      {
        type: "example",
        title: "Trailing a buy on GBP/USD",
        children:
          "A buy at 1.2650 has its stop at 1.2622. Price rallies, pulls back to 1.2668 and then closes above the previous high at 1.2690: a new break of structure. The stop moves to 1.2664, just below the 1.2668 higher low, and the trade can no longer lose. After the next break of structure, from a higher low at 1.2702, it moves to 1.2698.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Price is a few pips from your stop and you are tempted to move it further away. What does the rule say?",
        label: "Widening the stop",
        answer:
          "Do not. A stop can move towards profit, never further away; widening it turns a planned loss into a larger, unplanned one.",
        shows: "The stop is set at invalidation and left there.",
      },
      {
        prompt:
          "A 10,000 account risks 1% on a trade with a 40-pip stop and a pip value of 10 per standard lot. What size is the position?",
        label: "Sizing a trade",
        answer: "100 ÷ (40 × 10) = 0.25 standard lots.",
        shows: "The stop distance decides the size.",
      },
      {
        prompt:
          "Your sweep entries are often stopped by a second, deeper sweep before price turns. What could you change?",
        label: "Repeated stop-outs",
        answer:
          "Use the conservative stop beyond the range's strong low for those set-ups, with a smaller position to keep the risk the same.",
        shows: "The stop choice should fit the model.",
      },
    ],
    "Take your last ten trades or practice set-ups. For each, mark where the idea was wrong, the stop you used, the stop under the range low, and the position size each would have needed at 1% risk.",
  ),
  beforeMovingOn(
    [
      "I can place a stop at invalidation with a small fixed buffer.",
      "I can compare tight and conservative stops.",
      "I can calculate a position size from the risk and the stop.",
      "I can give a rule for moving to breakeven.",
      "I can trail a stop behind structure.",
    ],
    "The stop goes just beyond where the idea is wrong, and the position size comes from it, so every loss costs the same fraction of the account. Move the stop only towards profit, and only by a written rule.",
    "Next, Targets and reward for risk covers where to take profit and how reward for risk sets the win rate you need.",
  ),
];

const stopMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to place the stop at invalidation, choose between tight and conservative stops, size the position from the stop, and move the stop by rule.",
  estimatedMinutes: 16,
  objectives: [
    "Place a stop at invalidation.",
    "Calculate a position size from a fixed percentage risk.",
    "Move a stop to breakeven or trail it by rule.",
  ],
  position: 1,
  prerequisites: ["smc-confirmation-and-filters"],
  relatedLessonIds: ["smc-targets-and-reward"],
  seoDescription:
    "Stop placement in Smart Money Concepts: invalidation, tight vs conservative stops, position sizing and trailing stops.",
  seoTitle: "Stop Placement and Position Size",
  slug: "smc-stop-placement",
  title: "Stop placement and position size",
};

// ---------- Lesson 2: targets and reward for risk ----------
const targetSections: LessonSection[] = [
  {
    title: "Targets at liquidity",
    shortTitle: "Targets",
    blocks: [
      prose(
        "Targets in this path come from the same place as everything else: liquidity. The first target of a trade is the external liquidity of the range it was taken in, the range high for a buy or the range low for a sell. That is where the idea is complete, and where the orders that price was drawn towards are resting.",
        "Beyond that sits the next draw on the higher timeframe: an old high, equal highs, or an unfilled gap. It can be a second target, but it belongs to a larger move that may or may not happen.",
        "Set the target where those orders rest, or just before them. Price often turns a few pips short of an obvious level, because the orders there are being filled.",
      ),
      chart(
        "smc-l10-targets",
        "A bullish trade inside a range. The entry and stop are near the range low. The first target is at the range high, marked as external liquidity, with half the position closed there. A second target is marked higher, at equal highs on the higher timeframe, with the rest of the position.",
        "The first target is the range's external liquidity. A second target, for part of the position, is the next higher-timeframe draw.",
      ),
    ],
  },
  {
    title: "Reward for risk and the win rate you need",
    shortTitle: "Reward for risk",
    blocks: [
      prose(
        "Reward for risk, written as R, compares what a trade can make with what it can lose. A trade risking 20 pips for a 60-pip target is a 3R trade. The higher the R, the fewer trades need to win for the method to break even.",
        "The formula below gives the break-even win rate before costs. At 1R you must win half your trades; at 3R, only a quarter. Spreads and commissions push the real figure a little higher, which is one reason this path sets a minimum of 2R.",
        "A high R is not free. Larger targets are reached less often, so the win rate falls as R rises. What matters is the combination, which lesson 5 measures as expectancy.",
      ),
      {
        type: "formula",
        expression: "Break-even win rate = 1 ÷ (1 + R)",
        explanation:
          "At 2R: 1 ÷ 3 ≈ 33%. At 3R: 1 ÷ 4 = 25%. At 5R: 1 ÷ 6 ≈ 17%. Costs are ignored here, so the real break-even point is slightly higher.",
      },
      {
        type: "comparisonTable",
        caption: "Break-even win rates before costs",
        columns: [
          "Reward for risk",
          "Break-even win rate",
          "Wins needed in 12 trades",
        ],
        rows: [
          ["1R", "50%", "6"],
          ["2R", "33%", "4"],
          ["3R", "25%", "3"],
          ["5R", "17%", "2"],
        ],
      },
    ],
  },
  {
    title: "Taking partial profits",
    shortTitle: "Partials",
    blocks: [
      prose(
        "Some traders close part of the position at a first target and leave the rest for a second. A common version closes half at the range's external liquidity or at 2R, moves the stop to breakeven, and lets the rest run to the next higher-timeframe draw.",
        "Partials lower the stress of a trade and lock in some profit, but they also cut the gain from the trades that reach the full target. Whether they help depends on your results. A journal of at least a few dozen trades will show whether the second half usually reaches its target or usually comes back to breakeven.",
        "As with stops, decide the rule before the trade, write it into your plan, and apply it every time.",
      ),
      {
        type: "keyPoint",
        title: "A partial-profit rule, written in advance",
        points: [
          "Close half at the first target: external liquidity or 2R.",
          "Move the stop on the rest to breakeven.",
          "Hold the rest for the next higher-timeframe draw.",
          "Close the rest if structure turns against it.",
        ],
      },
    ],
  },
  {
    title: "When extending a target is acceptable",
    shortTitle: "Extending",
    blocks: [
      prose(
        "Level 9 set a firm rule: the first logical target must give at least 2R, and a target is never pushed further away just to reach that minimum. That rule decides whether to take the trade. Extending a target is a different question: whether part of a trade that already qualified may be held beyond its first target.",
        "It can be reasonable when the conditions are strong. The trade is in line with the higher-timeframe trend; the range was confirmed by a major inducement, the stronger kind from Level 2; there is a clear draw on liquidity beyond the first target; and the path to it is free of opposing zones. With a minor inducement or a counter-trend trade, keep the target at external liquidity.",
        "Extend only part of the position, and only with the stop already at breakeven. That way the extension can add to a winner but cannot turn it into a loss.",
      ),
      {
        type: "example",
        title: "Extending part of a trade",
        children:
          "A buy on EUR/USD at 1.0790, stop 1.0775, first target the range high at 1.0835: 15 pips of risk for 45, a 3R trade that qualifies on its own. The four-hour trend is up, the range came from a major inducement, and equal highs sit at 1.0870 with nothing in the way. Half is closed at 1.0835, the stop moves to 1.0790, and the rest is held for 1.0865, just below the equal highs.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "A trade risks 25 pips with a target 50 pips away. What is its R, and what win rate does it need to break even before costs?",
        label: "25 pips for 50",
        answer: "2R. Break-even win rate = 1 ÷ (1 + 2) ≈ 33%.",
        shows: "Higher R lowers the win rate you need.",
      },
      {
        prompt:
          "A set-up gives 1.5R to the range high. Can you extend the target to the next high to reach 2.5R?",
        label: "Stretching to qualify",
        answer:
          "No. The first logical target must give 2R on its own. Extending is only for part of a trade that already qualified.",
        shows: "Extending is not a way to qualify a trade.",
      },
      {
        prompt:
          "The trade is counter to the four-hour trend and came from a minor inducement. Should you hold part beyond the range high?",
        label: "Weak conditions",
        answer:
          "No. Keep the whole target at external liquidity when the conditions are weaker.",
        shows: "Extend only in the strongest conditions.",
      },
    ],
    "Take ten trades or practice set-ups and record the R to the first target and to the next higher-timeframe draw. Note how many reached each, and whether a partial rule would have helped.",
  ),
  beforeMovingOn(
    [
      "I can choose a first target at the range's external liquidity.",
      "I can calculate R and the break-even win rate.",
      "I can describe a partial-profit rule and its trade-off.",
      "I can say when extending part of a trade is acceptable.",
      "I can explain why extending never qualifies a trade.",
    ],
    "Target the liquidity the trade was drawn towards. Higher R lowers the win rate you need but is reached less often, and only part of a trade that already qualified may be held beyond its first target.",
    "Next, A rule-based trading plan brings every level of this path into one written plan and one trade filter.",
  ),
];

const targetMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to set targets at liquidity, link reward for risk to the win rate you need, use partial profits, and decide when extending a target is acceptable.",
  estimatedMinutes: 16,
  objectives: [
    "Set targets at external liquidity and the next draw.",
    "Calculate the break-even win rate for a given R.",
    "Apply partial-profit and target-extension rules.",
  ],
  position: 2,
  prerequisites: ["smc-stop-placement"],
  relatedLessonIds: ["smc-stop-placement", "smc-trading-plan"],
  seoDescription:
    "Targets and reward for risk in Smart Money Concepts: liquidity targets, break-even win rates, partials and extensions.",
  seoTitle: "Targets and Reward for Risk",
  slug: "smc-targets-and-reward",
  title: "Targets and reward for risk",
};

// ---------- Lesson 3: a rule-based trading plan ----------
const planSections: LessonSection[] = [
  {
    title: "Why a written plan",
    shortTitle: "Why a plan",
    blocks: [
      prose(
        "Every level of this path added rules: how to read structure, mark liquidity, choose zones, frame the range, set bias and time, enter, and manage risk. A trading plan writes the rules you will actually use on one page, so that each trade is taken the same way.",
        "A plan does two jobs. It protects you in the moment, when fear or excitement suggest an exception. And it makes testing possible: you can only judge a method if you followed it, and you can only know you followed it if it was written down first.",
        "Keep it short enough to read before every session. A plan you cannot remember is a plan you will not follow.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "What the plan contains",
        points: [
          "Markets: a short list, three to five.",
          "Timeframes: the bias chart and the timeframe pair.",
          "Sessions: the windows you trade.",
          "Entry models and your default entry type.",
          "Stop, target and trade-management rules.",
          "Risk per trade and daily and weekly limits.",
          "The pre-trade filters and the one-sentence check.",
        ],
      },
    ],
  },
  {
    title: "The trade filter, in order",
    shortTitle: "The filter",
    blocks: [
      prose(
        "At the heart of the plan is one filter that every trade passes through, in the same order. Bias first: does the higher timeframe point the way you want to trade? Then the time window: is it inside London or New York? Then liquidation: has a key level, such as the Asia low or the inducement, been taken? Then confirmation: has the trading timeframe or lower timeframe turned at a qualified zone? Only then the entry, with the stop, size and target from the plan.",
        "The order matters because each step is cheaper to check than the next, and each one rules out many set-ups. Most days, most markets stop at the first or second step. That is the filter working.",
        "If any step fails, the answer is no trade, or not yet. There is no partial pass.",
      ),
      chart(
        "smc-l10-plan-flow",
        "A flow of five boxes from left to right: bias, time window, liquidation, confirmation and entry. Under each of the first four, an arrow leads down to a box reading no trade or wait, showing that a failed step ends the process.",
        "Every trade passes through the same five steps in order. A failed step means no trade, or not yet.",
      ),
    ],
  },
  {
    title: "Limits that protect the account",
    shortTitle: "Limits",
    blocks: [
      prose(
        "The plan also sets limits that apply whatever the chart shows. A risk per trade, such as 1%. A maximum number of open trades at once, so that several trades in related pairs do not become one large bet on the dollar. A daily loss limit, such as two losing trades or 2% of the account, after which you stop for the day. And a weekly or monthly drawdown limit, after which you stop trading live and review.",
        "These limits exist because losing streaks are normal. With a 40% win rate, a run of six or more losses in a row will happen from time to time. The limits keep a normal streak from becoming a damaging one, and they stop the decisions made after losses, which are usually the worst ones.",
      ),
      {
        type: "comparisonTable",
        caption: "Example limits for a learning account",
        columns: ["Limit", "Example", "Purpose"],
        rows: [
          ["Risk per trade", "1% or less", "Keeps each loss small"],
          ["Open trades", "Two at most", "Avoids one large hidden bet"],
          [
            "Daily stop",
            "Two losses or 2%",
            "Stops decisions made after losses",
          ],
          ["Drawdown stop", "10% from the peak", "Return to demo and review"],
        ],
      },
    ],
  },
  {
    title: "An example plan",
    shortTitle: "Example",
    blocks: [
      prose(
        "The example below is a starting point, not a recommendation of these exact settings. Change any part to fit your situation, but change it between test samples, not during one.",
      ),
      {
        type: "example",
        title: "A one-page SMC plan",
        children:
          "Markets: EUR/USD, GBP/USD, and the dollar index as a cross-check. Bias: daily candle and four-hour structure, set in the weekly outlook. Pair: one hour with five minutes. Windows: London 02:00 to 05:00 and New York 07:00 to 10:00, New York time. Filter: bias, window, a key level swept, a five-minute change of character at a qualified one-hour zone in discount or premium. Entry: conservative by default. Stop: beyond the zone, or the range low for sweep models. Target: range external liquidity, at least 2R; half off there, stop to breakeven, rest to the next draw. Risk: 1% per trade, two open trades at most, stop after two losses in a day, back to demo after a 10% drawdown. Every trade: the one-sentence check and a journal entry.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Bias is bullish, it is 06:00 New York time, and a perfect set-up appears. What does the filter say?",
        label: "Outside the window",
        answer:
          "No trade. The time-window step fails, so the filter stops there, however good the set-up looks.",
        shows: "A failed step ends the process.",
      },
      {
        prompt:
          "You have lost two trades today and a third set-up appears. Your plan has a daily stop of two losses. What do you do?",
        label: "Daily stop reached",
        answer: "Stop for the day. The limit applies whatever the chart shows.",
        shows: "Limits protect you from decisions made after losses.",
      },
      {
        prompt:
          "Midway through a test sample, you want to change your stop rule. When should you?",
        label: "Changing the plan",
        answer:
          "After the sample is complete. Changing rules during a sample mixes two methods and makes the results meaningless.",
        shows: "Change the plan between samples, not during one.",
      },
    ],
    "Write your own one-page plan using the checklist in this lesson. Keep it next to your charts and read it before each session for the next month.",
  ),
  beforeMovingOn(
    [
      "I can explain the two jobs of a written plan.",
      "I can list what the plan contains.",
      "I can run the five-step filter in order.",
      "I can set limits for risk, open trades, daily losses and drawdown.",
      "I can explain when the plan may be changed.",
    ],
    "A short written plan, one five-step filter in a fixed order, and hard limits on risk and losses turn the whole path into a method you can follow and test.",
    "Next, Backtesting without hindsight bias shows how to test the plan on past charts honestly.",
  ),
];

const planMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to write a one-page SMC trading plan, run the five-step trade filter in order, and set limits that protect the account.",
  estimatedMinutes: 16,
  objectives: [
    "Write a one-page trading plan.",
    "Run the bias, time, liquidation, confirmation and entry filter.",
    "Set risk, daily and drawdown limits.",
  ],
  position: 3,
  prerequisites: ["smc-targets-and-reward"],
  relatedLessonIds: ["smc-targets-and-reward", "smc-backtesting"],
  seoDescription:
    "A rule-based Smart Money Concepts trading plan: contents, the five-step trade filter, and account limits.",
  seoTitle: "A Rule-Based SMC Trading Plan",
  slug: "smc-trading-plan",
  title: "A rule-based trading plan",
};

// ---------- Lesson 4: backtesting without hindsight bias ----------
const backtestSections: LessonSection[] = [
  {
    title: "What backtesting is for",
    shortTitle: "Why backtest",
    blocks: [
      prose(
        "Backtesting means applying your written plan to past charts, trade by trade, and recording what each trade would have done. It answers a simple question before any money is at risk: on charts you have not traded, does this plan make or lose money, and how much does it swing along the way?",
        "It also trains your eye. Marking hundreds of ranges, inducements and zones on past charts is the fastest way to see them quickly and consistently on live ones.",
        "Aim for a sample of at least 100 trades before drawing conclusions. A dozen trades can look excellent or terrible by chance alone. Spread the sample across different months and market conditions, not one trending stretch.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Before you start a backtest",
        points: [
          "The plan is written and fixed for this sample.",
          "The markets, timeframes and period are chosen in advance.",
          "The record sheet is ready: one row per trade.",
          "You will include every set-up the plan allows, not the ones you like.",
        ],
      },
    ],
  },
  {
    title: "Hindsight bias",
    shortTitle: "Hindsight",
    blocks: [
      prose(
        "The great danger in backtesting is that you can see what happened next. On a finished chart, the zone that held is obvious and the ones that failed fade into the background. Your eye picks the winning zone, labels the winning sweep, and the test looks far better than live trading will ever be. This is hindsight bias.",
        "The cure is to hide the future. Use your platform's replay mode, or scroll so that the right edge of the chart is the present, and move forward one candle at a time. Make every decision, including where the zones are, before you reveal the next candle, and record it before you move on.",
        "Treat an unclear moment as a skip, exactly as you would live. If you could only see the set-up clearly after the move, it was not a set-up.",
      ),
      chart(
        "smc-l10-replay",
        "Two panels of the same chart. Left, the hindsight view: the whole move is visible and one zone is obviously the one that held. Right, the replay view: the chart stops at the decision point, the candles after it are hidden behind a shaded panel, and three possible zones are marked with no way of knowing which will hold.",
        "With the whole chart visible, the winning zone looks obvious. In replay, with the future hidden, it is one of several, which is what live trading feels like.",
      ),
    ],
  },
  {
    title: "Other traps",
    shortTitle: "Other traps",
    blocks: [
      prose(
        "Cherry-picking: testing only the months or pairs where the method looks good. Choose the period in advance and test all of it. Ignoring costs: leaving out spreads and commissions makes small-R methods look better than they are. Subtract a realistic cost per trade.",
        "Changing the rules mid-test: if you adjust the plan halfway, the first half tested a different method. Finish the sample, then change the rules and start a new one. Curve-fitting: adding rules until the past results look perfect usually produces a plan that fits old charts and fails on new ones. Prefer a few simple rules that hold up across samples.",
      ),
      {
        type: "comparisonTable",
        caption: "Backtesting traps and their fixes",
        columns: ["Trap", "What it does", "Fix"],
        rows: [
          [
            "Hindsight bias",
            "Picks the winners after the fact",
            "Replay candle by candle; decide before revealing",
          ],
          [
            "Cherry-picking",
            "Tests only the good periods",
            "Fix the period and test all of it",
          ],
          [
            "Ignoring costs",
            "Overstates small-R results",
            "Subtract a cost per trade",
          ],
          [
            "Changing rules mid-test",
            "Mixes two methods",
            "Change only between samples",
          ],
          [
            "Curve-fitting",
            "Fits old charts, fails new ones",
            "Keep the rules few and simple",
          ],
        ],
      },
    ],
  },
  {
    title: "From backtest to live",
    shortTitle: "Next steps",
    blocks: [
      prose(
        "A good backtest is the first of three steps. The second is a forward test on a demo account: the same plan, in real time, with real session hours and real emotions about missed and losing trades, for at least a month or a few dozen trades.",
        "If the forward test roughly matches the backtest, the third step is live trading with small size, smaller than your plan's full risk, until the live results match too. If the forward test is much worse, the usual cause is hindsight in the backtest or rules not followed live. The journal from lesson 5 shows which.",
      ),
      {
        type: "example",
        title: "Reading a backtest",
        children:
          "A backtest of 120 trades over eighteen months on EUR/USD and GBP/USD shows 46 wins averaging 2.6R and 74 losses at 1R, after costs. That is 46 × 2.6 − 74 = +45.6R, or about +0.38R per trade. The longest losing streak was seven trades. The next step is a demo forward test, checking whether the win rate and average win hold up in real time.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In a backtest, you notice you skipped a set-up because you could see it lost. What is the problem?",
        label: "Skipping a known loser",
        answer:
          "Hindsight bias. Every set-up the plan allows must be included; decide before revealing the next candle.",
        shows: "The future must be hidden while testing.",
      },
      {
        prompt:
          "Your backtest has 15 trades and an excellent result. Is that enough to trade the plan live?",
        label: "Fifteen trades",
        answer:
          "No. Aim for at least 100 trades across different conditions, then a demo forward test.",
        shows: "Small samples can mislead.",
      },
      {
        prompt:
          "After 60 trades you add a new filter that would have removed most of the losers so far. What should you do?",
        label: "A new filter mid-test",
        answer:
          "Finish the current sample under the old rules, then test the new filter in a new sample. Otherwise you risk curve-fitting.",
        shows: "Change rules only between samples.",
      },
    ],
    "Choose one market and six months of one-hour data. Using replay or a hidden right edge, backtest your plan on every set-up it allows, and record each trade before revealing the next candle.",
  ),
  beforeMovingOn(
    [
      "I can explain what backtesting is for and how large a sample to aim for.",
      "I can describe hindsight bias and how replay prevents it.",
      "I can name four other backtesting traps and their fixes.",
      "I can describe the steps from backtest to forward test to live.",
      "I can read a backtest result in R.",
    ],
    "Test the written plan on past charts with the future hidden, on a sample chosen in advance and large enough to mean something. Then forward test on a demo before trading small and live.",
    "Next, Journaling, expectancy and when to stop shows how to measure results and when to step back.",
  ),
];

const backtestMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to backtest a trading plan honestly: sample size, hindsight bias and replay, common traps, and the steps from backtest to live trading.",
  estimatedMinutes: 16,
  objectives: [
    "Backtest a plan candle by candle without hindsight.",
    "Avoid cherry-picking, ignored costs and curve-fitting.",
    "Move from backtest to demo to small live trading.",
  ],
  position: 4,
  prerequisites: ["smc-trading-plan"],
  relatedLessonIds: ["smc-trading-plan", "smc-journaling-and-expectancy"],
  seoDescription:
    "Backtesting Smart Money Concepts without hindsight bias: replay, sample size, common traps and forward testing.",
  seoTitle: "Backtesting Without Hindsight Bias",
  slug: "smc-backtesting",
  title: "Backtesting without hindsight bias",
};

// ---------- Lesson 5: journaling, expectancy and when to stop ----------
const journalSections: LessonSection[] = [
  {
    title: "What to record",
    shortTitle: "The journal",
    blocks: [
      prose(
        "A journal is the record that turns trades into evidence. Record every trade, live, demo and backtest, in the same format, and record the set-ups you skipped. Without it, memory keeps the dramatic trades and forgets the rest.",
        "Record the facts and the decisions. The facts: date, market, timeframes, session, entry model, entry type, entry, stop, target, and the result in R. The decisions: the one-sentence check from Level 9, whether every rule in the plan was followed, and how you felt before and during the trade. Add a screenshot before entry and one after exit.",
        "The rule column matters most. It separates two very different problems: a plan that does not work, and a plan that was not followed.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "One journal row",
        points: [
          "Date, market, session and timeframes.",
          "Entry model and entry type.",
          "Entry, stop, target and result in R.",
          "The one-sentence check.",
          "Every rule followed: yes or no, and which.",
          "State of mind, before and during.",
          "Screenshots before and after.",
        ],
      },
    ],
  },
  {
    title: "Expectancy",
    shortTitle: "Expectancy",
    blocks: [
      prose(
        "Win rate alone says little. A method that wins 70% of the time can lose money if its losses are much larger than its wins, and one that wins 30% can do well if its wins are several times its losses. The measure that combines both is expectancy: the average result per trade, in R.",
        "Calculate it from the journal once you have a meaningful sample. A positive expectancy means the method made money per trade on average over that sample; a negative one means it lost. It describes the past, not a promise about the future, so keep measuring.",
        "Break it down too: by entry model, by session, by market, and by whether the rules were followed. That shows which parts of the plan earn their place.",
      ),
      {
        type: "formula",
        expression:
          "Expectancy = (win rate × average win in R) − (loss rate × average loss in R)",
        explanation:
          "Ten trades: 3 wins averaging 6R and 7 losses of 1R. Expectancy = 0.3 × 6 − 0.7 × 1 = 1.8 − 0.7 = +1.1R per trade, or +11R in total, despite a 30% win rate.",
      },
      chart(
        "smc-l10-expectancy",
        "Bars for twenty trades in order, most of them small losses of one unit and a few larger wins of two to five units. A line above them shows the running total, which falls during losing streaks but rises overall.",
        "Most trades lose one unit, a few win several. The running total dips through losing streaks but rises overall: a positive expectancy with a low win rate.",
      ),
    ],
  },
  {
    title: "Reviewing the journal",
    shortTitle: "Review",
    blocks: [
      prose(
        "Review the journal every week, at the same time as the weekly outlook from Level 8. Look at the trades, not just the total. Which rules were broken, and what did breaking them cost? Which set-ups were skipped, and what did they do? Which entry model or session is doing the work?",
        "Change the plan only on evidence from a full sample, and only one thing at a time, so you can see what the change did. A single bad week is not evidence; it is a normal part of any method with a win rate below 100%.",
      ),
      {
        type: "example",
        title: "What a review can show",
        children:
          "After 80 trades, the journal shows an expectancy of +0.3R overall. Broken down, trades that followed every rule averaged +0.6R and trades with a broken rule averaged −0.7R. New York window trades averaged −0.1R and London window trades +0.5R. Two clear actions follow: stop breaking rules, and test a London-only plan in the next sample.",
      },
    ],
  },
  {
    title: "When to stop",
    shortTitle: "When to stop",
    blocks: [
      prose(
        "Stop for the day when the daily limit in your plan is hit, when you break a rule, or when you notice you are tired, angry, or trying to win back a loss. Walking away is a trade decision, and often the most profitable one of the day.",
        "Stop trading live and go back to demo when the drawdown limit in your plan is reached, or when the journal shows that rules are being broken repeatedly. Use the time to review, not to look for a new method.",
        "Stop using a method when a full sample, tested honestly and followed faithfully, shows a negative expectancy. Then change one part of the plan and test again, or accept that the method does not suit you. Many traders never reach consistent results, and an honest record is the only way to know which group you are in. Keep risk small until it says so.",
      ),
      {
        type: "comparisonTable",
        caption: "Three kinds of stopping",
        columns: ["Stop", "When", "What next"],
        rows: [
          [
            "For the day",
            "Daily limit, a broken rule, or the wrong state of mind",
            "Close the charts; journal the day",
          ],
          [
            "Live trading",
            "Drawdown limit, or repeated rule breaks",
            "Back to demo; review the journal",
          ],
          [
            "The method",
            "Negative expectancy over a full, honest sample",
            "Change one thing and retest, or move on",
          ],
        ],
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Over 50 trades you win 60% with an average win of 0.8R and an average loss of 1R. What is the expectancy?",
        label: "60% at 0.8R",
        answer:
          "0.6 × 0.8 − 0.4 × 1 = 0.48 − 0.4 = +0.08R per trade: barely positive, and costs could erase it.",
        shows: "A high win rate is not enough on its own.",
      },
      {
        prompt:
          "Your journal shows losing trades mostly had a rule broken. Is the plan the problem?",
        label: "Rules broken on losers",
        answer:
          "Not yet. The problem is following the plan; measure the plan on trades where every rule was followed.",
        shows:
          "The rule column separates plan problems from discipline problems.",
      },
      {
        prompt:
          "You have had four losing days in a row and hit the drawdown limit in your plan. What do you do?",
        label: "Drawdown limit reached",
        answer:
          "Stop trading live, return to demo, and review the journal before going live again.",
        shows: "The plan's limits decide when to step back.",
      },
    ],
    "Set up a journal with one row per trade using the checklist in this lesson. After your next 30 trades or practice set-ups, calculate the expectancy overall and by entry model.",
  ),
  beforeMovingOn(
    [
      "I can list what a journal row should contain.",
      "I can calculate expectancy from win rate and average R.",
      "I can break results down by model, session and rule-following.",
      "I can review the journal and change the plan on evidence.",
      "I can say when to stop for the day, stop trading live, or stop using a method.",
    ],
    "Record every trade and every skipped set-up, measure expectancy rather than win rate, and let the journal and the plan's limits decide when to change something or step back.",
    "This completes the Smart Money Concepts path. The Level 10 quiz checks this level. After it, the best next step is a written plan, an honest backtest and a demo account, and patience while the record builds.",
  ),
];

const journalMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what to record in a trading journal, how to calculate and break down expectancy, how to review results, and when to stop.",
  estimatedMinutes: 16,
  objectives: [
    "Keep a journal that separates plan problems from discipline problems.",
    "Calculate expectancy from win rate and average R.",
    "Know when to stop for the day, live trading or a method.",
  ],
  position: 5,
  prerequisites: ["smc-backtesting"],
  relatedLessonIds: ["smc-backtesting", "smc-trading-plan"],
  seoDescription:
    "Journaling and expectancy for Smart Money Concepts traders: what to record, win rate times average R, and when to stop.",
  seoTitle: "Journaling, Expectancy and When to Stop",
  slug: "smc-journaling-and-expectancy",
  title: "Journaling, expectancy and when to stop",
};

export const smcLevel10Lessons = [
  smcLesson(stopMetadata, stopSections),
  smcLesson(targetMetadata, targetSections),
  smcLesson(planMetadata, planSections),
  smcLesson(backtestMetadata, backtestSections),
  smcLesson(journalMetadata, journalSections),
];
