import Link from "next/link";

import { AuthenticatedNavigationProvider } from "../components/authenticated-navigation-provider";
import { PrimaryNavigation } from "../components/primary-navigation";
import { smcEnabled } from "../lib/learning-path-visibility";
import { createPageMetadata } from "../lib/seo";
import styles from "./page.module.css";

export const metadata = createPageMetadata("/");

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={styles.checkIcon}>
      <path d="M4 10.5 8 14.5 16 6" />
    </svg>
  );
}

function PathIcon({ type }: { type: "crypto" | "forex" }) {
  if (type === "crypto")
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <rect x="4" y="4" width="6" height="6" rx="1.5" />
        <rect x="10" y="10" width="6" height="6" rx="1.5" />
        <path d="M8 10L10 8" />
      </svg>
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M5 8H14M14 8L11 5M14 8L11 11" />
      <path d="M15 13H6M6 13L9 10M6 13L9 16" />
    </svg>
  );
}

function ResourceIcon({
  type,
}: {
  type: "analysis" | "brokers" | "glossary" | "tools";
}) {
  if (type === "glossary")
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <path d="M3 3h6.5L17 10.5 10.5 17 3 10.5V3Z" />
      </svg>
    );
  if (type === "tools")
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <rect x="3" y="3" width="14" height="14" rx="2" />
        <path d="M7 8h6M7 11h4" />
      </svg>
    );
  if (type === "analysis")
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <path d="m3 15 4-4 3 2 5-7 2 2" />
      </svg>
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M3 10h4l2-6 2 12 2-6h4" />
    </svg>
  );
}

const resources = [
  { href: "/glossary", label: "Glossary", type: "glossary" as const },
  { href: "/tools", label: "Calculators", type: "tools" as const },
  { href: "/analysis", label: "Analysis", type: "analysis" as const },
  { href: "/brokers", label: "Brokers", type: "brokers" as const },
];

const heroTrustPoints = [
  "Core lessons stay free",
  "No trading signals",
  "Affiliate partners always disclosed",
];

export default function Home() {
  return (
    <main className={styles.page}>
      <a className="pipstart-skip-link" href="#pipstart-skip-heading">
        Skip to content
      </a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="PipStart home">
          PipStart
        </Link>
        <AuthenticatedNavigationProvider>
          <PrimaryNavigation
            analysisLinkClassName={styles.analysisLink}
            showTradingStrategies={smcEnabled()}
            className={styles.navigation}
            menuButtonClassName={styles.menuButton}
            mobileSignInClassName={styles.mobileSignIn}
            openClassName={styles.navigationOpen}
            signInClassName={styles.signIn}
          />
        </AuthenticatedNavigationProvider>
      </header>

      <section className={styles.hero}>
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <p>Structured Forex &amp; crypto education</p>
        </div>
        <h1 id="pipstart-skip-heading" tabIndex={-1}>
          Learn markets with structure, not shortcuts.
        </h1>
        <div className={styles.heroDescription}>
          A complete, free learning path — from what a currency pair is to
          building your own risk-managed trading plan.
        </div>
        <ul className={styles.heroTrust}>
          {heroTrustPoints.map((point) => (
            <li key={point}>
              <span className={styles.trustCheck} aria-hidden="true">
                <CheckIcon />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.schools} aria-label="Learning paths">
        <article className={styles.glowWrap}>
          <div className={styles.glowRing} aria-hidden="true" />
          <div className={styles.schoolCard}>
            <span className={styles.schoolIcon} aria-hidden="true">
              <PathIcon type="forex" />
            </span>
            <p>New to forex?</p>
            <h2>School of Forex</h2>
            <div>
              11 levels, from complete beginner to advanced strategy — at your
              own pace.
            </div>
            <Link href="/learn/forex">Explore all Forex levels →</Link>
          </div>
        </article>
        <article className={styles.glowWrap}>
          <div className={styles.glowRing} aria-hidden="true" />
          <div className={styles.schoolCard}>
            <span className={styles.schoolIcon} aria-hidden="true">
              <PathIcon type="crypto" />
            </span>
            <p>New to crypto?</p>
            <h2>School of Crypto</h2>
            <div>
              10 levels covering Bitcoin, wallets, exchanges and DeFi risk.
            </div>
            <Link href="/learn/crypto">Explore all Crypto levels →</Link>
          </div>
        </article>
      </section>

      <nav className={styles.resources} aria-label="Learning resources">
        {resources.map((resource) => (
          <Link href={resource.href} key={resource.href}>
            <span className={styles.resourceIcon} aria-hidden="true">
              <ResourceIcon type={resource.type} />
            </span>
            <span>{resource.label}</span>
          </Link>
        ))}
      </nav>

      <footer className={styles.footer}>
        <span>PipStart · pipstart.net</span>
        <nav aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/legal/privacy-policy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/cookie-policy">Cookies</Link>
          <Link href="/legal/risk-disclosure">Risk disclosure</Link>
        </nav>
      </footer>
    </main>
  );
}
