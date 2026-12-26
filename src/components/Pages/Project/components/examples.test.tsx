import "@testing-library/jest-dom";
import { describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { contactLimits } from "@/lib/validators/contact";
import Providers from "@/lib/providers";
import { getProjects } from "@/lib/data/projects/projectsData";
import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import { Milestones } from "./Milestones";
import { DraftExample } from "./DraftExample";
import { MatchExample } from "./MatchExample";
import { ValidationExample } from "./ValidationExample";

describe.each([
  {
    lang: "en", save: "Save 82–76", history: "Game log", preview: "Preview posts",
    draft: "Post text", add: "Add character", valid: "Valid length", date: "25 May 2024",
    status: "In development", heading: "Two courts, one game log",
  },
  {
    lang: "de", save: "82–76 speichern", history: "Ergebnisliste", preview: "Vorschau",
    draft: "Beitragstext", add: "Zeichen ergänzen", valid: "Länge passt", date: "25. Mai 2024",
    status: "In Entwicklung", heading: "Zwei Spielfelder, eine Ergebnisliste",
  },
] as const)("Project localisation ($lang)", ({ lang, save, history, preview, draft, add, valid, date, status, heading }) => {
  it("uses the same project IDs, localised cards and tournament dates", () => {
    const projects = getProjects(lang);
    expect(projects.map(({ id }) => id)).toEqual(getSmallProjects("pl").map(({ id }) => id));
    getSmallProjects(lang).forEach((card, index) => expect(projects[index]).toMatchObject({ ...card }));
    expect(projects.find(({ id }) => id === "post_manager")?.status).toBe(status);
    expect(projects[0].sectionTitle).toBe(heading);
    render(<Milestones lang={lang} milestones={projects[0].milestones!} />);
    expect(screen.getByText(date).getAttribute("dateTime")).toBe("2024-05-25");
  });

  it("uses the chosen language for all interactive examples, including their updated states", () => {
    render(
      <Providers lang={lang}>
        <MatchExample />
        <DraftExample />
        <ValidationExample />
      </Providers>
    );
    fireEvent.click(screen.getByRole("button", { name: save }));
    expect(screen.getByText(history)).toBeTruthy();
    const sample = screen.getByRole<HTMLTextAreaElement>("textbox", { name: draft }).value;
    fireEvent.click(screen.getByRole("button", { name: preview }));
    expect(screen.getAllByText(sample)).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: add }));
    expect(screen.getByText(new RegExp(valid))).toBeTruthy();
  });
});

describe("Tournament", () => {
  it("records the sample score and resets the match", () => {
    render(<MatchExample />);
    const status = screen.getByRole("status");
    const initial = status.textContent;
    fireEvent.click(screen.getByRole("button", { name: "Zapisz 82–76" }));
    expect(status.textContent).toContain("Zapisano w historii");
    expect(screen.getByText("Historia meczów")).toBeTruthy();
    expect(screen.getByText("82–76")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Od początku" }));
    expect(status.textContent).toBe(initial);
    expect(screen.queryByText("Historia meczów")).toBeNull();
    expect(screen.getByRole("button").textContent).toContain("Zapisz 82–76");
  });
});

describe("Post Manager", () => {
  it("requires a channel and a non-blank draft before previewing", () => {
    render(<DraftExample />);
    const preview = screen.getByRole<HTMLButtonElement>("button", { name: "Podgląd postów" });
    const facebook = screen.getByRole("checkbox", { name: "Facebook" });
    fireEvent.click(facebook);
    fireEvent.click(screen.getByRole("checkbox", { name: "LinkedIn" }));
    expect(preview.disabled).toBe(true);
    expect(screen.getByRole("status").textContent).toContain("Wybierz kanał");
    fireEvent.click(facebook);
    expect(preview.disabled).toBe(false);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "  \n " } });
    expect(preview.disabled).toBe(true);
    expect(screen.getByRole("status").textContent).toContain("Wpisz treść posta");
  });

  it("previews only selected channels and preserves the draft for editing", () => {
    render(<DraftExample />);
    const draft = "   The next match starts at noon.  ";
    fireEvent.change(screen.getByRole("textbox"), { target: { value: draft } });
    fireEvent.click(screen.getByRole("checkbox", { name: "Facebook" }));
    fireEvent.click(screen.getByRole("button", { name: "Podgląd posta" }));
    expect(screen.getByRole("heading").textContent).toContain("LinkedIn");
    expect(screen.getByText(draft.trim()).textContent).toBe(draft.trim());
    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Edytuj szkic" }));
    expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe(draft);
    const facebook = screen.getByRole<HTMLInputElement>("checkbox", { name: "Facebook" });
    expect(facebook.checked).toBe(false);
    fireEvent.click(facebook);
    fireEvent.click(screen.getByRole("button", { name: "Podgląd postów" }));
    expect(screen.getAllByText(draft.trim())).toHaveLength(2);
    expect(screen.getByRole("status").textContent).toContain("Bez publikacji");
  });
});

describe("Contact validation", () => {
  it("counts trimmed characters, completes the message and resets to the sample", () => {
    render(<ValidationExample />);
    const message = screen.getByRole<HTMLTextAreaElement>("textbox", { name: /Wiadomość/ });
    const status = screen.getByRole("status");
    const initial = message.value;
    const short = "x".repeat(contactLimits.messageMin - 1);
    expect(message.maxLength).toBe(contactLimits.messageMax);
    fireEvent.change(message, { target: { value: `  ${short}  ` } });
    expect(status.textContent).toContain("Brakuje 1 znaku");
    fireEvent.click(screen.getByRole("button", { name: "Dodaj znak" }));
    expect(message.value).toBe(short + ".");
    expect(status.textContent).toContain("Poprawna długość");
    fireEvent.click(screen.getByRole("button", { name: "Od początku" }));
    expect(message.value).toBe(initial);
    expect(status.textContent).toContain("Brakuje 1 znaku");
  });
});
