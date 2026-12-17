import type { Locale } from "@/lib/i18n";

const timelineData = [
  { date: "Styczeń 2024", title: "Początki w Zabrzu", description: "Czwórka znajomych zakłada notByte, żeby wspólnie tworzyć oprogramowanie." },
  { date: "Luty 2024", title: "Własna strona", description: "Projektujemy znak notByte i rozpoczynamy pracę nad pierwszą wersją witryny." },
  { date: "Maj 2024", title: "Knury Knurów", description: "Przekazujemy organizatorom turnieju koszykówki aplikację do zapisywania wyników z dwóch boisk." },
  { date: "Dziś", title: "Software Factory", description: "Na własnych prototypach sprawdzamy pomysły na kolejne narzędzia. Wybrane funkcje udostępniamy do wypróbowania w realizacjach." },
];

export function getTimeline(lang: Locale) {
  if (lang === "pl") return timelineData;
  if (lang === "de") return [
    { date: "Januar 2024", title: "Die Anfänge in Zabrze", description: "Vier Freunde gründen notByte, um gemeinsam Software zu entwickeln." },
    { date: "Februar 2024", title: "Unsere eigene Website", description: "Wir gestalten das notByte-Logo und beginnen mit der ersten Version unserer Website." },
    { date: "Mai 2024", title: "Knury Knurów", description: "Wir übergeben dem Veranstalter des Basketballturniers eine App, mit der sich die Ergebnisse beider Spielfelder erfassen lassen." },
    { date: "Heute", title: "Software Factory", description: "Mit eigenen Prototypen prüfen wir Ideen für neue Werkzeuge. Ausgewählte Funktionen können Sie in unseren Referenzen ausprobieren." },
  ];
  return [
    { date: "January 2024", title: "Starting out in Zabrze", description: "Four friends found notByte to build software together." },
    { date: "February 2024", title: "Our first website", description: "We design the notByte logo and start building the first version of our site." },
    { date: "May 2024", title: "Knury Knurów", description: "We deliver an app that lets tournament organisers record basketball scores from two courts." },
    { date: "Today", title: "Software Factory", description: "We test ideas for new tools with our own prototypes. You can try some of the features in our portfolio." },
  ];
}
