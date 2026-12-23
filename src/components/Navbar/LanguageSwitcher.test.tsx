import "@testing-library/jest-dom";
import { afterEach, describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { localeCookie } from "@/lib/i18n";
import Providers from "@/lib/providers";
import LanguageSwitcher from "./LanguageSwitcher";

afterEach(() => {
  document.cookie = `${localeCookie}=; Max-Age=0; Path=/`;
  window.history.replaceState(null, "", "/");
});

describe("Language switcher", () => {
  it("links to equivalent pages and saves only an explicit selection", () => {
    const path = "/de/ratgeber/kosten-firmenwebsite";
    window.history.replaceState(null, "", path);
    render(<Providers lang="de"><LanguageSwitcher pathname={path} /></Providers>);
    fireEvent.click(screen.getByLabelText("DE · Sprache ändern"));
    expect(screen.getByRole("link", { name: "Deutsch" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Polski" }).getAttribute("href")).toBe("/pl/poradniki/ile-kosztuje-strona-internetowa");
    expect(document.cookie).toBe("");
    window.history.replaceState(null, "", path + "?ref=web#example");
    const link = screen.getByRole("link", { name: "English" });
    link.addEventListener("click", event => event.preventDefault());
    fireEvent.click(link);
    expect(link.getAttribute("href")).toBe("/en/guides/business-website-cost?ref=web#example");
    expect(document.cookie).toBe(`${localeCookie}=en`);
  });

  it("keeps the same fallback before and after hydration on an invalid language alias", () => {
    window.history.replaceState(null, "", "/en/realizacje");
    render(<Providers lang="en"><LanguageSwitcher pathname="/en/realizacje" /></Providers>);
    fireEvent.click(document.querySelector("summary")!);
    const link = screen.getByRole("link", { name: "Polski" });
    expect(link.getAttribute("href")).toBe("/pl");
    link.addEventListener("click", event => event.preventDefault());
    fireEvent.click(link);
    expect(link.getAttribute("href")).toBe("/pl");
  });

  it("closes on Escape without setting a preference", () => {
    render(<LanguageSwitcher pathname="/pl" />);
    const summary = screen.getByLabelText("PL · Zmień język");
    fireEvent.click(summary);
    const option = screen.getByRole("link", { name: "English" });
    fireEvent.keyDown(option, { key: "Escape" });
    expect(summary.closest("details")?.open).toBe(false);
    expect(document.activeElement).toBe(summary);
    expect(document.cookie).toBe("");
  });
});
