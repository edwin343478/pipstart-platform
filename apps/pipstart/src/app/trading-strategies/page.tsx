import Link from "next/link";
import { notFound } from "next/navigation";

import { ReferencePageShell } from "@/components/reference-page-shell";

import { smcEnabled } from "../../lib/learning-path-visibility";
import styles from "../start-here/page.module.css";

// SMC-a: the Trading Strategies hub, in the Start Here layout. Hidden with the SMC path.
function StructureIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 14l4-4 3 2 6-7"
        stroke="var(--brand-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 6h5"
        stroke="var(--brand-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="1.5 2"
      />
    </svg>
  );
}

function ZonesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect
        x="3"
        y="4"
        width="14"
        height="4"
        rx="1.5"
        stroke="var(--brand-accent)"
        strokeWidth="1.5"
      />
      <rect
        x="3"
        y="12"
        width="14"
        height="4"
        rx="1.5"
        stroke="var(--brand-accent)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 4L17 15.5H3L10 4Z"
        stroke="#B45309"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect x="9.25" y="8.5" width="1.5" height="4" rx="0.75" fill="#B45309" />
      <rect x="9.25" y="13" width="1.5" height="1.5" rx="0.75" fill="#B45309" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 5L13 10L8 15"
        stroke="var(--brand-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const strategies = [
  {
    href: "/learn/smc",
    icon: <StructureIcon />,
    eyebrow: "Structure, liquidity and order blocks",
    title: "Smart Money Concepts",
    description:
      "Read market structure, liquidity, order blocks and fair value gaps, then build a rule-based plan. 11 levels.",
    cta: "Open the Smart Money Concepts path",
  },
  {
    href: null,
    icon: <ZonesIcon />,
    eyebrow: "Zones where price turned before",
    title: "Supply and Demand",
    description:
      "Find, grade and trade supply and demand zones with clear entry, stop and target rules.",
    cta: "Coming soon",
  },
] as const;

const steps = [
  {
    title: "Finish the foundations first",
    description:
      "Strategies build on the Forex path: charts, risk management and price action. Complete those levels before starting a strategy.",
  },
  {
    title: "Follow the levels in order",
    description:
      "Each level builds on the last. Every lesson has illustrated charts, a worked example and practice questions.",
  },
  {
    title: "Practise on a demo account",
    description:
      "Test every rule on past charts and a demo account before considering real money.",
  },
  {
    title: "Understand the risk",
    description:
      "A strategy is a set of rules, not a promise. Read the risk disclosure before trading.",
  },
] as const;

export default function TradingStrategiesPage() {
  if (!smcEnabled()) notFound();
  return (
    <ReferencePageShell section="Trading Strategies">
      <div className={styles.pageBleed}>
        <div className={styles.pageInner}>
          <article className={styles.article}>
            <div className={styles.hero}>
              <div className={styles.eyebrowRow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span className={styles.eyebrow}>Trading strategies</span>
              </div>
              <h1>Learn one strategy at a time, rule by rule</h1>
              <p className={styles.lead}>
                Each strategy is taught as its own path, in the same
                level-by-level format as the Forex and Crypto paths. Choose a
                strategy, work through it in order, and test every rule on a
                demo account.
              </p>
            </div>
            <div className={styles.pathGrid}>
              {strategies.map((strategy) => (
                <section className={styles.pathCard} key={strategy.title}>
                  <span className={styles.iconBadge} aria-hidden="true">
                    {strategy.icon}
                  </span>
                  <p className={styles.pathEyebrow}>{strategy.eyebrow}</p>
                  <h2>{strategy.title}</h2>
                  <span className={styles.pathDescription}>
                    {strategy.description}
                  </span>
                  {strategy.href ? (
                    <Link className={styles.pathLink} href={strategy.href}>
                      {strategy.cta}
                      <ArrowIcon />
                    </Link>
                  ) : (
                    <span className={styles.pathDescription}>
                      <strong>{strategy.cta}</strong>
                    </span>
                  )}
                </section>
              ))}
            </div>
            <section className={styles.steps}>
              <h2>A simple learning order</h2>
              <ol>
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span aria-hidden="true">{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <aside className={styles.notice}>
              <span className={styles.noticeIcon} aria-hidden="true">
                <WarningIcon />
              </span>
              <p>
                <strong>Education, not a signal service.</strong> PipStart does
                not tell you what to buy or sell and does not guarantee
                outcomes. Markets can move against you, and leverage can make
                losses larger.
              </p>
            </aside>
          </article>
        </div>
      </div>
    </ReferencePageShell>
  );
}
