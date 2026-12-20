import "@testing-library/jest-dom";
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { examples } from "./examples";
import Automation from "./index";

describe("Automation examples", () => {
  beforeEach(() => {
    // All decisions should still be understandable without the illustration.
    jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    render(<Automation examples={examples} />);
  });

  afterEach(() => {
    window.history.replaceState(null, "", "/");
    jest.restoreAllMocks();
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
    fireEvent.click(screen.getByRole("button", { name: "Usuń numer zamówienia" }));
    window.history.replaceState(null, "", "#match-recap");
    fireEvent(window, new Event("hashchange"));
    expect(screen.getByRole("status").textContent).toContain("oficjalnym wynikiem");
    expect(screen.getByRole<HTMLInputElement>("radio", { name: "Błędy w publikacjach" }).checked).toBe(true);
    const picker = screen.getByRole("combobox");
    if (!(picker instanceof HTMLSelectElement)) throw Error("Expected a native select");
    expect(picker.value).toBe("4");
    expect(screen.getByRole("button", { name: "Zamień wyniki drużyn" })).toBeTruthy();
  });

  it("shows a manual handoff and returns to the original outcome", () => {
    const status = screen.getByRole("status");
    const initial = status.textContent;
    expect(initial).toContain("statusem przesyłki");
    fireEvent.click(screen.getByRole("button", { name: "Usuń numer zamówienia" }));
    expect(status.textContent).toContain("Konsultant");
    fireEvent.click(screen.getByRole("button", { name: "Przywróć numer zamówienia" }));
    expect(status.textContent).toEqual(initial);
  });

  it("resets the exception and keeps both screen layouts on the same example", () => {
    fireEvent.click(screen.getByRole("button", { name: "Usuń numer zamówienia" }));
    fireEvent.click(screen.getByRole("radio", { name: "Przepisywanie faktur" }));
    expect(window.location.hash).toBe("#invoice-validation");
    const picker = screen.getByRole("combobox");
    if (!(picker instanceof HTMLSelectElement)) throw Error("Expected a native select");
    expect(picker.selectedOptions[0].textContent).toEqual("Przepisywanie faktur");
    fireEvent.click(screen.getByRole("button", { name: "Zmień kwotę do zapłaty" }));
    expect(screen.getByRole("status").textContent).toContain("rozbieżnością");
    fireEvent.change(picker, { target: { value: "2" } });
    expect(window.location.hash).toBe("#sales-reporting");
    expect(screen.getByRole<HTMLInputElement>("radio", { name: "Raporty z kilku sklepów" }).checked).toBe(true);
    expect(screen.getByRole("status").textContent).toContain("przygotowuje raport");
  });
});
