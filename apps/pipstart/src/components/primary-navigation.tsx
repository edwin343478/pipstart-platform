"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { useLearnerNavigationAction } from "./learner-navigation-context";
import styles from "./primary-navigation.module.css";

type NavigationLink = {
  /** Shown under the label inside a menu group. */
  description?: string;
  /** Needs a full page load, e.g. a route with its own security policy. */
  documentNavigation?: boolean;
  emphasized?: boolean;
  href: `/${string}`;
  label: string;
};
type NavigationGroup = {
  id: string;
  items: readonly NavigationLink[];
  label: string;
};
type NavigationEntry = NavigationLink | NavigationGroup;

// Menu grouping (owner decision, 2026-12-01): Learn and Resources open as menus;
// Trading Strategies, Analysis and Brokers keep their own links.
const learnGroup: NavigationGroup = {
  id: "learn",
  label: "Learn",
  items: [
    {
      href: "/start-here",
      label: "Start Here",
      description: "Choose a path and begin with the foundations",
    },
    {
      href: "/learn/forex",
      label: "Learn Forex",
      description: "From market basics to risk and strategy",
    },
    {
      href: "/learn/crypto",
      label: "Learn Crypto",
      description: "From Bitcoin basics to security and risk",
    },
  ],
};
const resourcesGroup: NavigationGroup = {
  id: "resources",
  label: "Resources",
  items: [
    // The calendar's CSP is set per document, so it must not be a client-side transition.
    {
      href: "/economic-calendar",
      label: "Economic Calendar",
      description: "Upcoming announcements, explained simply",
      documentNavigation: true,
    },
    {
      href: "/glossary",
      label: "Glossary",
      description: "Trading terms in plain language",
    },
    {
      href: "/tools",
      label: "Tools",
      description: "Position size, pip value, margin and risk calculators",
    },
    {
      href: "/faq",
      label: "FAQ",
      description: "Lessons, progress, limits and affiliate links",
    },
  ],
};

function navigationEntries(
  showTradingStrategies: boolean,
): readonly NavigationEntry[] {
  return [
    learnGroup,
    // SMC-a: shown only while the SMC path is visible.
    ...(showTradingStrategies
      ? [{ href: "/trading-strategies", label: "Trading Strategies" } as const]
      : []),
    { href: "/analysis", label: "Analysis", emphasized: true },
    resourcesGroup,
    { href: "/brokers", label: "Brokers" },
  ];
}

function isGroup(entry: NavigationEntry): entry is NavigationGroup {
  return "items" in entry;
}

function isGroupToggle(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    target.closest("[data-navigation-group] > button") !== null
  );
}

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
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const idPrefix = useId();
  const pathname = usePathname();
  const learnerNavigationAction = useLearnerNavigationAction();
  const accountAction = learnerNavigationAction ?? {
    href: "/login",
    label: "Log in",
  };
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open && !openGroup) return;
    const groupElement = () =>
      openGroup
        ? navigationRef.current?.querySelector(
            `[data-navigation-group="${openGroup}"]`,
          )
        : null;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openGroup) {
        // Close the open menu group first and return focus to its button.
        groupElement()?.querySelector<HTMLButtonElement>("button")?.focus();
        setOpenGroup(null);
        return;
      }
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      // Another group's click switches panels atomically. Closing on pointerdown
      // would move its button before pointerup in the mobile accordion.
      if (
        openGroup &&
        !groupElement()?.contains(target) &&
        !isGroupToggle(target)
      )
        setOpenGroup(null);
      if (
        open &&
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
  }, [open, openGroup]);

  const closeAll = () => {
    setOpen(false);
    setOpenGroup(null);
  };
  const navigationClassName = [className, open ? openClassName : undefined]
    .filter(Boolean)
    .join(" ");

  const renderLink = (item: NavigationLink, descriptionId?: string) => {
    const className =
      [
        descriptionId ? styles.groupLink : undefined,
        item.emphasized ? analysisLinkClassName : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined;
    const content = (
      <>
        {item.label}
        {item.emphasized ? (
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="m5 8 5 5 5-5" />
          </svg>
        ) : null}
      </>
    );
    const props = {
      className,
      href: item.href,
      "aria-current": pathname === item.href ? ("page" as const) : undefined,
      "aria-describedby": descriptionId,
      onClick: closeAll,
    };
    return item.documentNavigation ? (
      <a key={item.href} {...props}>
        {content}
      </a>
    ) : (
      <Link key={item.href} {...props}>
        {content}
      </Link>
    );
  };

  const renderGroup = (group: NavigationGroup) => {
    const expanded = openGroup === group.id;
    const listId = `${idPrefix}-${group.id}`;
    const current = group.items.some((item) => item.href === pathname);
    return (
      <div
        key={group.id}
        className={styles.group}
        data-navigation-group={group.id}
        onBlur={(event) => {
          // Close the menu once keyboard focus leaves the group.
          if (
            expanded &&
            event.relatedTarget instanceof Node &&
            !event.currentTarget.contains(event.relatedTarget) &&
            !isGroupToggle(event.relatedTarget)
          )
            setOpenGroup(null);
        }}
      >
        <button
          type="button"
          className={styles.groupButton}
          aria-expanded={expanded}
          aria-controls={listId}
          data-current={current ? "true" : undefined}
          onClick={() =>
            setOpenGroup((value) => (value === group.id ? null : group.id))
          }
        >
          {group.label}
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="m5 8 5 5 5-5" />
          </svg>
        </button>
        <ul id={listId} className={styles.groupPanel} hidden={!expanded}>
          {group.items.map((item, index) => {
            const descriptionId = `${listId}-${index}`;
            return (
              <li key={item.href} className={styles.groupItem}>
                {renderLink(item, descriptionId)}
                <span id={descriptionId} className={styles.groupDescription}>
                  {item.description}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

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
        {navigationEntries(showTradingStrategies).map((entry) =>
          isGroup(entry) ? renderGroup(entry) : renderLink(entry),
        )}
        <Link
          className={signInClassName}
          href={accountAction.href}
          onClick={closeAll}
        >
          {accountAction.label}
        </Link>
      </nav>
    </>
  );
}
