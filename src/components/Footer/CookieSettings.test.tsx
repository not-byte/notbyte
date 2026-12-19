import "@testing-library/jest-dom";
import { afterEach, describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import Providers from "@/lib/providers";
import { readPreference } from "@/lib/preferences";
import ThemeSwitch from "../shared/ThemeSwitch-debug";
import CookieSettings from "./CookieSettings";

function visit() {
  document.documentElement.classList.add("dark");
  return render(
    <Providers>
      <CookieSettings />
      <ThemeSwitch />
    </Providers>
  );
}

afterEach(() => {
  document.cookie = "notbyte_preferences=; Path=/; Max-Age=0";
  document.documentElement.classList.remove("dark");
});

describe("Cookie settings", () => {
  it("only keeps the decision when optional storage is declined", () => {
    const first = visit();
    expect(document.cookie).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Tylko niezbędne" }));
    fireEvent.click(screen.getByRole("button", { name: /jasny motyw/ }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(readPreference()).toBe("essential");
    first.unmount();
    visit();
    expect(screen.queryByText("Pliki cookie")).toBeNull();
    expect(screen.getByRole("button", { name: "Ustawienia cookies" })).toBeTruthy();
  });

  it("saves the current theme only after opt-in and follows later changes", () => {
    visit();
    fireEvent.click(screen.getByRole("button", { name: /jasny motyw/ }));
    expect(document.cookie).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Zapamiętaj motyw" }));
    expect(readPreference()).toBe("light");
    fireEvent.click(screen.getByRole("button", { name: /ciemny motyw/ }));
    expect(readPreference()).toBe("dark");
  });
});
