"use client";

import Link from "next/link";
import { useState } from "react";

import { CompactFooter, CompactHeader } from "../../../components/site-chrome";
import styles from "../forex/page.module.css";

export type SmcPathLevel = {
  title: string;
  description: string;
  /** The level page, or null while the level has no published lessons. */
  href: `/${string}` | null;
};

// The same timeline, cards and "view more" control as the Forex path page.
export function SmcPathPage({ levels }: { levels: readonly SmcPathLevel[] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <main className={styles.page}>
      <CompactHeader className={styles.header} section="Trading Strategies" />

      <section className={styles.introduction}>
        <span>Curriculum</span>
        <h1>Smart Money Concepts Path</h1>
        <p>
          Eleven levels, from reading market structure to a tested trading plan.
          Work through them in order, or explore the full path before you begin.
        </p>
      </section>

      <section className={styles.curriculum} aria-labelledby="curriculum-title">
        <h2 id="curriculum-title">What You&apos;ll Learn</h2>
        <ol
          className={`${styles.timeline} ${expanded ? styles.timelineExpanded : ""}`}
          id="smc-levels"
        >
          {levels.map((level, index) => (
            <li key={level.title}>
              <span className={styles.marker} aria-hidden="true">
                {index}
              </span>
              {level.href ? (
                <Link
                  className={`${styles.levelCard} ${styles.availableLevel}`}
                  href={level.href}
                  aria-label={`Start Level ${index}: ${level.title}`}
                >
                  <span className={styles.levelMeta}>
                    <span>Level {index} of 10</span>
                    <strong>Available</strong>
                  </span>
                  <h3>{level.title}</h3>
                  <p>{level.description}</p>
                  <span className={styles.startLevel}>
                    Start Level {index} →
                  </span>
                </Link>
              ) : (
                <article className={styles.levelCard}>
                  <span className={styles.levelMeta}>
                    <span>Level {index} of 10</span>
                    <strong>Coming soon</strong>
                  </span>
                  <h3>{level.title}</h3>
                  <p>{level.description}</p>
                </article>
              )}
            </li>
          ))}
        </ol>
        <button
          className={styles.viewMore}
          type="button"
          aria-expanded={expanded}
          aria-controls="smc-levels"
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? "View fewer levels ↑" : "View more levels ↓"}
        </button>
      </section>

      <CompactFooter className={styles.footer} />
    </main>
  );
}
