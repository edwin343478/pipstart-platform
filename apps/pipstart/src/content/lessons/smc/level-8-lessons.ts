// SMC-h: Smart Money Concepts Level 8 (Bias and top-down analysis). Original PipStart text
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
  "level-8",
  "smc-bias-and-top-down",
  "smc-reading-the-bigger-picture",
);

// ---------- Lesson 1: daily bias and the Power of Three ----------
const biasSections: LessonSection[] = [
  {
    title: "What bias means",
    shortTitle: "Bias",
    blocks: [
      prose(
        "Bias is the direction you expect price to favour over the next stretch of time: today, this week, or the next few swings. It is not a prediction you must be right about. It is a decision about which side you will look for trades on, so that you are not buying and selling the same market on the same day.",
        "Levels 1 to 7 built the tools to read one chart: structure, liquidity, zones and ranges. Bias is what you get when you read the higher timeframes with those tools first. A bullish bias means you look for buys in discount and treat sell setups as, at most, a reason to stand aside.",
        "Bias should be easy to change. It comes from the chart, so when the chart changes, the bias changes. A trader who holds on to a bias after structure has turned is no longer reading price; they are hoping.",
      ),
      {
        type: "definition",
        term: "Bias",
        children:
          "The direction you choose to trade for a period, taken from higher-timeframe structure and liquidity. It tells you which side to look for setups on; it does not tell you when to enter.",
      },
    ],
  },
  {
    title: "Reading the previous day's candle",
    shortTitle: "Previous day",
    blocks: [
      prose(
        "The simplest daily bias comes from one candle: yesterday's. Mark its high and low. Then look at how today's candle treats them, and in particular where it closes. The house rule from Level 1 applies to daily candles too: a body close beyond a level is acceptance, and a wick beyond it that closes back inside is rejection.",
        "If the day closes above the previous day's high, buyers accepted higher prices, and the next day leans towards continuation higher. If it trades above the previous high but closes back inside, the higher prices were rejected, and the next day leans lower. The mirror cases apply below the previous day's low.",
        "Inside days, where the whole candle stays within the previous day's range, and candles with long wicks on both sides tell you very little. Treat them as balance: no daily bias, and either stand aside or let a lower timeframe lead.",
      ),
      chart(
        "smc-l8-daily-bias",
        "Four pairs of daily candles, each with the previous day's high and low marked. First: a close above the previous high, leaning higher. Second: a wick above the previous high that closes back inside, leaning lower. Third: a wick below the previous low that closes back inside, leaning higher. Fourth: an inside day, giving no read.",
        "A close beyond yesterday's high or low leans towards continuation. A wick beyond it that closes back inside leans towards a reversal. An inside day gives no read.",
      ),
      {
        type: "comparisonTable",
        caption: "Daily bias from the previous day's range",
        columns: [
          "What today's candle does",
          "Next-day lean",
          "Strongest when",
        ],
        rows: [
          [
            "Closes above the previous high",
            "Higher",
            "The daily trend is already up",
          ],
          [
            "Trades above the previous high, closes back inside",
            "Lower",
            "The high was in premium or at a supply zone",
          ],
          [
            "Closes below the previous low",
            "Lower",
            "The daily trend is already down",
          ],
          [
            "Trades below the previous low, closes back inside",
            "Higher",
            "The low was in discount or at a demand zone",
          ],
          ["Stays inside the previous range", "None", "Never: stand aside"],
        ],
      },
    ],
  },
  {
    title: "Draws on liquidity for the day",
    shortTitle: "Daily draw",
    blocks: [
      prose(
        "A lean is more useful with a destination. The draw on liquidity is the level price is most likely heading for next: an old high or low, equal highs or lows, or an unfilled gap on the daily chart. For a bullish lean, look up for the nearest clear draw; for a bearish lean, look down.",
        "The draw also tells you when the lean has done its work. Once price reaches it, the reason for the bias is used up. That is often where a day's move stalls, and where a reversal read from the candle close becomes more likely.",
        "Context still decides how much weight the lean carries. A close above the previous high straight into a daily supply zone, or into the premium of the daily range, is a weaker signal than the same close from discount with open space above.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Setting a daily bias",
        points: [
          "Mark the previous day's high and low.",
          "Note whether the last daily candle closed beyond them or only wicked.",
          "Check the daily structure and where price sits in the daily range.",
          "Find the nearest draw on liquidity in the direction of the lean.",
          "If the candle was an inside or indecisive day, set no bias.",
        ],
      },
    ],
  },
  {
    title: "The Power of Three",
    shortTitle: "Power of Three",
    blocks: [
      prose(
        "Many traders describe the shape of a typical trending day in three phases, called the Power of Three. First, accumulation: price moves sideways around the day's opening price while positions are built and liquidity gathers on both sides. Second, manipulation: a sharp move against the day's real direction, running the stops beyond the early range. Third, distribution: the real move, in the direction of the bias, that makes most of the day's range.",
        "On a bullish day, that means price often trades below the daily open first, sweeps the early lows, and then rallies well above the open to close near the high. On a bearish day, it often trades above the open first. The finished daily candle then has a small wick on one side, made by the manipulation, and a long body made by the distribution.",
        "The practical use is timing. With a bullish bias, you do not want to buy the first push above the open, and you do not want to sell the drop below it. You wait for the move below the open to sweep liquidity, then look for a lower-timeframe reversal back up. Lesson 4 adds the session times when these phases usually happen.",
      ),
      chart(
        "smc-l8-power-of-three",
        "Hourly candles for one bullish day around a dashed daily open line. Price drifts sideways near the open (accumulation), drops below the open and sweeps the early lows (manipulation), then rallies far above the open (distribution). On the right, the same day drawn as one daily candle with a short lower wick and a long bullish body.",
        "On a bullish day, price often dips below the open first, sweeping the early lows, before the real rally. The daily candle keeps a short lower wick from that dip.",
      ),
      {
        type: "example",
        title: "Using the open on a bullish day",
        children:
          "Yesterday EUR/USD traded below the previous day's low of 1.0840, then rallied to close at 1.0858, back inside the range: a bullish lean, with equal highs at 1.0895 as the draw. Today opens at 1.0856. In the early hours price drifts between 1.0850 and 1.0862, then drops to 1.0838, sweeping the early lows below the open. That dip is the trade location, not a reason to turn bearish. A lower-timeframe reversal from there is the setup, with the equal highs as the target.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "Yesterday's high was 1.2740. Today trades up to 1.2756 and closes at 1.2722. What does that suggest for tomorrow?",
        label: "Wick above, close inside",
        answer:
          "A lean lower. Price traded above the previous high but closed back inside, so the higher prices were rejected.",
        shows:
          "A wick beyond yesterday's extreme with a close inside leans towards reversal.",
      },
      {
        prompt:
          "Today's candle stays entirely inside yesterday's range with long wicks on both ends. What bias do you set?",
        label: "Inside day",
        answer:
          "None. An inside, indecisive day is balance; stand aside or let a lower timeframe lead.",
        shows: "Not every day gives a read.",
      },
      {
        prompt:
          "Your bias is bullish. An hour after the daily open, price falls below the open and takes the early lows. How do you read that move?",
        label: "Dip below the open",
        answer:
          "As the possible manipulation phase. It is where you look for a lower-timeframe reversal to buy, not a reason to sell.",
        shows: "The Power of Three is about timing within the day.",
      },
    ],
    "On the daily chart of one pair, mark the previous day's high and low for the last twenty days. For each day, write the lean you would have set from the close, then check what the next day did. Note how often inside days appear.",
  ),
  beforeMovingOn(
    [
      "I can explain what bias is and what it is not.",
      "I can read a lean from how a day closes against the previous day's range.",
      "I can say which days give no read.",
      "I can find the daily draw on liquidity.",
      "I can describe the three phases of the Power of Three.",
    ],
    "A close beyond the previous day's extreme leans towards continuation; a wick beyond it that closes back inside leans towards reversal. Give the lean a draw on liquidity, and expect the day's real move to start after a move the other way.",
    "Next, Context before any entry shows how to check structure, range position and liquidity together before a trade is even considered.",
  ),
];

const biasMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn what bias is, how to read a daily lean from the previous day's candle, how to find the day's draw on liquidity, and the three phases of the Power of Three.",
  estimatedMinutes: 17,
  objectives: [
    "Set a daily lean from the previous day's high, low and close.",
    "Find the draw on liquidity for the lean.",
    "Use the Power of Three to time trades within the day.",
  ],
  position: 1,
  prerequisites: ["smc-optimal-trade-entry"],
  relatedLessonIds: ["smc-context-before-entry"],
  seoDescription:
    "Daily bias in Smart Money Concepts: reading the previous day's candle, the draw on liquidity, and the Power of Three.",
  seoTitle: "Daily Bias and the Power of Three",
  slug: "smc-daily-bias",
  title: "Daily bias and the Power of Three",
};

// ---------- Lesson 2: context before any entry ----------
const contextSections: LessonSection[] = [
  {
    title: "Why context comes first",
    shortTitle: "Why context",
    blocks: [
      prose(
        "The same order block can be an excellent trade on one day and a poor one the next. What changes is not the zone but its context: the structure it sits in, where it falls in the range, what liquidity is around it, and what time it is. Context is the set of facts you check before a zone is allowed onto your short list.",
        "Most poor SMC trades are not caused by a badly drawn zone. They come from a good zone used in the wrong context: a buy in premium, a sell against the higher-timeframe trend, or an entry while the obvious liquidity is still waiting to be taken.",
        "So the order of work matters. Read structure first, then liquidity, then zones, and only then look for an entry. Starting from the zone and looking for reasons to trade it reverses that order and invites bias of the wrong kind.",
      ),
      {
        type: "keyPoint",
        title: "The order of work",
        points: [
          "Structure: who is in control on the higher timeframe and on yours?",
          "Range: where is price in the current dealing range?",
          "Liquidity: what has been taken, and what is the next draw?",
          "Zones: which PD arrays survive those three checks?",
          "Entry: only then, the trigger from Level 9.",
        ],
      },
    ],
  },
  {
    title: "Liquidity inside the current range",
    shortTitle: "Liquidity in range",
    blocks: [
      prose(
        "Level 3 showed that liquidity rests above highs and below lows across the whole chart. Not all of it matters now. In a bullish range, the sell-side liquidity below the strong low is outside the range: it only becomes a target if structure turns bearish. Until then, the liquidity that matters is the liquidity inside the current range and at its far end.",
        "Inside a bullish range, that means the internal lows a pullback may sweep on its way into discount, and the buy-side liquidity above the range high, which is the next draw. Knowing where price may eventually go is less useful than knowing where it is likely to go next.",
        "This keeps targets realistic, too. A buy in discount targets the range high and the liquidity above it, not a level three ranges away. A further target belongs to a later range, once structure has confirmed it.",
      ),
      chart(
        "smc-l8-context",
        "A bullish dealing range from a strong low to a high with equal highs at the top. Inside the range, two internal lows are marked as liquidity a pullback may take on the way into discount. Above the range, the equal highs are marked as the next draw. Below the strong low, sell-side liquidity is marked as outside the range and not relevant until structure turns.",
        "Inside a bullish range, the internal lows and the liquidity above the high matter. The liquidity below the strong low is outside the range until structure turns.",
      ),
    ],
  },
  {
    title: "The context checklist",
    shortTitle: "Checklist",
    blocks: [
      prose(
        "Put the checks into one list and run it the same way every time. Higher-timeframe structure: does it agree with the direction you want? Range position: is the zone in discount for a buy, or premium for a sell? Liquidity: has the inducement been taken, and is there clear liquidity to target? Draw: is there room to the target, without a strong opposing zone in the way?",
        "Two further checks belong to the clock. Time: is it inside one of the session windows from lesson 4? News: is a high-impact release due within the next few hours? Both are covered in detail later in this level.",
        "A zone that fails any check is not necessarily wrong, but it is not a trade today. Write down which check it failed. Over time, those notes show which checks you are tempted to skip and what skipping them costs.",
      ),
      {
        type: "comparisonTable",
        caption: "Context checklist for a buy",
        columns: ["Check", "Passes when", "Fails when"],
        rows: [
          [
            "Higher-timeframe structure",
            "Bullish, or at a higher-timeframe demand zone",
            "Bearish with no reason to expect a turn",
          ],
          ["Range position", "Zone is in discount", "Zone is in premium"],
          [
            "Inducement",
            "Taken before the zone is reached",
            "Still waiting below the high",
          ],
          [
            "Draw on liquidity",
            "Clear target with room to it",
            "Opposing zone or no clear target",
          ],
          [
            "Time and news",
            "Inside a session window, no major release due",
            "Outside the windows, or a release is close",
          ],
        ],
      },
    ],
  },
  {
    title: "When the context is mixed",
    shortTitle: "Mixed context",
    blocks: [
      prose(
        "Often the checks disagree. The daily chart is bullish, but the four-hour chart has just made a bearish change of character. That is normal: the four-hour move may be a pullback inside the daily trend, heading for a daily demand zone. The question is not which chart is right, but what each one is doing.",
        "A useful rule: the higher timeframe sets the direction you want to trade, and the lower timeframe tells you when it is in step again. While the four-hour chart is falling within a daily uptrend, you do not sell it; you wait for it to reach daily discount or a daily zone and turn back up.",
        "If you cannot describe the context in a sentence or two, it is probably too mixed to trade. Standing aside when the picture is unclear is part of the method, not a failure of it.",
      ),
      {
        type: "example",
        title: "Reading mixed context",
        children:
          "GBP/USD daily is bullish, in a range from 1.2600 to 1.2900 with equilibrium at 1.2750. The four-hour chart has made a bearish change of character at 1.2860 and is falling. A four-hour sell from 1.2840 would be against the daily trend and in daily premium. The plan instead is to wait: if the four-hour fall reaches daily discount below 1.2750 and turns up there, it lines up with the daily trend again.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "In a bullish one-hour range, there is clear sell-side liquidity below the strong low. Should it be your target for a sell?",
        label: "Liquidity below the strong low",
        answer:
          "No. It sits outside the current range and only becomes relevant if structure turns bearish with a close below the strong low.",
        shows:
          "Only liquidity inside the current range matters for the next move.",
      },
      {
        prompt:
          "A bullish order block is in discount, the inducement has been taken, but a major rate decision is due in an hour. Does it pass the checklist?",
        label: "Release due soon",
        answer:
          "Not today. Every other check passes, but the time and news check fails.",
        shows: "Context includes the clock.",
      },
      {
        prompt:
          "The daily chart is bullish and the four-hour chart has turned bearish. What are you waiting for?",
        label: "Daily up, four-hour down",
        answer:
          "For the four-hour fall to reach daily discount or a daily zone and turn back up, then a buy in step with the daily trend.",
        shows:
          "The higher timeframe sets direction; the lower one sets timing.",
      },
    ],
    "Take three zones you marked in Levels 5 to 7. Run each through the context checklist and write down which check, if any, it fails. Then look at what price did at each zone.",
  ),
  beforeMovingOn(
    [
      "I can explain why context comes before the zone.",
      "I can give the order of work from structure to entry.",
      "I can say which liquidity matters inside the current range.",
      "I can run the context checklist on a zone.",
      "I can read a chart where the timeframes disagree.",
    ],
    "Read structure, then range position, then liquidity, then zones, and only then the entry. A good zone in the wrong context is not a trade, and a picture you cannot explain simply is one to stand aside from.",
    "Next, Top-down analysis and timeframe pairs shows how to hand a higher-timeframe idea down to a lower timeframe for the entry.",
  ),
];

const contextMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn why context comes before any zone, which liquidity matters inside the current range, a context checklist, and how to read mixed timeframes.",
  estimatedMinutes: 15,
  objectives: [
    "Work in order from structure to entry.",
    "Focus on the liquidity inside the current range.",
    "Run a context checklist before planning a trade.",
  ],
  position: 2,
  prerequisites: ["smc-daily-bias"],
  relatedLessonIds: ["smc-daily-bias", "smc-top-down-analysis"],
  seoDescription:
    "Context before any entry in Smart Money Concepts: structure, range position, liquidity and a pre-trade checklist.",
  seoTitle: "Context Before Any Entry",
  slug: "smc-context-before-entry",
  title: "Context before any entry",
};

// ---------- Lesson 3: top-down analysis and timeframe pairs ----------
const topDownSections: LessonSection[] = [
  {
    title: "Timeframe pairs",
    shortTitle: "Timeframe pairs",
    blocks: [
      prose(
        "Top-down analysis means reading a higher timeframe for direction and zones, then a lower timeframe for the entry. To keep it simple, use a fixed pair: one higher timeframe and one lower one, roughly a quarter to a twelfth of it. Common pairs are four hours with fifteen minutes, one hour with five minutes, and fifteen minutes with three minutes.",
        "Each timeframe has one job. The higher one gives structure, the dealing range, the POIs and the liquidity you are targeting. The lower one only tells you when price has turned at that POI and gives a tighter place for the stop. You do not look for new ideas on the lower timeframe.",
        "Pick one pair and keep it for a long trial, at least a few months of practice. Switching pairs every week makes your results impossible to judge. Many traders also glance at the daily chart for bias above the pair, as lesson 1 described.",
      ),
      {
        type: "comparisonTable",
        caption: "Common timeframe pairs",
        columns: ["Higher timeframe", "Lower timeframe", "Suits"],
        rows: [
          ["Four hours", "Fifteen minutes", "Swing and slower day trading"],
          ["One hour", "Five minutes", "Day trading"],
          ["Fifteen minutes", "Three minutes", "Faster day trading"],
          ["Five minutes", "One minute", "Scalping; not for beginners"],
        ],
      },
    ],
  },
  {
    title: "When to drop to the lower timeframe",
    shortTitle: "The trigger",
    blocks: [
      prose(
        "Do not watch the lower timeframe all the time. Drop to it only when the higher timeframe gives a reason: price has reached a POI on your short list, or it has swept a key higher-timeframe liquidity level such as the inducement or a set of equal lows. Until then, the lower timeframe is noise.",
        "When price reaches a bullish higher-timeframe POI, the lower timeframe is usually still falling. That is expected: the higher-timeframe pullback is a lower-timeframe downtrend. Your job is to wait for that lower-timeframe downtrend to end.",
        "If price reaches the POI and keeps falling, with body closes through the zone on the higher timeframe, the POI has failed. Move to the next one on the short list, or step back if the strong low breaks.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Reasons to drop to the lower timeframe",
        points: [
          "Price has entered a POI on your higher-timeframe short list.",
          "Price has swept a key higher-timeframe liquidity level.",
          "The higher-timeframe context checklist still passes.",
        ],
      },
    ],
  },
  {
    title: "The inducement becomes the change-of-character level",
    shortTitle: "The handover",
    blocks: [
      prose(
        "Here is the key idea of the handover. On the lower timeframe, the fall into the higher-timeframe POI has its own structure: lower highs and lower lows, with an inducement above the latest pullback high on the falling leg. Once price is in the POI, that lower-timeframe inducement is the level to watch. A body close above it is the lower-timeframe change of character.",
        "If the lower-timeframe leg has only small, minor pullbacks and no clear major inducement, use the lower-timeframe range high instead: the high the falling leg started from. The rule is the same: a body close above it marks the turn.",
        "After the change of character, a new lower-timeframe bullish range begins. Treat it like any range from Levels 2 to 7: wait for its inducement to be taken, then map its POIs, order flow first and then order blocks, in its discount. That lower-timeframe POI is the entry zone, and Level 9 covers the ways to enter it.",
      ),
      chart(
        "smc-l8-top-down",
        "Two panels. Left, four hours: an uptrend pulls back into a bullish order block, and the area is boxed. Right, fifteen minutes inside that box: price falls in lower highs into the zone, then closes above the last lower high, marked as the inducement that becomes the change-of-character level. A new range forms, price pulls back into a small order block, and then rallies towards the four-hour high.",
        "On the four-hour chart, price reaches the POI. On the fifteen-minute chart, the inducement of the fall becomes the change-of-character level, and the new range gives the entry zone.",
      ),
    ],
  },
  {
    title: "Targets and when to stop",
    shortTitle: "Targets",
    blocks: [
      prose(
        "The target comes from the higher timeframe: its range high or the liquidity beyond it. The lower timeframe only improves the entry and the stop, and that is where the better reward for risk comes from. A stop below a fifteen-minute zone is far smaller than a stop below a four-hour zone, while the target stays the same.",
        "One higher-timeframe idea can give more than one lower-timeframe trade. If the first entry is missed or stopped, keep looking for new lower-timeframe setups in the same direction, each with its own range, inducement and POI, until the higher-timeframe target is reached or the higher-timeframe idea fails.",
        "Once the higher-timeframe target is reached, delete the lower-timeframe markings. They described one leg and are now out of date. Go back to the higher timeframe, redraw its range, and start again.",
      ),
      {
        type: "example",
        title: "A four-hour idea, a fifteen-minute entry",
        children:
          "AUD/USD four hours is bullish, in a range from 0.6500 to 0.6620 with a bullish order block at 0.6528 to 0.6540 in discount. Price enters it. On fifteen minutes the fall has a last lower high at 0.6551, its inducement. A candle closes at 0.6556: the fifteen-minute change of character. A new range forms, its inducement is taken, and a fifteen-minute order block at 0.6541 to 0.6545 becomes the entry zone. With a stop at 0.6536 and the target at 0.6620, the risk is 9 pips for 75 pips of reward. The same trade with a stop below the four-hour order block would risk over 15 pips.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "You trade the one-hour and five-minute pair. Price is in the middle of the one-hour range, nowhere near a POI. Should you look for five-minute setups?",
        label: "No higher-timeframe trigger",
        answer:
          "No. Drop to the five-minute chart only when price reaches a one-hour POI or sweeps key one-hour liquidity.",
        shows: "The lower timeframe is only for timing.",
      },
      {
        prompt:
          "Price is in a four-hour bullish POI. On fifteen minutes, the falling leg's last pullback high is 1.1032. A candle closes at 1.1036. What has happened?",
        label: "Close above the inducement",
        answer:
          "A fifteen-minute change of character. The lower-timeframe inducement was the level to watch, and a body close above it marks the turn.",
        shows:
          "The lower-timeframe inducement becomes the change-of-character level.",
      },
      {
        prompt:
          "Your four-hour target has been reached. What do you do with the fifteen-minute markings?",
        label: "Target reached",
        answer:
          "Delete them, go back to the four-hour chart, redraw the range and start again.",
        shows: "Lower-timeframe maps expire with the leg they described.",
      },
    ],
    "Choose one timeframe pair and write it down. On past charts, find five times price reached a higher-timeframe POI. For each, mark the lower-timeframe inducement, whether a change of character followed, and where the new lower-timeframe POI formed.",
  ),
  beforeMovingOn(
    [
      "I can name common timeframe pairs and the job of each timeframe.",
      "I can say when to drop to the lower timeframe.",
      "I can explain how the lower-timeframe inducement becomes the change-of-character level.",
      "I can build the lower-timeframe range and entry zone after the turn.",
      "I can explain where the target comes from and when to delete lower-timeframe markings.",
    ],
    "Use one fixed timeframe pair. The higher timeframe gives the idea and the target; the lower timeframe, visited only at a POI, gives the turn and a tighter stop.",
    "Next, Sessions and time windows adds the clock: when in the day these moves usually happen, and when to stay out.",
  ),
];

const topDownMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to pair a higher and a lower timeframe, when to drop down, how the lower-timeframe inducement becomes the change-of-character level, and where targets come from.",
  estimatedMinutes: 17,
  objectives: [
    "Choose and keep a timeframe pair.",
    "Hand a higher-timeframe POI down to a lower-timeframe change of character.",
    "Take targets from the higher timeframe.",
  ],
  position: 3,
  prerequisites: ["smc-context-before-entry"],
  relatedLessonIds: [
    "smc-context-before-entry",
    "smc-sessions-and-time-windows",
  ],
  seoDescription:
    "Top-down analysis in Smart Money Concepts: timeframe pairs, the lower-timeframe change of character, and higher-timeframe targets.",
  seoTitle: "Top-Down Analysis and Timeframe Pairs",
  slug: "smc-top-down-analysis",
  title: "Top-down analysis and timeframe pairs",
};

// ---------- Lesson 4: sessions and time windows ----------
const sessionSections: LessonSection[] = [
  {
    title: "The trading day in sessions",
    shortTitle: "Sessions",
    blocks: [
      prose(
        "The currency market trades around the clock on weekdays, but activity is uneven. It is usually split into three sessions named after the main centres: Asia, London and New York. Most of the day's range tends to be made while London and New York are open, and especially in the hours when they overlap.",
        "The Asia session is often quieter for the major pairs that do not involve the yen or the Australian and New Zealand dollars. Price tends to move sideways in a narrow band, building liquidity above and below it. That band is called the Asia range.",
        "London brings much more volume. Its opening hours often run one side of the Asia range first and then start the day's real move. New York adds its own volume and economic releases. It often continues London's move, and sometimes reverses it.",
      ),
      {
        type: "definition",
        term: "Asia range",
        children:
          "The high and low made during the quieter Asian hours before London opens. Its high and low hold liquidity that the London session often takes.",
      },
    ],
  },
  {
    title: "The time windows",
    shortTitle: "Time windows",
    blocks: [
      prose(
        "This path uses two time windows, both in New York time: London from 02:00 to 05:00, and New York from 07:00 to 10:00. Setups that form outside the windows are skipped, however good they look. You can trade one window or both.",
        "The windows matter because liquidity and volume are what make zones work. A perfect order block reached at a quiet hour often drifts through without a reaction, or reacts weakly and then fails once volume returns.",
        "Convert the windows to your own time zone, and remember that New York changes its clocks for daylight saving. In UTC, the London window is 07:00 to 10:00 in the northern winter and 06:00 to 09:00 in the northern summer. The New York window is 12:00 to 15:00 in winter and 11:00 to 14:00 in summer.",
      ),
      chart(
        "smc-l8-sessions",
        "One trading day split into three shaded time bands: the Asia range, the London window and the New York window. In Asia, price moves sideways in a narrow band whose high and low are marked. In the London window, price dips below the Asia low, sweeping it, then rallies. In the New York window, the rally continues to a new high.",
        "Price builds a narrow Asia range. In the London window it sweeps the Asia low before the real move up, which continues in the New York window.",
      ),
      {
        type: "comparisonTable",
        caption: "The two windows",
        columns: ["Window", "New York time", "UTC (winter / summer)"],
        rows: [
          ["London", "02:00 to 05:00", "07:00 to 10:00 / 06:00 to 09:00"],
          ["New York", "07:00 to 10:00", "12:00 to 15:00 / 11:00 to 14:00"],
        ],
      },
    ],
  },
  {
    title: "Liquidity first",
    shortTitle: "Liquidity first",
    blocks: [
      prose(
        "The session ranges give a simple rule that ties this lesson to Level 3: a key level of liquidity must be taken before an entry. For a buy in the London window, that is usually the Asia low. For a sell, the Asia high. In the New York window, it may be the London low or high, or the early New York range.",
        "This is the Power of Three from lesson 1 seen through the clock. The Asia range is the accumulation, the sweep of one side of it is the manipulation, and the move that follows is the distribution. If the sweep has not happened, the trap has not been sprung, and an early entry risks being the liquidity itself.",
        "No sweep, no trade, even if everything else lines up. That rule costs some good moves, but it removes many of the entries that are taken too early.",
      ),
      {
        type: "keyPoint",
        title: "Session liquidity to watch",
        points: [
          "The Asia high and low, for the London window.",
          "The London high and low, for the New York window.",
          "The previous day's high and low, for both.",
          "Equal highs or lows formed earlier in the day.",
        ],
      },
    ],
  },
  {
    title: "News and quiet days",
    shortTitle: "News",
    blocks: [
      prose(
        "High-impact economic releases move price sharply and widen spreads. Interest-rate decisions, employment reports and inflation figures are the usual examples. Around them, price often raids liquidity on one side and then the other within minutes. Zones and structure briefly stop meaning much.",
        "Check an economic calendar before each session. Do not open a new trade in the few hours before a high-impact release for the currencies you trade, and do not trade the release itself. A trade opened well before, with its stop already moved to protect it, is a different matter.",
        "Quiet days need care too. Public holidays in London or New York thin out volume, and days before major releases often drift. If the session windows are open but nothing is moving, that is not a reason to force a trade.",
      ),
      {
        type: "example",
        title: "A London window trade plan",
        children:
          "Bias on EUR/USD is bullish, and the calendar shows no major release until the afternoon. The Asia range runs from 1.0862 to 1.0878. At 02:40 New York time, price drops to 1.0855, sweeping the Asia low, into a fifteen-minute bullish order block at 1.0852 to 1.0858. That passes the time, news and liquidity checks. A lower-timeframe change of character from there is the setup. If the same sweep had happened at 06:00, between the windows, it would be skipped.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt: "A clean setup forms at 11:30 New York time. Do you take it?",
        label: "Outside the windows",
        answer:
          "No. 11:30 is outside both windows (02:00 to 05:00 and 07:00 to 10:00 New York time).",
        shows: "Setups outside the windows are skipped.",
      },
      {
        prompt:
          "Your bias is bullish. In the London window, price reaches a bullish POI but the Asia low has not been taken. What do you do?",
        label: "Asia low not swept",
        answer:
          "Wait. No sweep of the Asia low means no trade yet; the early buyers at the POI may still be the liquidity.",
        shows: "Liquidity is taken before the entry.",
      },
      {
        prompt:
          "An employment report for the US dollar is due in two hours. Should you open a new EUR/USD trade now?",
        label: "Release in two hours",
        answer:
          "No. Do not open new trades in the few hours before a high-impact release for the currencies you trade.",
        shows: "News is part of context.",
      },
    ],
    "Convert the two windows to your own time zone and write them down. Then, on ten past days of one pair, mark the Asia range and note whether the London window swept one side of it before the day's main move.",
  ),
  beforeMovingOn(
    [
      "I can describe the three sessions and the Asia range.",
      "I can give the two time windows and convert them to my time zone.",
      "I can explain why a key level must be swept before an entry.",
      "I can link the sessions to the Power of Three.",
      "I can say when news or a quiet day means no trade.",
    ],
    "Trade only inside the London and New York windows, only after a key session level has been swept, and never in the hours before a high-impact release.",
    "Next, A weekly outlook routine puts the whole level together into a routine you can run once a week, using the dollar index as a cross-check.",
  ),
];

const sessionMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn the three trading sessions, the London and New York time windows, the liquidity-first rule, and how to handle news and quiet days.",
  estimatedMinutes: 16,
  objectives: [
    "Trade only inside the London and New York windows.",
    "Require a sweep of session liquidity before an entry.",
    "Avoid trading around high-impact news.",
  ],
  position: 4,
  prerequisites: ["smc-top-down-analysis"],
  relatedLessonIds: ["smc-top-down-analysis", "smc-weekly-outlook"],
  seoDescription:
    "Sessions and time windows in Smart Money Concepts: the Asia range, London and New York windows, and avoiding news.",
  seoTitle: "Sessions and Time Windows",
  slug: "smc-sessions-and-time-windows",
  title: "Sessions and time windows",
};

// ---------- Lesson 5: a weekly outlook routine ----------
const weeklySections: LessonSection[] = [
  {
    title: "Why a weekly outlook",
    shortTitle: "Why weekly",
    blocks: [
      prose(
        "Reading every chart from scratch each morning is slow, and it invites decisions made in a hurry. A weekly outlook does the higher-timeframe work once, before the week starts, when markets are closed and nothing is moving. During the week, you only check whether price is doing what the outlook expected.",
        "The outlook is not a forecast. It is a set of if-then plans: if price does this, I will look for that. It names the levels that matter, the bias for each market, and what would change that bias. When the week begins, you are reacting to a plan rather than to every candle.",
        "Keep the list of markets short. Three to five pairs you know well are enough. A long watchlist spreads attention thin and makes the routine too long to keep up every week.",
      ),
      {
        type: "keyPoint",
        title: "What the outlook gives you",
        points: [
          "A bias for each market, with the reason for it.",
          "The levels and zones that matter this week.",
          "If-then plans, including what would cancel each one.",
          "The week's high-impact releases.",
        ],
      },
    ],
  },
  {
    title: "The dollar index as a cross-check",
    shortTitle: "Dollar index",
    blocks: [
      prose(
        "Most major currency pairs are priced against the US dollar, so the dollar's own direction affects all of them at once. The US dollar index measures the dollar against a basket of six major currencies, with the euro by far the largest part. It gives one chart for the dollar's strength.",
        "Pairs with the dollar second, such as EUR/USD and GBP/USD, tend to move opposite to the index: when the dollar strengthens, they fall. Pairs with the dollar first, such as USD/JPY and USD/CHF, tend to move with it. The relationship is strong but not exact, because the other currency in each pair has its own story.",
        "Read the index with the same tools as any other chart: structure, range, zones and liquidity. Then check that your pair agrees. A EUR/USD buy at a demand zone is stronger when the index is at a supply zone at the same time. If the index points the other way, lower your confidence or wait.",
      ),
      chart(
        "smc-l8-dxy",
        "Two panels. Left: the dollar index rises into a supply zone and is rejected, falling away. Right: EUR/USD over the same period falls into a demand zone and rallies, a mirror image of the left panel.",
        "When the dollar index is rejected at supply while EUR/USD holds at demand, the two charts agree, and the EUR/USD buy is stronger.",
      ),
    ],
  },
  {
    title: "The routine, step by step",
    shortTitle: "The routine",
    blocks: [
      prose(
        "Run the routine at the same time each week, once markets have closed for the weekend. Start with the dollar index, because it sets the background for most pairs. Then work through each pair on your list with the same steps.",
        "For each market: read weekly and daily structure; draw the daily dealing range and note whether price is in premium or discount; mark the previous week's high and low and the nearest draws on liquidity; list the higher-timeframe POIs on the side of your bias. Then write one or two if-then plans, each with a level that would cancel it.",
        "Finish with the economic calendar. Note the days and times of high-impact releases for the currencies you trade, so that you know in advance which sessions to skip. Keep the outlook short, one or two sentences per market. If you need a paragraph to explain a bias, there is probably no clear bias to trade.",
      ),
      {
        type: "keyPoint",
        checklist: true,
        title: "Weekly outlook routine",
        points: [
          "Read the dollar index: structure, range position and zones.",
          "For each pair, read weekly and daily structure.",
          "Draw the daily dealing range; note premium or discount.",
          "Mark the previous week's high and low and the next draws.",
          "List the POIs on the side of your bias.",
          "Write if-then plans with a level that cancels each.",
          "Note the week's high-impact releases.",
        ],
      },
    ],
  },
  {
    title: "Using and reviewing the outlook",
    shortTitle: "Review",
    blocks: [
      prose(
        "During the week, start each session by checking the outlook against the chart. Has price reached one of the POIs? Has a cancel level been broken? If neither, there is nothing to do. If a POI is reached inside a time window, the steps from lessons 3 and 4 take over.",
        "When structure changes during the week, update the outlook rather than ignoring it. A daily change of character cancels the plan that depended on the old structure. Write the change down and the new bias, if there is one.",
        "At the end of the week, compare what happened with what you wrote. Which plans played out, which were cancelled, and which levels did price react to that you had not marked? This review is how the outlook gets better, and it is the habit Level 10 builds on with journaling.",
      ),
      {
        type: "example",
        title: "One market in a weekly outlook",
        children:
          "Dollar index: daily bearish, price in premium of the daily range below a supply zone. EUR/USD: daily bullish; daily range 1.0700 to 1.0900, equilibrium 1.0800; daily demand at 1.0750 to 1.0770 in discount; previous week's high 1.0885 as the draw. Plan: if price reaches 1.0750 to 1.0770 in a time window, look for a fifteen-minute change of character to buy, targeting 1.0885. Cancel: a daily close below 1.0700. Releases: inflation figures on Wednesday, so skip the New York window that day.",
      },
    ],
  },
  practiceSection(
    [
      {
        prompt:
          "The dollar index has just been rejected from a daily supply zone. Which way does that point for GBP/USD and for USD/CHF?",
        label: "Dollar rejected at supply",
        answer:
          "A weaker dollar points to GBP/USD rising and USD/CHF falling, since the dollar is second in GBP/USD and first in USD/CHF.",
        shows: "The dollar's place in the pair sets the direction.",
      },
      {
        prompt:
          "Your outlook has a EUR/USD buy plan, but the dollar index is at daily demand and rising. What do you do?",
        label: "Index disagrees",
        answer:
          "Lower your confidence in the buy or wait for the two charts to agree. A rising dollar works against a EUR/USD buy.",
        shows: "The index is a cross-check, not a signal on its own.",
      },
      {
        prompt:
          "Midweek, EUR/USD closes below the cancel level in your outlook. What happens to the plan?",
        label: "Cancel level broken",
        answer:
          "The plan is cancelled. Write down the change and the new bias, if any, rather than keeping the old plan.",
        shows: "The outlook is updated when structure changes.",
      },
    ],
    "Write a weekly outlook this weekend for the dollar index and two pairs, one or two sentences each, with one if-then plan and a cancel level per pair. At the end of the week, review it against what happened.",
  ),
  beforeMovingOn(
    [
      "I can explain why a weekly outlook is a plan, not a forecast.",
      "I can describe what the dollar index measures.",
      "I can say which pairs tend to move with the index and which against it.",
      "I can run the weekly routine for a short list of markets.",
      "I can update and review the outlook during and after the week.",
    ],
    "Do the higher-timeframe work once a week, starting with the dollar index. Write short if-then plans with cancel levels, check them each session, and review them at the end of the week.",
    "Level 9 turns this preparation into entries: the aggressive and conservative entry models, and the setups built on inducement, liquidity sweeps and POIs. The Level 8 quiz checks this level first.",
  ),
];

const weeklyMetadata: LessonMetadata = {
  ...common,
  description:
    "Learn to prepare a weekly outlook: if-then plans with cancel levels, the dollar index as a cross-check, a step-by-step routine and a weekly review.",
  estimatedMinutes: 16,
  objectives: [
    "Run a weekly outlook routine for a short list of markets.",
    "Cross-check pairs against the dollar index.",
    "Write if-then plans with cancel levels and review them.",
  ],
  position: 5,
  prerequisites: ["smc-sessions-and-time-windows"],
  relatedLessonIds: ["smc-sessions-and-time-windows", "smc-daily-bias"],
  seoDescription:
    "A weekly outlook routine for Smart Money Concepts traders: the dollar index, if-then plans and a weekly review.",
  seoTitle: "A Weekly Outlook Routine",
  slug: "smc-weekly-outlook",
  title: "A weekly outlook routine",
};

export const smcLevel8Lessons = [
  smcLesson(biasMetadata, biasSections),
  smcLesson(contextMetadata, contextSections),
  smcLesson(topDownMetadata, topDownSections),
  smcLesson(sessionMetadata, sessionSections),
  smcLesson(weeklyMetadata, weeklySections),
];
