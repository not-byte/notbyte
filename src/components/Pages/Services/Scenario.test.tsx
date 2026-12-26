import { expect, it } from "@jest/globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import ServiceProof from "../ServiceProof";
import Scenario from "./Scenario";

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

const status = () => screen.getByRole("status").textContent;

it("registers an order once, with and without a missing reference", () => {
  render(<ServiceProof lang="en" path="/automatyzacja-procesow" />);
  click("Order");
  expect(status()).toBe("Sent for human review");
  click("Add reference");
  click("Add to register");
  click("Replay email");
  expect(status()).toBe("One record retained");
  expect(screen.getByText("Register · 1")).toBeTruthy();
  click("Start over");
  fireEvent.click(screen.getByRole("checkbox"));
  expect(status()).toBe("Ready to save");
  click("Add to register");
  expect(status()).toBe("Saved #2059");
});

it("compares a rule and a human-reviewed draft for the same order", () => {
  render(<ServiceProof lang="en" path="/agenci-ai" />);
  click("Rule");
  expect(screen.getByText("Rule matched #2048")).toBeTruthy();
  expect(screen.queryByText("AI reply draft")).toBeNull();
  click("Compare with AI");
  expect(screen.getByText(/When will my order #2048 arrive/)).toBeTruthy();
  expect(screen.getByText("AI reply draft")).toBeTruthy();
});

it("queues a failed address update until the warehouse API recovers", () => {
  render(<ServiceProof lang="en" path="/integracje-systemow" />);
  click("Simulate outage");
  expect(status()).toContain("#318 is queued");
  expect(screen.getAllByText("8 Oak Rd")).toHaveLength(3);
  click("Restore API and retry");
  expect(status()).toContain("One order on file");
  expect(screen.getAllByText("8 Oak Rd")).toHaveLength(1);
});

it("routes a fictional request according to the selected language", () => {
  render(<ServiceProof lang="en" path="/tworzenie-stron" />);
  click("Contact");
  const demo = within(screen.getByRole("form", { name: "Enquiry demo" }));
  click("Preview CRM entry");
  expect(demo.getByRole("status").textContent).toContain("EN → international team");
  fireEvent.change(demo.getByRole("combobox"), { target: { value: "PL" } });
  expect(demo.getByRole("status").textContent).toContain("No data sent");
  click("Preview CRM entry");
  expect(demo.getByRole("status").textContent).toContain("PL → local team");
});

it("requires a staff member for a manual booking and resets on switching to the calendar", () => {
  render(<ServiceProof lang="en" path="/mvp-prototypy" />);
  click("Prototype");
  click("Manual");
  click("Request slot");
  click("Approve");
  expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  click("Calendar sync");
  click("Confirm");
  expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
  expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
});

for (const lang of ["pl", "en"] as const) {
  const pl = lang === "pl";
  it(`separates Z-041 from Z-042 and keeps a single entry when mail is replayed in ${lang}`, () => {
    render(<Scenario kind="mail" lang={lang} />);
    expect(screen.getByText(/Z-041-.*\.pdf/).getAttribute("href")).toBe("/Z-041-" + lang.toUpperCase() + ".pdf");
    expect(status()).toContain(pl ? "Brak w PDF" : "Missing from PDF");
    click(pl ? "2. Odpowiedź" : "2. Reply");
    expect(status()).toContain("— → 24");
    expect(status()).toContain(pl ? "Drugi mail kupca" : "Buyer’s second email");
    click(pl ? "Zatwierdź zmianę w CRM (demo)" : "Approve CRM update (demo)");
    click(pl ? "3. Duplikat" : "3. Duplicate");
    expect(status()).toContain("24 → 24");
    click(pl ? "4. Nowy wątek" : "4. New thread");
    expect(status()).toContain("Z-042 · K-27");
    expect(status()).toContain(pl ? "Liczba sztuk—" : "Quantity—");
    expect(status()).toContain("Z-041 · K-2724");
    click(pl ? "Od początku" : "Start over");
    expect(status()).not.toContain("CRM Z-041");
  });
}

it("flags the mismatching field for every invoice exception", () => {
  const { container } = render(<Scenario kind="invoice" lang="en" />);
  expect(container.querySelector("[data-flagged=true]")).toBeNull();
  for (const [option, field] of [["Duplicate", "Already on file"], ["No PO", "Order"], ["Currency", "Invoice"]]) {
    click(option);
    expect(container.querySelector("[data-flagged=true] dt")?.textContent).toBe(field);
  }
  expect(status()).toContain("820 EUR");
  expect(status()).toContain("820 PLN");
});

it("retains the original values until retry and resolves three discrepancies", () => {
  render(<Scenario kind="sync" lang="en" />);
  const table = screen.getByRole("table");
  const start = table.textContent;
  click("Payment");
  expect(screen.getByText("Payment · ERP → CRM")).toBeTruthy();
  click("Simulate outage");
  expect(table.textContent).toBe(start);
  click("Restore API and retry");
  expect(status()).toContain("One order SO-071");
  for (const value of ["Forma EU", "Gliwice", "Paid"]) {
    expect(within(table).getAllByText(value)).toHaveLength(2);
  }
  click("Start over");
  expect(table.textContent).toBe(start);
});

it("holds an unmatched return and offers corrected CSVs only after the correction", () => {
  render(<Scenario kind="report" lang="pl" />);
  click("Kontrola");
  expect(status()).toContain("Wstrzymana");
  expect(screen.queryByText("raport.csv")).toBeNull();
  click("Po korekcie");
  expect(status()).toContain("750 zł");
  expect(screen.getByText("raport.csv").getAttribute("download")).not.toBeNull();
});

it("shows role-specific application data next to the original spreadsheet", () => {
  render(<Scenario kind="migration" lang="en" />);
  click("Technician");
  expect(screen.getByText("Restricted")).toBeTruthy();
  click("Finance");
  expect(screen.getByText("3 h × 80 PLN = 240 PLN")).toBeTruthy();
});

it("makes the difference between routine email and exception handling visible", () => {
  render(<Scenario kind="mail" lang="en" />);
  expect(screen.getByText("10 min · unchanged")).toBeTruthy();
  click("2. Reply");
  expect(screen.getByText("2 min", { exact: false })).toBeTruthy();
  click("3. Duplicate");
  expect(screen.getByText("No extra work")).toBeTruthy();
  click("4. New thread");
  expect(screen.getByText("10 min · unchanged")).toBeTruthy();
});
