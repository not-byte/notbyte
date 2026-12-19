import "@testing-library/jest-dom";
import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import Providers from "@/lib/providers";
import HarnessDemo from "./index";

// Reduced motion exposes the final state of each run without waiting for timers.
Object.defineProperties(window, {
  matchMedia: {
    value: () => ({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() }),
  },
  IntersectionObserver: {
    value: class {
      observe() {}
      disconnect() {}
    },
  },
});
HTMLElement.prototype.scrollIntoView = jest.fn();

const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });

describe("Tournament score demo", () => {
  it("runs the test in English and retains the sample score", () => {
    render(<Providers lang="en"><HarnessDemo /></Providers>);
    fireEvent.click(button("Introduce a bug"));
    expect(screen.getByRole("status").textContent).toBe("The test caught a bug");
    fireEvent.click(button("Fix and retest"));
    fireEvent.click(button("Try it as an editor"));
    expect(screen.getByText(/Falcons beat the Wolves/).textContent).toContain("Falcons beat the Wolves 82–76");
    fireEvent.click(button("Approve post"));
    expect(screen.getByRole("status").textContent).toBe("Post approved");
  });

  it("explains how to correct a score in German", () => {
    render(<Providers lang="de"><HarnessDemo /></Providers>);
    fireEvent.click(button("Als Redaktion testen"));
    fireEvent.click(button("Gästepunkte ändern"));
    expect(button("Freigabe").disabled).toBe(true);
    expect(screen.getByText(/Korrigieren Sie die Punkte/)).toBeTruthy();
    fireEvent.click(button("Beitrag korrigieren"));
    fireEvent.click(button("Beitrag freigeben"));
    expect(screen.getByRole("status").textContent).toBe("Beitrag freigegeben");
  });

  it("blocks review until the failing test is fixed", () => {
    render(<HarnessDemo />);
    fireEvent.click(button("Wprowadź błąd"));
    expect(screen.getByRole("status").textContent).toBe("Test wykrył błąd");
    expect(button("Przegląd").disabled).toBe(true);
    fireEvent.click(button("Popraw i sprawdź ponownie"));
    expect(button("Przegląd").disabled).toBe(false);
    fireEvent.click(button("Testy"));
    expect(screen.getByRole("status").textContent).toBe("Udane testy 3/3");
  });

  it("asks the editor to fix an incorrect score before approval", () => {
    render(<HarnessDemo />);
    fireEvent.click(button("Wypróbuj jako redaktor"));
    fireEvent.click(button("Zmień wynik gości"));
    expect(screen.getByRole("status").textContent).toBe("Wpis wstrzymany");
    expect(button("Decyzja").disabled).toBe(true);
    expect(screen.queryByRole("button", { name: "Zatwierdź wpis" })).toBeNull();
    fireEvent.click(button("Popraw wpis"));
    expect(screen.getByText(/Falcons pokonali Wolves/).textContent).toContain("Falcons pokonali Wolves 82–76");
    fireEvent.click(button("Zatwierdź wpis"));
    expect(screen.getByRole("status").textContent).toBe("Wpis zatwierdzony");
    fireEvent.click(button("Wróć do testów"));
    expect(button("Wypróbuj jako redaktor")).toBeTruthy();
  });
});
