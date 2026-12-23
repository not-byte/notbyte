import { afterEach, beforeEach, describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { examples } from "./examples";
import Automation from "./index";

describe("Automation examples", () => {
  beforeEach(() => {
    render(<Automation examples={examples} />);
  });

  afterEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("keeps every demo in sync when replaying and fixing an exception", () => {
    for (const { area, issue, exception, reset, result } of examples) {
      fireEvent.click(screen.getByRole("radio", { name: area }));
      fireEvent.click(screen.getByRole("button", { name: issue }));
      fireEvent.click(screen.getByRole("button", { name: "Odtwórz ponownie" }));
      expect(screen.getByRole("status").textContent).toBe(exception);
      expect(document.querySelector('[data-blocked="true"]')?.children.length).toBeGreaterThan(0);
      fireEvent.click(screen.getByRole("button", { name: reset }));
      expect(screen.getByRole("status").textContent).toBe(result);
    }
  });

  it("includes each workflow, exception and metric once without selecting it", () => {
    for (const { slug, result, exception, measure } of examples) {
      const article = document.getElementById(slug);
      expect(article?.textContent).toContain(result);
      expect(article?.textContent).toContain(exception);
      expect(article?.textContent).toContain(measure);
      expect(screen.getAllByText(result)).toHaveLength(1);
      expect(screen.getAllByText(exception)).toHaveLength(1);
    }
    expect(screen.getAllByRole("status")).toHaveLength(1);
  });

  it("follows a workflow link and resets the previous exception", () => {
    fireEvent.click(screen.getByRole("button", { name: "Dodaj numer #2059" }));
    window.history.replaceState(null, "", "#match-recap");
    fireEvent(window, new Event("hashchange"));
    expect(screen.getByRole("status").textContent).toContain("oficjalnym wynikiem");
    expect(screen.getByRole<HTMLInputElement>("radio", { name: "Sprawdzanie relacji AI" }).checked).toBe(true);
    expect(screen.getByRole("combobox").querySelector("option:checked")?.getAttribute("value")).toBe("5");
    expect(screen.getByRole("button", { name: "Popraw wynik" })).toBeTruthy();
  });

  it("holds a reminder when a payment has no invoice reference", () => {
    fireEvent.click(screen.getByRole("radio", { name: "Przypomnienia o płatności" }));
    expect(window.location.hash).toBe("#payment-reminders");
    expect(screen.getByRole("status").textContent).toContain("wstrzymuje wysyłkę");
    fireEvent.click(screen.getByRole("button", { name: "Przypisz wpłatę do #1046" }));
    expect(screen.getByRole("status").textContent).toContain("wysyła klientowi");
  });

  it("shows a manual handoff and returns to the original outcome", () => {
    const status = screen.getByRole("status");
    const initial = status.textContent;
    expect(initial).toContain("statusem przesyłki");
    fireEvent.click(screen.getByRole("button", { name: "Dodaj numer #2059" }));
    expect(status.textContent).toContain("Konsultant");
    fireEvent.click(screen.getByRole("button", { name: "Usuń numer zamówienia" }));
    expect(status.textContent).toEqual(initial);
  });

  it("resets the exception and keeps both screen layouts on the same example", () => {
    fireEvent.click(screen.getByRole("button", { name: "Dodaj numer #2059" }));
    fireEvent.click(screen.getByRole("radio", { name: "Obsługa faktur" }));
    expect(window.location.hash).toBe("#invoice-validation");
    const picker = screen.getByRole("combobox");
    expect(picker.querySelector("option:checked")?.textContent).toEqual("Obsługa faktur");
    expect(screen.getByText("19")).toBeTruthy();
    expect(screen.getByText("#1049")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Odtwórz ponownie" }));
    expect(window.location.hash).toBe("#invoice-validation");
    fireEvent.click(screen.getByRole("button", { name: "Popraw kwotę na fakturze #1049" }));
    expect(screen.getByRole("status").textContent).toContain("Wszystkie 20");
    expect(screen.getByText("20")).toBeTruthy();
    expect(screen.queryByText("#1049")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Przywróć błędną kwotę" }));
    expect(screen.getByText("19")).toBeTruthy();
    fireEvent.change(picker, { target: { value: "2" } });
    expect(window.location.hash).toBe("#sales-reporting");
    expect(screen.getByRole<HTMLInputElement>("radio", { name: "Raporty sprzedaży" }).checked).toBe(true);
    expect(screen.getByRole("status").textContent).toContain("przygotowuje raport");
  });
});
