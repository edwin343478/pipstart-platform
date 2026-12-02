import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PrimaryNavigation } from "./primary-navigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/glossary" }));

// Owner decision, 2026-12-01: Learn and Resources are menus; Trading Strategies,
// Analysis and Brokers keep their own links.
const labelsOf = (markup: string) =>
  [...markup.matchAll(/<(a|button) [^>]*>([^<]+)/g)].map((match) =>
    match[2].trim(),
  );

describe("grouped primary navigation", () => {
  it("shows two menus and three direct links, in order", () => {
    const markup = renderToStaticMarkup(
      <PrimaryNavigation showTradingStrategies />,
    );
    expect(labelsOf(markup)).toEqual([
      "Log in",
      "Learn",
      "Start Here",
      "Learn Forex",
      "Learn Crypto",
      "Trading Strategies",
      "Analysis",
      "Resources",
      "Economic Calendar",
      "Glossary",
      "Tools",
      "FAQ",
      "Brokers",
      "Log in",
    ]);
  });

  it("hides Trading Strategies while the SMC path is hidden", () => {
    const markup = renderToStaticMarkup(<PrimaryNavigation />);
    expect(markup).not.toContain("/trading-strategies");
    expect(markup).toContain('href="/analysis"');
  });

  it("renders each menu as a closed disclosure button with a hidden list", () => {
    const markup = renderToStaticMarkup(<PrimaryNavigation />);
    const buttons = [
      ...markup.matchAll(/<button type="button"[^>]*aria-controls="([^"]+)"/g),
    ].map((match) => match[1]);
    expect(buttons).toHaveLength(3);
    for (const id of buttons.slice(1))
      expect(markup).toMatch(new RegExp(`<ul id="${id}"[^>]*hidden=""`));
    expect(markup.match(/aria-expanded="false"/g)).toHaveLength(3);
  });

  it("describes each menu link and marks the current page and its menu", () => {
    const markup = renderToStaticMarkup(<PrimaryNavigation />);
    for (const href of ["/start-here", "/economic-calendar", "/faq"]) {
      const link = new RegExp(`<a [^>]*href="${href}"[^>]*>`).exec(markup)![0];
      const id = /aria-describedby="([^"]+)"/.exec(link)![1];
      expect(markup).toContain(`id="${id}"`);
    }
    const glossary = /<a [^>]*href="\/glossary"[^>]*>/.exec(markup)![0];
    expect(glossary).toContain('aria-current="page"');
    const resources = /<button [^>]*>Resources/.exec(markup)![0];
    expect(resources).toContain('data-current="true"');
  });
});
