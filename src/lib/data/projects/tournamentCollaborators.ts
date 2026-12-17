import type { Locale } from "@/lib/i18n";
import type { Collaborator } from "@/lib/model/profile";

export function getTournamentCollaborators(lang: Locale): Collaborator[] {
  return [
    {
      id: "Pawel_Linek",
      name: "Paweł",
      socials: [
        {
          icon: "GitHub",
          url: "https://github.com/pawelos231",
        },
        {
          icon: "LinkedIn",
          url: "https://www.linkedin.com/in/paweloslinek/",
        },
      ],
      image: "/pawel.png",
      description: {
        pl: "Paweł prowadził prace i napisał w Go kod do rejestracji drużyn oraz zapisu wyników.",
        en: "Paweł led the project and wrote the Go code for team registration and scorekeeping.",
        de: "Paweł leitete das Projekt und entwickelte in Go die Funktionen zur Teamanmeldung und Ergebniserfassung.",
      }[lang],
      position: { pl: "CEO, inżynier oprogramowania", en: "CEO, software engineer", de: "Geschäftsführer, Softwareentwickler" }[lang],
      roles: [
        {
          name: { pl: "Kierownik projektu", en: "Project manager", de: "Projektleiter" }[lang],
          color: "red",
        },
        {
          name: { pl: "Główny programista", en: "Lead developer", de: "Leitender Entwickler" }[lang],
          color: "blue",
        },
      ],
    },
    {
      id: "Przemyslaw_Szymanski",
      name: "Przemysław",
      socials: [
        {
          icon: "GitHub",
          url: "https://github.com/botprzemek",
        },
        {
          icon: "LinkedIn",
          url: "https://www.linkedin.com/in/botprzemek",
        },
      ],
      image: "/przemek.jpg",
      description: {
        pl: "Przemysław stworzył w Nuxt panel do obsługi drużyn i śledzenia wyników.",
        en: "Przemysław built the Nuxt dashboard for managing teams and tracking scores.",
        de: "Przemysław entwickelte mit Nuxt die Oberfläche für die Teamverwaltung und die Ergebnisübersicht.",
      }[lang],
      position: { pl: "Dyrektor IT, inżynier DevOps", en: "CIO, DevOps engineer", de: "IT-Leiter, DevOps-Ingenieur" }[lang],
      roles: [
        {
          name: { pl: "Kierownik projektu", en: "Project manager", de: "Projektleiter" }[lang],
          color: "red",
        },
        {
          name: { pl: "Programista interfejsu", en: "Frontend developer", de: "Frontend-Entwickler" }[lang],
          color: "blue",
        },
      ],
    },
  ];
}

export const tournamentCollaborators = getTournamentCollaborators("pl");
