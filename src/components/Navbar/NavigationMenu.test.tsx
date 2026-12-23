import "@testing-library/jest-dom";
import { describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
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
    render(<Providers lang={lang}><NavigationMenu /></Providers>);
    const services = screen.getByText(navigation[lang].services, { selector: "summary" });
    const projects = screen.getByText(navigation[lang].projects, { selector: "summary" });
    const servicePaths = getServices(lang).map(({ path }) => localize(lang, path));
    servicePaths.splice(2, 0, localize(lang, "/#pricing"));
    const projectPaths = ["/realizacje", ...getSmallProjects(lang).map(({ id }) => `/projects/${id}`)];

    expect(openPanel(services).map(link => link.getAttribute("href"))).toEqual(servicePaths);
    expect(openPanel(projects).map(link => link.getAttribute("href"))).toEqual(
      expect.arrayContaining(projectPaths.map(path => localize(lang, path)))
    );
    expect(services.closest("details")?.open).toBe(false);
    fireEvent.click(projects);
    expect(projects.closest("details")?.open).toBe(false);
  });

  it("opens on the first press and keeps a mobile disclosure open across renders", () => {
    const { rerender } = render(<NavigationMenu />);
    const toggle = screen.getByText(navigation.pl.open).closest("summary")!;
    expect(toggle.getAttribute("aria-controls")).toBe("primary-links");
    fireEvent.click(toggle);
    rerender(<NavigationMenu />);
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
    render(<NavigationMenu />);
    const trigger = screen.getByText("Usługi", { selector: "summary" });
    const [link] = openPanel(trigger);
    link.focus();
    fireEvent.keyDown(link, { key: "Escape" });
    expect(trigger.closest("details")?.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("dismisses the panel on an outside press or a link selection", () => {
    render(<NavigationMenu />);
    const trigger = screen.getByText("Realizacje", { selector: "summary" });
    openPanel(trigger);
    fireEvent.pointerDown(document.body);
    expect(trigger.closest("details")?.open).toBe(false);

    const [link] = openPanel(trigger);
    link.addEventListener("click", event => event.preventDefault());
    fireEvent.click(link);
    expect(trigger.closest("details")?.open).toBe(false);
  });
});
