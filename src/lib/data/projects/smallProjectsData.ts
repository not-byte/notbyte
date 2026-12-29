import type { Locale } from "@/lib/i18n";
import type { SmallProject } from "@/lib/model/project";

export { tournamentPhoto } from "./media";

export function isClientProject({ id }: SmallProject) {
  return id === "tournament" || id === "eureka";
}

export function getSmallProjects(lang: Locale): SmallProject[] {
  return [
    {
      id: "tournament",
      title: "Tournament",
      ...{
        pl: { summary: "Jeden rejestr wyników z dwóch boisk w Knurowie.", kind: "Aplikacja dla klienta", status: "Dostarczona" },
        en: { summary: "Results from two basketball courts in Knurów, all in one place.", kind: "Client project", status: "Delivered" },
        de: { summary: "Alle Ergebnisse von zwei Spielfeldern in Knurów an einem Ort.", kind: "Kundenprojekt", status: "Ausgeliefert" },
      }[lang],
    },
    {
      id: "eureka",
      title: "Eureka",
      ...{
        pl: { summary: "Od wyboru zajęć do kontaktu ze szkołą w Gliwicach.", kind: "Strona dla klienta", status: "Ukończona" },
        en: { summary: "Find a course and contact a tutoring centre in Gliwice.", kind: "Client website", status: "Delivered" },
        de: { summary: "Kurs wählen und die Nachhilfeschule in Gliwice erreichen.", kind: "Kundenwebsite", status: "Fertiggestellt" },
      }[lang],
    },
    {
      id: "post_manager",
      title: "Post Manager",
      ...{
        pl: { summary: "Jeden szkic wpisu na Facebooka i LinkedIn.", kind: "Narzędzie własne", status: "W budowie" },
        en: { summary: "One draft for Facebook and LinkedIn.", kind: "Internal tool", status: "In development" },
        de: { summary: "Ein Entwurf für Facebook und LinkedIn.", kind: "Internes Tool", status: "In Entwicklung" },
      }[lang],
    },
  ];
}

export const smallProjects = getSmallProjects("pl");
export const [tournament, eureka, postManager] = smallProjects;
