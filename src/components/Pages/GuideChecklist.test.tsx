import "@testing-library/jest-dom";
import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import Providers from "@/lib/providers";
import GuideChecklist from "./GuideChecklist";

const clipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");

function mockClipboard(writeText?: (value: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: writeText ? { writeText } : undefined,
  });
}

afterEach(() => {
  if (clipboard) Object.defineProperty(navigator, "clipboard", clipboard);
  else Reflect.deleteProperty(navigator, "clipboard");
});

describe("GuideChecklist", () => {
  it("copies the title, checked and unchecked lines in their original order", async () => {
    const write = jest.fn<(value: string) => Promise<void>>().mockResolvedValue(undefined);
    mockClipboard(write);
    render(<GuideChecklist title="Do zrobienia" items={["Plan", "Test", "Raport"]} />);
    const toggle = screen.getByRole("checkbox", { name: "Test" });
    fireEvent.click(toggle);
    expect(screen.getByLabelText("Zaznaczone punkty").textContent).toBe("1 / 3");
    fireEvent.click(screen.getByRole("button", { name: "Kopiuj listę" }));
    expect(await screen.findByText("Skopiowano")).toBeTruthy();
    expect(write).toHaveBeenCalledWith("Do zrobienia\n\n- [ ] Plan\n- [x] Test\n- [ ] Raport");
    fireEvent.click(toggle);
    expect(screen.getByLabelText("Zaznaczone punkty").textContent).toBe("0 / 3");
    expect(screen.queryByText("Skopiowano")).toBeNull();
  });

  it("selects the whole list for manual copying when clipboard access is denied", async () => {
    mockClipboard(async () => { throw new Error("Permission denied"); });
    render(<Providers lang="de"><GuideChecklist title="Vorschlag" items={["Bericht"]} /></Providers>);
    fireEvent.click(screen.getByRole("button", { name: "Liste kopieren" }));
    const field = await screen.findByRole<HTMLTextAreaElement>("textbox", { name: /Kopieren Sie/ });
    expect(field.value).toBe("Vorschlag\n\n- [ ] Bericht");
    expect(document.activeElement).toBe(field);
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, field.value.length]);
  });

  it("works without a clipboard API", async () => {
    mockClipboard();
    render(<Providers lang="en"><GuideChecklist title="Tasks" items={["Check"]} /></Providers>);
    fireEvent.click(screen.getByRole("button", { name: "Copy list" }));
    expect(await screen.findByRole("textbox", { name: /Copy the list manually/ })).toBeTruthy();
  });
});
