import { expect, it } from "@jest/globals";
import { renderToString } from "react-dom/server.node";
import { fireEvent, render, screen } from "@testing-library/react";
import { locales, localize } from "@/lib/i18n";
import { asMarkdown } from "@/lib/markdown";
import { publicPages } from "@/lib/publicPages";
import { isSolution, offerScope, serviceOrder, solutionList, startingPrice } from "@/lib/data/servicePricing";
import GuideChoice from "../GuideChoice";
import { Impact } from "./OfferSections";
import InvoiceDecision from "./InvoiceDecision";

it.each(locales)("lists only published services and marks fallback languages for %s", lang => {
  const links = [...serviceOrder.map(path => ({ path, locale: lang })), ...solutionList(lang)];
  expect(new Set(links.map(entry => entry.path)).size).toBe(10);
  for (const { locale, path } of links) {
    const target = publicPages.find(entry => entry.pathname === localize(locale, path))!;
    expect(target.page.path).toBe(path);
    expect(isSolution(path)).toBe(target.kind === "topic");
    const md = asMarkdown(target);
    expect(md).toContain(startingPrice(locale, path));
    const { scope, extra, weeks } = offerScope(locale, path);
    for (const item of [scope, extra, weeks]) {
      expect(item.length).toBeGreaterThan(0);
      expect(md).toContain(item);
    }
  }
});

it("compares the time, cash and exception mix and opens the corresponding ROI scenario", () => {
  const example = <Impact lang="en" path="/automatyzacja-obiegu-faktur" />;
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(example);
  const option = screen.getByRole("button", { name: "Fewer cases, more exceptions" });
  expect(option.hasAttribute("disabled")).toBe(true);
  expect(screen.getByRole("link").getAttribute("href")).toContain("?example=invoice#demo");
  render(example, { container, hydrate: true });
  expect(option.hasAttribute("disabled")).toBe(false);
  const result = () => screen.getByRole("status").textContent;
  const summary = () => container.querySelector("[data-quote-summary]")?.getAttribute("data-quote-summary");
  expect(result()).toContain("20.5 h");
  expect(result()).toContain("60 cases");
  expect(result()).toContain("580 PLN");
  expect(result()).toContain("1,960 PLN");
  expect(screen.queryByRole("textbox")).toBeNull();
  fireEvent.click(option);
  expect(result()).toContain("14 h");
  expect(result()).toContain("72 cases");
  expect(result()).toContain("-1,016 PLN");
  expect(summary()).toContain("332 PLN");
  expect(screen.getByRole("link").getAttribute("href")).toContain("?example=invoice-low#demo");
});

it("routes a currency mismatch to finance and resets approval when changing examples", () => {
  render(<InvoiceDecision lang="en" />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("Currency");
  click("Refer to finance");
  expect(screen.getByRole("status").textContent).toContain("Payment stays on hold");
  click("Duplicate");
  click("Skip duplicate");
  expect(screen.getByRole("status").textContent).toContain("Only the original");
  click("No PO");
  click("Notify purchasing");
  expect(screen.getByRole("status").textContent).toContain("Purchasing has the request");
  click("Match");
  click("Approve sample invoice");
  expect(screen.getByRole("status").textContent).toContain("ready for an accounting export");
});

it("changes the recommended product test and links to the comparison in the current locale", () => {
  render(<GuideChoice lang="en" />);
  expect(screen.getByRole("status").textContent).toContain("Proof of concept");
  fireEvent.click(screen.getByRole("button", { name: "Will people pay?" }));
  expect(screen.getByRole("status").textContent).toContain("MVP");
  fireEvent.click(screen.getByRole("button", { name: "Can people use it?" }));
  expect(screen.getByRole("status").textContent).toContain("Prototype");
  expect(screen.getByRole("link").getAttribute("href")).toBe("/en/mvp-prototypes#variants");
});
