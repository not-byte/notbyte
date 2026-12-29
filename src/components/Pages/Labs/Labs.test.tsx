import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server.node";
import { experiments, internalWork, labCopy, labIds } from "@/lib/data/labs";
import { locales } from "@/lib/i18n";
import { publicPages } from "@/lib/publicPages";
import { asMarkdown } from "@/lib/markdown";
import Providers from "@/lib/providers";
import { LabTrial } from "./LabTrial";

jest.mock("@/components/Header", () => () => null);
jest.mock("@/components/shared/ContactLink", () => () => null);
const { default: LabsPage } = jest.requireActual<typeof import("./index")>("./index");

describe("Labs presentation", () => {
  it.each(locales)("keeps fictional results out of case studies and marks them in HTML and Markdown in %s", lang => {
    const { container } = render(<Providers lang={lang}><LabsPage lang={lang} /></Providers>);
    const entry = publicPages.find(page => page.lang === lang && page.kind === "labsPage")!;
    const markdown = asMarkdown(entry);
    const copy = labCopy(lang);
    const items = experiments(lang);
    expect(container.querySelector("h1")?.textContent).toBe(copy.heading);
    expect(markdown).toContain(copy.disclaimer);
    expect(container.querySelector("#pilot [data-nosnippet]")?.textContent).toBe("[EXAMPLE] " + copy.pilotTerms);
    expect(markdown).toContain("[EXAMPLE] " + copy.pilotTerms);
    const portfolio = publicPages.find(page => page.kind === "portfolioPage" && page.lang === lang)!;
    const portfolioMarkdown = asMarkdown(portfolio);
    for (const id of labIds) {
      const trial = container.querySelector("article[aria-labelledby='" + id + "-title']")!;
      const details = trial.querySelectorAll("[data-nosnippet]");
      expect(details.length).toBeGreaterThanOrEqual(4);
      for (const detail of details) expect(detail.textContent).toContain("[EXAMPLE]");
      expect(details[0].textContent).toBe("[EXAMPLE] " + items[id].scenario);
      expect(trial.querySelector("details p")?.textContent).toBe("[EXAMPLE] " + items[id].project);
      expect(portfolioMarkdown).toContain("[EXAMPLE] " + items[id].project);
      expect(markdown).toContain("[EXAMPLE] " + items[id].project);
      expect(markdown).toContain("[EXAMPLE] " + items[id].scenario);
      expect(markdown).toContain("[EXAMPLE] " + items[id].rule);
      expect(trial.querySelector("a[href*='?example=']")).toBeTruthy();
      fireEvent.click(screen.getByRole("link", { name: items[id].name }));
      expect(document.getElementById(id)?.dataset.active).toBe("true");
      expect(screen.getByRole("link", { name: items[id].name }).getAttribute("aria-current")).toBe("location");
    }
    const summaries = container.querySelectorAll("#inside details");
    expect(summaries).toHaveLength(internalWork(lang).length);
    internalWork(lang).forEach(({ detail }, index) => {
      expect(summaries[index].querySelector("p")?.textContent).toBe("[EXAMPLE] " + detail);
      expect(markdown).toContain("[EXAMPLE] " + detail);
    });
    expect(portfolioMarkdown).not.toContain(copy.pilotTerms);
  });

  it.each(labIds)("disables %s edits until hydration and supports preset changes and reset", id => {
    const item = experiments("en")[id];
    const trial = <LabTrial id={id} lang="en" source={item.source} route={item.route} />;
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(trial);
    expect(container.querySelector("fieldset")?.disabled).toBe(true);
    render(trial, { container, hydrate: true });
    expect(container.querySelector("fieldset")?.disabled).toBe(false);
    const status = within(container).getByRole("status");
    const initial = status.textContent;
    expect(initial).toContain("[EXAMPLE]");
    const buttons = within(container).getAllByRole("button");
    fireEvent.click(buttons[1]);
    expect(status.textContent).not.toEqual(initial);
    expect(status.textContent).toContain("Ready");
    fireEvent.click(buttons[3]);
    expect(status.textContent).toEqual(initial);
  });
});
