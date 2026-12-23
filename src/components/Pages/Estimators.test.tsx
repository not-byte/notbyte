import { expect, it } from "@jest/globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Providers from "@/lib/providers";
import AutomationCalculator from "./AutomationCalculator";
import GuideWorksheet from "./GuideWorksheet";
import CostComparison from "./Services/CostComparison";

function enter(values: number[]) {
  const inputs = screen.getAllByRole("spinbutton");
  expect(inputs).toHaveLength(values.length);
  inputs.forEach((element, index) => fireEvent.change(element, { target: { value: String(values[index]) } }));
}

function row(label: string) {
  const tr = screen.getByRole("rowheader", { name: label }).closest("tr")!;
  return within(tr).getAllByRole("cell").map(td => td.textContent?.replace(/\s/g, ""));
}

it("keeps a cash and time comparison private and provides a copy fallback", async () => {
  render(<Providers lang="en"><AutomationCalculator lang="en" /></Providers>);
  fireEvent.click(screen.getByText("Load fictional example"));
  expect(row("First-year cash ROI")).toEqual(["430.23%"]);
  expect(row("First-year ROI on time saved")).toEqual(["960.47%"]);
  fireEvent.click(screen.getByText("Keep result and edit inputs"));
  fireEvent.change(screen.getByLabelText("Share cutting cash costs (%)"), { target: { value: "0" } });
  expect(row("Cash payback")).toEqual(["1.43months", "Nopayback"]);
  expect(row("First-year cash balance")).toEqual(["37,000PLN", "-8,600PLN"]);
  fireEvent.click(screen.getByText("Copy inputs and results"));
  const text = await screen.findByRole("textbox") as HTMLTextAreaElement;
  expect(text.value).toContain("Cash payback — No payback");
  expect(text.value).toContain("430.23 %");
  fireEvent.change(screen.getByLabelText("Currency"), { target: { value: "EUR" } });
  expect(row("First-year cash balance")).toEqual(["-8,600EUR"]);
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("does not publish incomplete or invalid calculator values", () => {
  render(<AutomationCalculator lang="pl" />);
  expect(screen.queryByText("Kopiuj założenia i wynik")).toBeNull();
  enter([600, 12, 1, 80, 5000, 300, 102, 5, 5, 50]);
  expect(screen.getByRole("status").textContent).toContain("0 do 100%");
  expect(row("ROI gotówkowe / rok 1")).toEqual(["—"]);
  fireEvent.change(screen.getByLabelText("Wyjątki (%)"), { target: { value: "20" } });
  expect(row("ROI gotówkowe / rok 1")).toEqual(["430,23%"]);
  expect(row("Próg w roku 1 (sprawy / mies.)")).toEqual(["138"]);
});

it("separates infrastructure, service fees and model usage in both variants", () => {
  render(<CostComparison agent />);
  enter([7500, 500, 0.1, 100, 200, 2000, 50]);
  expect(row("Miesięcznie")).toEqual(["350,00zł", "400,00zł"]);
  expect(row("Pierwszy rok")).toEqual(["11700,00zł", "14300,00zł"]);
  expect(row("Kolejny rok")).toEqual(["4200,00zł", "4800,00zł"]);
  fireEvent.change(screen.getByLabelText("Szkice na miesiąc"), { target: { value: "2.5" } });
  expect(row("Pierwszy rok")).toEqual(["—", "—"]);
  expect(screen.queryByText("Kopiuj porównanie")).toBeNull();
});

it("compares booking scopes without adding setup costs again on renewal", () => {
  render(<CostComparison agent={false} />);
  expect(row("Year one")).toEqual(["—", "—"]);
  enter([1000, 50, 200, 300, 20, 10]);
  expect(row("Year one")).toEqual(["PLN1,600.00", "PLN2,460.00"]);
  expect(row("Renewal year")).toEqual(["PLN600.00", "PLN960.00"]);
});

it("compares website quotes independently including the second language and renewals", () => {
  render(<GuideWorksheet lang="en" website />);
  enter([1000, 2000, 0, 0, 300, 500, 200, 0, 50, 100, 80, 120, 10, 20]);
  expect(row("One-off")).toEqual(["1,500PLN", "2,500PLN"]);
  expect(row("Year one total")).toEqual(["1,670PLN", "2,840PLN"]);
  expect(row("Year two")).toEqual(["200PLN", "360PLN"]);
  fireEvent.change(screen.getByLabelText("Second language · Quote B"), { target: { value: "" } });
  expect(row("Year one total")).toEqual(["1,670PLN", "—"]);
});

it("derives workload from the three tasks rather than promising savings", () => {
  render(<GuideWorksheet lang="pl" website={false} />);
  enter([30, 2, 45, 4, 6, 40]);
  const totals = screen.getByRole("table", { name: "Praca przed automatyzacją" });
  expect(within(totals).getAllByRole("cell").map(cell => cell.textContent)).toEqual(["1 h", "3 h", "4 h"]);
});
