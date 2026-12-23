import "@testing-library/jest-dom";
import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import Providers from "@/lib/providers";

const mockSend = jest.fn(async (_fields: FormData, _lang: string) => ({ error: false, message: "Otrzymaliśmy Twoją wiadomość." }));
jest.mock("@/server-actions/navbarContact", () => ({ send: mockSend }));
const { Contact } = jest.requireActual<typeof import("./Contact")>("./Contact");

describe("Contact form", () => {
  it.each<["de" | "en", string, string]>([
    ["de", "Kontaktformular", "Geben Sie Ihren Namen ein."],
    ["en", "Contact form", "Enter your name."],
  ])("shows form fields and a validation error in %s", async (lang, name, message) => {
    render(<Providers lang={lang}><Contact /></Providers>);
    fireEvent.submit(screen.getByRole("form", { name }));
    expect((await screen.findByRole("alert")).textContent).toBe(message);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("keeps labels associated with their fields when the contact dialog opens", () => {
    render(<><Contact /><Contact onSent={() => {}} /></>);
    for (const name of ["Imię", "Adres e-mail", "Wiadomość"]) {
      const inputs = screen.getAllByRole("textbox", { name });
      expect(inputs).toHaveLength(2);
      expect(inputs[0].id).not.toBe(inputs[1].id);
    }
  });

  it("shows a local error, preserves the brief on delivery failure and resets after success", async () => {
    render(<Contact />);
    const form = screen.getByRole("form");
    const name = screen.getByRole("textbox", { name: "Imię" });
    const email = screen.getByRole("textbox", { name: "Adres e-mail" });
    const message = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Wiadomość" });
    const brief = "Potrzebujemy formularza rezerwacji online.";
    fireEvent.change(name, { target: { value: "Ewa" } });
    fireEvent.change(message, { target: { value: brief } });
    fireEvent.submit(form);
    expect((await screen.findByRole("alert")).textContent).toBe("Podaj poprawny adres e-mail.");
    expect(document.activeElement).toBe(email);
    expect(mockSend).not.toHaveBeenCalled();

    fireEvent.change(email, { target: { value: "ewa@example.com" } });
    mockSend.mockResolvedValueOnce({ error: true, message: "Błąd wysyłki." });
    fireEvent.submit(form);
    expect((await screen.findByRole("alert")).textContent).toBe("Błąd wysyłki.");
    expect(message.value).toBe(brief);

    fireEvent.submit(form);
    expect((await screen.findByRole("status")).textContent).toBe("Otrzymaliśmy Twoją wiadomość.");
    expect(message.value).toBe("");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(mockSend).toHaveBeenCalledTimes(2);
    expect(mockSend).toHaveBeenLastCalledWith(expect.any(FormData), "pl");
  });
});

it("only includes the calculator summary with explicit consent and preserves details on failure", async () => {
  const summary = "500 × 4 min ≈ 33.33 h";
  render(<main><section data-quote-summary={summary} /></main>);
  render(<Providers lang="en"><Contact onSent={() => {}} pathname="/en/invoice-processing-automation" /></Providers>);
  expect(screen.getByText("Simplify invoice processing")).toBeTruthy();
  const attach = screen.getByRole<HTMLInputElement>("checkbox", { name: /Include this estimate/ });
  expect(attach.checked).toBe(false);
  const form = screen.getByRole("form");
  const message = "We use an accounting inbox for approvals.";
  for (const [label, value] of [["Name", "Sam"], ["Email address", "sam@example.com"], ["Message", message]]) {
    fireEvent.change(screen.getByRole("textbox", { name: label }), { target: { value } });
  }
  mockSend.mockClear();
  mockSend.mockResolvedValueOnce({ error: true, message: "Retry" });
  fireEvent.submit(form);
  expect((await screen.findByRole("alert")).textContent).toBe("Retry");
  expect(mockSend.mock.calls[0][0].get("message")).toBe(message);
  fireEvent.click(screen.getByRole("button", { name: "101–500" }));
  fireEvent.click(attach);
  mockSend.mockResolvedValueOnce({ error: true, message: "Retry again" });
  fireEvent.submit(form);
  expect((await screen.findByRole("alert")).textContent).toBe("Retry again");
  expect(mockSend.mock.calls[1][0].get("message")).toBe(message + "\n\nMonthly invoices · 101–500\n" + summary);
  expect(attach.checked).toBe(true);
  expect(screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Message" }).value).toBe(message);
  fireEvent.change(screen.getByRole("textbox", { name: "Message" }), { target: { value: "A".repeat(400) } });
  fireEvent.submit(form);
  expect((await screen.findByRole("alert")).textContent).toContain("Shorten");
  expect(mockSend).toHaveBeenCalledTimes(2);
});
