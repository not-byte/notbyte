import "@testing-library/jest-dom";
import { describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { menuPanels } from "./MenuPanel";
import { solutionList } from "@/lib/data/servicePricing";
import { guideDirectory } from "@/lib/data/guideDirectory";
import { getServices } from "@/lib/data/services";
import { locales, localize } from "@/lib/i18n";
import Providers from "@/lib/providers";
import { navigation } from "./copy";
import NavigationMenu from "./NavigationMenu";

function openPanel(trigger: HTMLElement) {
  fireEvent.click(trigger);
  expect(trigger.closest("details")?.open).toBe(true);
  const panel = document.getElementById(trigger.getAttribute("aria-controls") ?? "");
  if (!panel) throw new Error("Missing panel referenced by aria-controls");
  return within(panel).getAllByRole("link");
}

describe("Navigation dropdowns", () => {
  it.each(locales)("links to all services and projects in %s and opens one panel at a time", (lang) => {
    render(<Providers lang={lang}><NavigationMenu panels={menuPanels(lang)} /></Providers>);
    const services = screen.getByText(navigation[lang].services, { selector: "summary" });
    const guides = screen.getByText(navigation[lang].guides, { selector: "summary" });
    const servicePaths = getServices(lang).map(({ path }) => localize(lang, path));
    const links = openPanel(services).map(link => link.getAttribute("href"));
    expect(links).toEqual(expect.arrayContaining([
      ...servicePaths,
      ...solutionList(lang).map(item => localize(item.locale, item.path)),
      localize(lang, "/uslugi"), localize(lang, "/#pricing"),
    ]));
    expect(screen.getByText(navigation[lang].projects).getAttribute("href")).toBe(localize(lang, "/realizacje"));
    const guideLinks = openPanel(guides).map(link => link.getAttribute("href"));
    const directory = guideDirectory(lang);
    expect(guideLinks.slice(0, 5)).toEqual([
      localize(lang, "/poradniki"), ...directory[0].guides.map(item => localize(lang, item.path)), localize(lang, "/poradniki#tools"),
    ]);
    const articles = directory.flatMap(group => group.guides.map(item => localize(lang, item.path)));
    expect(guideLinks.filter(link => link && articles.includes(link))).toEqual(articles);
    expect(services.closest("details")?.open).toBe(false);
    fireEvent.click(guides);
    expect(guides.closest("details")?.open).toBe(false);
  });

  it("opens on the first press and keeps a mobile disclosure open across renders", () => {
    const { rerender } = render(<NavigationMenu panels={menuPanels("pl")} />);
    const toggle = screen.getByText(navigation.pl.open).closest("summary")!;
    expect(toggle.getAttribute("aria-controls")).toBe("primary-links");
    fireEvent.click(toggle);
    rerender(<NavigationMenu panels={menuPanels("pl")} />);
    expect(toggle.closest("details")?.open).toBe(true);
    const trigger = screen.getByText(navigation.pl.services, { selector: "summary" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(document.activeElement).toBe(document.querySelector("#nav-services a"));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger.closest("details")?.open).toBe(false);
    expect(toggle.closest("details")?.open).toBe(true);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle.closest("details")?.open).toBe(false);
    expect(document.activeElement).toBe(toggle);
  });

  it("returns focus to the trigger on Escape", () => {
    render(<NavigationMenu panels={menuPanels("pl")} />);
    const trigger = screen.getByText("Usługi", { selector: "summary" });
    const [link] = openPanel(trigger);
    link.focus();
    fireEvent.keyDown(link, { key: "Escape" });
    expect(trigger.closest("details")?.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("dismisses the panel on an outside press or a link selection", () => {
    render(<NavigationMenu panels={menuPanels("pl")} />);
    const trigger = screen.getByText("Poradniki", { selector: "summary" });
    openPanel(trigger);
    fireEvent.pointerDown(document.body);
    expect(trigger.closest("details")?.open).toBe(false);

    const [link] = openPanel(trigger);
    link.addEventListener("click", event => event.preventDefault());
    fireEvent.click(link);
    expect(trigger.closest("details")?.open).toBe(false);
  });
});
