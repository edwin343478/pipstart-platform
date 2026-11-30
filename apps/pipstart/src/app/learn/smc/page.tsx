import "server-only";

import { notFound } from "next/navigation";

import { smcEnabled } from "../../../lib/learning-path-visibility";
import { createPageMetadata } from "../../../lib/seo";
import { SmcPathPage, type SmcPathLevel } from "./smc-path-client";
import { smcRouting } from "./smc-routing";

export const metadata = createPageMetadata("/learn/smc");

// Level titles and descriptions of the approved SMC master outline (2026-11-30).
const smcLevels: readonly Omit<SmcPathLevel, "href">[] = [
  {
    title: "Orientation and Honest Limits",
    description:
      "What Smart Money Concepts claim, how price really moves through the order book, the risks, and a map of the path.",
  },
  {
    title: "Reading Price: Swings and Structure",
    description:
      "Body closes, valid pullbacks, swing points, trend, breaks of structure and changes of character.",
  },
  {
    title: "Internal and External Structure, and Inducement",
    description:
      "Which highs and lows matter, major and minor structure, inducement, choppy markets and trendlines.",
  },
  {
    title: "Liquidity",
    description:
      "Where resting orders gather, session and engineered liquidity, internal and external range liquidity, sweeps and runs.",
  },
  {
    title: "Imbalance and Fair Value Gaps",
    description:
      "The three-candle rule, inverse gaps, the gap midpoint, liquidity voids and which gaps hold.",
  },
  {
    title: "Order Flow and Order Blocks",
    description:
      "Order flow, valid order blocks, extreme and decisional points of interest, mitigation and refinement.",
  },
  {
    title: "Other PD Arrays and Supply and Demand",
    description:
      "Breaker, mitigation and rejection blocks, institutional supply and demand zones and flips.",
  },
  {
    title: "Dealing Ranges, Premium and Discount",
    description:
      "Drawing the range, equilibrium, ranking PD arrays and the optimal trade entry zone.",
  },
  {
    title: "Bias and Top-down Analysis",
    description:
      "Daily bias from the previous candle, context, timeframe pairs, sessions and a weekly outlook.",
  },
  {
    title: "Entry Models",
    description:
      "Aggressive and conservative entries, inducement sweeps, decisional and extreme points of interest, and filters.",
  },
  {
    title: "Risk, Trade Management, Plan and Testing",
    description:
      "Stops at invalidation, targets and risk to reward, a written plan, backtesting and the journal.",
  },
];

export default function SmcPage() {
  if (!smcEnabled()) notFound();
  const available = new Set(smcRouting.levelParams().map(({ level }) => level));
  const levels = smcLevels.map((level, index) => ({
    ...level,
    href: available.has(`level-${index}`)
      ? (`/learn/smc/level-${index}` as const)
      : null,
  }));
  return <SmcPathPage levels={levels} />;
}
