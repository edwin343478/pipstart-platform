"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useLearnerNavigationAction } from "./learner-navigation-context";

type NavigationItem = {
  /** Needs a full page load, e.g. a route with its own security policy. */
  documentNavigation?: boolean;
  emphasized?: boolean;
  href: `/${string}`;
  label: string;
};
const navigationItems: readonly NavigationItem[] = [
  { href: "/start-here", label: "Start Here" },
  { href: "/learn/forex", label: "Learn Forex" },
  { href: "/learn/crypto", label: "Learn Crypto" },
  { href: "/analysis", label: "Analysis", emphasized: true },
  // The calendar's CSP is set per document, so it must not be a client-side transition.
  { href: "/economic-calendar", label: "Calendar", documentNavigation: true },
  { href: "/glossary", label: "Glossary" },
  { href: "/tools", label: "Tools" },
  { href: "/brokers", label: "Brokers" },
  { href: "/faq", label: "FAQ" },
];

// The Trading Strategies hub sits after the two learning paths.
const withTradingStrategies: readonly NavigationItem[] = [
  ...navigationItems.slice(0, 3),
  { href: "/trading-strategies", label: "Trading Strategies" },
  ...navigationItems.slice(3),
];

type PrimaryNavigationProps = {
  analysisLinkClassName?: string;
  /** SMC-a: the Trading Strategies link, shown only while the SMC path is visible. */
  showTradingStrategies?: boolean;
  className?: string;
  menuButtonClassName?: string;
  mobileSignInClassName?: string;
  openClassName?: string;
  signInClassName?: string;
};

export function PrimaryNavigation({
  analysisLinkClassName,
  showTradingStrategies = false,
  className,
  menuButtonClassName,
  mobileSignInClassName,
  openClassName,
  signInClassName,
}: PrimaryNavigationProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const learnerNavigationAction = useLearnerNavigationAction();
  const accountAction = learnerNavigationAction ?? {
    href: "/login",
    label: "Log in",
  };
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !navigationRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);
  const navigationClassName = [className, open ? openClassName : undefined]
    .filter(Boolean)
    .join(" ");
  return (
    <>
      <Link className={mobileSignInClassName} href={accountAction.href}>
        {accountAction.label}
      </Link>
      <button
        ref={menuButtonRef}
        type="button"
        className={menuButtonClassName}
        aria-controls="primary-navigation"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="sr-only">Menu</span>
        <svg aria-hidden="true" viewBox="0 0 20 20">
          <path d={open ? "M4 4l12 12M16 4 4 16" : "M3 5h14M3 10h14M3 15h14"} />
        </svg>
      </button>
      <nav
        ref={navigationRef}
        id="primary-navigation"
        className={navigationClassName}
        aria-label="Primary navigation"
      >
        {(showTradingStrategies ? withTradingStrategies : navigationItems).map(
          (item) =>
            item.documentNavigation ? (
              <a
                href={item.href}
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link
                className={item.emphasized ? analysisLinkClassName : undefined}
                href={item.href}
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
                {item.emphasized ? (
                  <svg aria-hidden="true" viewBox="0 0 20 20">
                    <path d="m5 8 5 5 5-5" />
                  </svg>
                ) : null}
              </Link>
            ),
        )}
        <Link
          className={signInClassName}
          href={accountAction.href}
          onClick={() => setOpen(false)}
        >
          {accountAction.label}
        </Link>
      </nav>
    </>
  );
}
