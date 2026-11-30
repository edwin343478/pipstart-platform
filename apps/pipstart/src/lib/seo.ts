import type { Metadata } from "next";

export const siteUrl = "https://pipstart.net";
export const defaultSocialImage = `${siteUrl}/opengraph-image`;

function brandedTitle(title: string) {
  return { absolute: `${title} | PipStart` } as const;
}

export type SeoEntry = {
  description: string;
  path: `/${string}` | "/";
  title: string;
};

export const seoEntries = [
  {
    path: "/",
    title: "Forex and Crypto Education",
    description:
      "Learn Forex and cryptocurrency through structured lessons, practical calculators and risk-conscious market education.",
  },
  {
    path: "/start-here",
    title: "Start Here",
    description:
      "Choose a structured PipStart learning path and begin with the foundations.",
  },
  {
    path: "/about",
    title: "About",
    description: "Learn about PipStart's structured educational approach.",
  },
  {
    path: "/contact",
    title: "Contact",
    description:
      "Contact information and support guidance for PipStart learners.",
  },
  {
    path: "/authors/pipstart-editorial-team",
    title: "PipStart Editorial Team",
    description:
      "Meet the team responsible for maintaining PipStart's educational market content.",
  },
  {
    path: "/faq",
    title: "Frequently Asked Questions",
    description:
      "Find clear answers about PipStart lessons, calculators, progress, educational limits and affiliate links.",
  },
  {
    path: "/learn/forex",
    title: "Learn Forex",
    description:
      "Follow a structured Forex curriculum from market foundations through risk management and strategy.",
  },
  {
    path: "/learn/forex/level-1",
    title: "Forex Kindergarten",
    description:
      "Learn currency pairs, pips, lots, spreads, sessions and Forex market participants.",
  },
  {
    path: "/learn/forex/level-1/forex-kindergarten",
    title: "Forex Kindergarten Course",
    description:
      "Explore the Forex Kindergarten course and its published foundation modules.",
  },
  {
    path: "/learn/forex/level-1/forex-kindergarten/forex-foundations",
    title: "Forex Foundations Module",
    description:
      "Study currency pairs, prices, trade sizes, sessions and market participants in order.",
  },
  {
    path: "/learn/crypto",
    title: "Learn Cryptocurrency",
    description:
      "Follow a structured cryptocurrency curriculum from Bitcoin foundations through security and risk.",
  },
  {
    path: "/learn/crypto/level-1",
    title: "Bitcoin Foundations",
    description:
      "Learn what Bitcoin is and how its decentralized network records transactions.",
  },
  {
    path: "/learn/crypto/level-1/bitcoin",
    title: "Bitcoin Course",
    description:
      "Explore the Bitcoin course and its published foundation modules.",
  },
  {
    path: "/learn/crypto/level-1/bitcoin/bitcoin-foundations",
    title: "Bitcoin Foundations Module",
    description:
      "Begin with Bitcoin's purpose, decentralized network and core ideas.",
  },
  // SMC-a: listed in the sitemap only while the SMC path is visible (sitemap.ts).
  {
    path: "/trading-strategies",
    title: "Trading Strategies",
    description:
      "Learn trading strategies one rule at a time, starting with Smart Money Concepts.",
  },
  {
    path: "/learn/smc",
    title: "Learn Smart Money Concepts",
    description:
      "Follow a structured Smart Money Concepts curriculum from market structure and liquidity to a tested trading plan.",
  },
  {
    path: "/analysis",
    title: "Market Analysis",
    description:
      "Educational Forex and cryptocurrency market commentary designed to build understanding, not call trades.",
  },
  {
    path: "/economic-calendar",
    title: "Economic Calendar",
    description:
      "Explore economic announcements with a TradingView calendar, beginner-friendly event explanations and official release sources. Educational, not trading signals.",
  },
  {
    path: "/glossary",
    title: "Forex Glossary",
    description: "Plain-language explanations of essential Forex terminology.",
  },
  {
    path: "/glossary/crypto",
    title: "Crypto Glossary",
    description:
      "Plain-language explanations of essential cryptocurrency terminology.",
  },
  {
    path: "/brokers",
    title: "Forex Broker Directory",
    description:
      "Explore broker listings with clear verification status, affiliate disclosures and risk information. A listing is not a recommendation.",
  },
  {
    path: "/tools",
    title: "Trading Calculators",
    description:
      "Free calculators for position sizing, pip value, margin, drawdown and trading risk.",
  },
  {
    path: "/tools/position-size-calculator",
    title: "Forex Position Size Calculator",
    description:
      "Calculate a risk-based Forex position size using balance, risk percentage and stop distance.",
  },
  {
    path: "/tools/pip-value-calculator",
    title: "Pip Value Calculator",
    description:
      "Calculate the value of a pip for a Forex position and account currency.",
  },
  {
    path: "/tools/risk-reward-calculator",
    title: "Risk-to-Reward Calculator",
    description:
      "Compare potential trading loss and gain before entering a position.",
  },
  {
    path: "/tools/profit-loss-calculator",
    title: "Profit and Loss Calculator",
    description: "Estimate a trade result between entry and exit prices.",
  },
  {
    path: "/tools/margin-calculator",
    title: "Forex Margin Calculator",
    description:
      "Estimate the margin required to open a leveraged Forex position.",
  },
  {
    path: "/tools/drawdown-calculator",
    title: "Drawdown Calculator",
    description:
      "Measure account drawdown and the gain needed to recover from a loss.",
  },
  {
    path: "/tools/gain-recovery-calculator",
    title: "Gain Recovery Calculator",
    description:
      "Estimate the compounded gain and periods needed to recover a trading loss.",
  },
  {
    path: "/tools/crypto-position-size-calculator",
    title: "Crypto Position Size Calculator",
    description:
      "Calculate a cryptocurrency position size using account risk and stop distance.",
  },
  {
    path: "/tools/dollar-cost-averaging-calculator",
    title: "Dollar-Cost Averaging Calculator",
    description:
      "Explore recurring cryptocurrency purchases across changing prices.",
  },
  {
    path: "/tools/compound-growth-illustration",
    title: "Compound Growth Illustration",
    description:
      "Explore hypothetical compound growth with recurring contributions.",
  },
  {
    path: "/legal/privacy-policy",
    title: "Privacy Policy",
    description: "How PipStart handles learning progress and visitor data.",
  },
  {
    path: "/legal/terms",
    title: "Terms of Use",
    description: "Terms governing use of PipStart educational content.",
  },
  {
    path: "/legal/cookie-policy",
    title: "Cookie Policy",
    description: "Information about browser storage and cookies on PipStart.",
  },
  {
    path: "/legal/risk-disclosure",
    title: "Risk Disclosure",
    description: "Important Forex and cryptocurrency risk information.",
  },
] as const satisfies readonly SeoEntry[];

export function createPageMetadata(path: SeoEntry["path"]): Metadata {
  const entry = seoEntries.find((candidate) => candidate.path === path);
  if (!entry) throw new Error(`Missing SEO entry for ${path}`);

  return {
    title: brandedTitle(entry.title),
    description: entry.description,
    alternates: { canonical: entry.path },
    openGraph: {
      title: entry.title,
      description: entry.description,
      type: "website",
      url: entry.path,
      siteName: "PipStart",
      images: [
        {
          url: defaultSocialImage,
          width: 1200,
          height: 630,
          alt: "PipStart structured Forex and cryptocurrency education",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [defaultSocialImage],
    },
  };
}

export function createDynamicPageMetadata(
  entry: SeoEntry,
  image = defaultSocialImage,
): Metadata {
  return {
    title: brandedTitle(entry.title),
    description: entry.description,
    alternates: { canonical: entry.path },
    openGraph: {
      title: entry.title,
      description: entry.description,
      type: "website",
      url: entry.path,
      siteName: "PipStart",
      images: [{ url: image, width: 1200, height: 630, alt: entry.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [image],
    },
  };
}

export function createDynamicMetadata(
  entry: SeoEntry,
  image = defaultSocialImage,
): Metadata {
  return {
    title: brandedTitle(entry.title),
    description: entry.description,
    alternates: { canonical: entry.path },
    openGraph: {
      ...entry,
      type: "article",
      url: entry.path,
      siteName: "PipStart",
      images: [{ url: image, width: 1200, height: 630, alt: entry.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [image],
    },
  };
}

export type BreadcrumbJsonLdItem = { name: string; path: string };

export function createBreadcrumbJsonLd(items: readonly BreadcrumbJsonLdItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).href,
    })),
  };
}

export type ArticleJsonLdInput = {
  authorName: string;
  authorPath: string;
  dateModified: string;
  datePublished: string;
  description: string;
  headline: string;
  image: string;
  path: string;
};

export function createArticleJsonLd(input: ArticleJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    image: input.image,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    mainEntityOfPage: new URL(input.path, siteUrl).href,
    author: {
      "@type": "Organization",
      name: input.authorName,
      url: new URL(input.authorPath, siteUrl).href,
    },
    publisher: { "@type": "Organization", name: "PipStart" },
  };
}
