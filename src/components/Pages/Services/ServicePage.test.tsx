import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { startingPrice } from "@/lib/data/servicePricing";
import { getServices } from "@/lib/data/services";
import { locales, localize } from "@/lib/i18n";
import ServiceProof from "../ServiceProof";

jest.mock("@/components/Header", () => () => null);
jest.mock("@/components/shared/ContactLink", () => () => null);
const { default: ServicePage } = jest.requireActual<typeof import("../ServicePage")>("../ServicePage");

describe("Service pages", () => {
  for (const lang of locales) {
    it(`presents a working example, scope and local links for every service in ${lang}`, () => {
      for (const service of getServices(lang)) {
        const { container, unmount } = render(<ServicePage lang={lang} service={service} />);
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(service.heading);
        expect(container.querySelector("header #demo button")).toBeTruthy();
        for (const [title] of service.deliverables) expect(screen.getByText(title)).toBeTruthy();
        expect(container.querySelector("#wycena")?.textContent).toContain(service.estimate);
        expect(container.querySelector("details[open]")).toBeNull();
        expect(container.querySelector(`a[href="${localize(lang, service.related)}"]`)).toBeTruthy();
        expect(container.querySelector('a[href="#wycena"]')?.textContent).toContain(startingPrice(lang, service.path));
        unmount();
      }
    });
  }
});

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const status = () => screen.getByRole("status").textContent;

describe("Interactive service examples", () => {
  it("shows the source of a draft before approval", () => {
    render(<ServiceProof lang="en" path="/agenci-ai" />);
    expect(screen.queryByRole("button", { name: "Approve draft" })).toBeNull();
    click("View source");
    expect(screen.getAllByText(/today, 2–4 pm/)).toHaveLength(2);
    click("Approve draft");
    expect(status()).toBe("Draft approved");
    click("Start over");
    expect(status()).toBe("Awaiting your approval");
  });

  it("keeps a report on hold until the missing store reconnects", () => {
    render(<ServiceProof lang="en" path="/automatyzacja-procesow" />);
    click("Report");
    click("Disconnect Gliwice");
    expect(status()).toContain("Report on hold");
    click("Manual");
    expect(screen.getByRole("list").children).toHaveLength(4);
    click("Automated");
    expect(status()).toContain("Report on hold");
    click("Reconnect Gliwice");
    expect(status()).toContain("Report ready");
  });

  it("keeps the previous shipping address after dispatch", () => {
    render(<ServiceProof lang="en" path="/integracje-systemow" />);
    click("After dispatch");
    expect(status()).toContain("reroute");
    expect(screen.getAllByText("8 Oak Rd")).toHaveLength(3);
    click("Before dispatch");
    expect(screen.getAllByText("8 Oak Rd")).toHaveLength(1);
  });

  it("returns a completed job to the office", () => {
    render(<ServiceProof lang="en" path="/tworzenie-aplikacji" />);
    click("Send job");
    click("Finish visit");
    expect(status()).toContain("Filter replaced");
    click("Start over");
    expect(status()).toBe("Job ready to send.");
  });

  it("allows bookings only in the working prototype", () => {
    render(<ServiceProof lang="en" path="/mvp-prototypy" />);
    for (const stage of ["Sketch", "Wireframe"]) {
      click(stage);
      expect(screen.getByRole("button", { name: "Confirm" }).hasAttribute("disabled")).toBe(true);
    }
    click("Prototype");
    click("14:00");
    click("Confirm");
    expect(screen.getByText("14:00 · 30 min")).toBeTruthy();
    click("Try again");
    expect(screen.getByRole("button", { name: "Confirm" })).toBeTruthy();
  });

  it("preserves the current page when changing the preview size", () => {
    render(<ServiceProof lang="en" path="/tworzenie-stron" />);
    click("Phone");
    click("Contact");
    click("Desktop");
    expect(screen.getByText("studio@forma.example")).toBeTruthy();
    click("Back");
    expect(screen.getByText("Forest House")).toBeTruthy();
  });
});
