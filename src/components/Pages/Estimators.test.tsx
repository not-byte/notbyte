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
  expect(text.value.match(/\[EXAMPLE\] PLN/g)).toHaveLength(2);
  expect(text.value).toContain("Cash payback — No payback");
  expect(text.value).toContain("430.23 %");
  fireEvent.change(screen.getByLabelText("Currency"), { target: { value: "EUR" } });
  expect(row("First-year cash balance")).toEqual(["-8,600EUR"]);
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("does not publish incomplete or invalid calculator values", () => {
  render(<AutomationCalculator lang="pl" />);
  expect(screen.queryByText("Kopiuj założenia i wynik")).toBeNull();
  enter([600, 12, 1, 80, 5000, 300, 102, 5, 5, 50, 0]);
  expect(screen.getByRole("status").textContent).toContain("0 do 100%");
  expect(row("ROI gotówkowe / rok 1")).toEqual(["—"]);
  fireEvent.change(screen.getByLabelText("Wyjątki (%)"), { target: { value: "20" } });
  expect(row("ROI gotówkowe / rok 1")).toEqual(["430,23%"]);
  expect(row("Próg w roku 1 (sprawy / mies.)")).toEqual(["138"]);
});

it("keeps the sample label on partial edits and removes it once all inputs are replaced", () => {
  const { container } = render(<AutomationCalculator lang="en" />);
  const summary = () => container.querySelector("[data-quote-summary]")?.getAttribute("data-quote-summary");
  fireEvent.click(screen.getByText("Load fictional example"));
  fireEvent.change(screen.getByLabelText("Cases per month"), { target: { value: "700" } });
  expect(summary()).toMatch(/^\[EXAMPLE\] /);
  expect(screen.getByText(/Some fields still use example figures/)).toBeTruthy();
  enter([800, 14, 2, 60, 3500, 100, 25, 4, 6, 70, .5]);
  expect(summary()).toContain("800");
  expect(summary()).not.toContain("[EXAMPLE]");
  expect(container.textContent).not.toContain("[EXAMPLE]");
});

it("labels fictional supplier quotes and their export after editing a single amount", async () => {
  const { container } = render(<Providers lang="en"><GuideWorksheet lang="en" /></Providers>);
  fireEvent.click(screen.getByText("Try two example quotes"));
  fireEvent.change(screen.getAllByRole("spinbutton")[0], { target: { value: "4200" } });
  expect(container.textContent).toContain("[EXAMPLE]");
  fireEvent.click(screen.getByText("Copy to spreadsheet"));
  const text = await screen.findByRole("textbox") as HTMLTextAreaElement;
  expect(text.value).toMatch(/^\[EXAMPLE\] /);
  fireEvent.click(screen.getByText("Clear table"));
  expect(container.textContent).not.toContain("[EXAMPLE]");
});

it("retains the sample cost label in exported booking comparisons", async () => {
  const { container } = render(<Providers lang="en"><CostComparison agent={false} /></Providers>);
  fireEvent.click(screen.getByText("Load example costs"));
  fireEvent.change(screen.getByLabelText("Base build (PLN)"), { target: { value: "31000" } });
  expect(container.textContent).toContain("[EXAMPLE]");
  fireEvent.click(screen.getByText("Copy comparison"));
  const text = await screen.findByRole("textbox") as HTMLTextAreaElement;
  expect(text.value).toMatch(/^\[EXAMPLE\] /);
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
  render(<GuideWorksheet lang="en" />);
  enter([1000, 2000, 0, 0, 300, 500, 200, 0, 50, 100, 80, 120, 10, 20]);
  expect(row("One-off")).toEqual(["1,500PLN", "2,500PLN"]);
  expect(row("Year one total")).toEqual(["1,670PLN", "2,840PLN"]);
  expect(row("Year two")).toEqual(["200PLN", "360PLN"]);
  fireEvent.change(screen.getByLabelText("Second language · Quote B"), { target: { value: "" } });
  expect(row("Year one total")).toEqual(["1,670PLN", "—"]);
});

it("shows when a cheaper website quote costs more after renewals and maintenance", () => {
  render(<GuideWorksheet lang="en" />);
  fireEvent.click(screen.getByText("Try two example quotes"));
  expect(row("Two-year total")).toEqual(["14,400PLN", "11,600PLN"]);
  expect(screen.getByText(/Difference after 24 months/).textContent).toContain("2,800 PLN");
  fireEvent.click(screen.getByText("Clear table"));
  expect(row("Two-year total")).toEqual(["—", "—"]);
});

it("loads a named invoice case with usage fees and ignores arbitrary fields in the URL", () => {
  window.history.replaceState({}, "", "?example=invoice&rate=999");
  try {
    render(<AutomationCalculator lang="en" />);
    expect(row("First-year cash balance")).toEqual(["1,960PLN"]);
    expect(row("Cautious case · first-year cash balance")).toEqual(["-1,016PLN"]);
    expect(row("Paid hours to replace / month")).toEqual(["8.21h"]);
    expect(screen.getByText(/To cover costs in a year/).textContent).toContain("20.5 h");
    expect(row("Setup budget for a 12-month payback")).toEqual(["6,960PLN"]);
    fireEvent.change(screen.getByLabelText("Usage cost per case"), { target: { value: "1" } });
    expect(row("First-year cash balance")).toEqual(["-920PLN"]);
    expect(row("Monthly running costs")).toEqual(["480PLN"]);
  } finally {
    window.history.replaceState({}, "", "/");
  }
});

it("keeps typed costs safe from loading an example and compares the extra monthly savings", () => {
  render(<CostComparison agent={false} />);
  fireEvent.click(screen.getByText("Load example costs"));
  expect(row("Year one")).toEqual(["PLN42,000.00", "PLN55,000.00"]);
  expect(screen.getByText(/Monthly savings needed/).textContent).toMatch(/1,083.33/);
  fireEvent.change(screen.getByLabelText("Base build (PLN)"), { target: { value: "41000" } });
  expect(screen.queryByText("Load example costs")).toBeNull();
  expect(screen.queryByText("Clear example")).toBeNull();
  expect(row("Year one")).toEqual(["PLN47,000.00", "PLN60,000.00"]);
});

it.each(["pl", "en", "de"] as const)("reproduces the %s report guide after one and two years", lang => {
  window.history.replaceState({}, "", "?example=guide-reports");
  try {
    render(<AutomationCalculator lang={lang} />);
    const currency = lang === "pl" ? "PLN" : "EUR";
    expect(screen.getByRole("combobox")).toHaveProperty("value", currency);
    const results = screen.getAllByRole("cell").map(cell => cell.textContent!.replace(/\s/g, ""));
    expect(results).toContain("0" + currency);
    expect(results).toContain(lang === "en" ? "42.86%" : "42,86%");
    expect(results).toContain(lang === "pl" ? "3600PLN" : lang === "de" ? "1.440EUR" : "1,440EUR");
    fireEvent.change(screen.getAllByRole("spinbutton")[0], { target: { value: "10" } });
    expect(screen.getAllByRole("cell").some(cell => cell.textContent?.startsWith("72 "))).toBe(true);
  } finally {
    window.history.replaceState({}, "", "/");
  }
});
