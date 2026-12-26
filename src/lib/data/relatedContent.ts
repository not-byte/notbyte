import type { Locale } from "../i18n";

interface Destination {
  path: string;
  label: string;
}

const related: Record<"pl" | "en", Record<string, Destination[]>> = {
  pl: {
    "/automatyzacja-procesow": [
      { path: "/agent-ai-do-obslugi-maili", label: "Agent AI do obsługi maili" },
      { path: "/automatyzacja-obiegu-faktur", label: "Automatyzacja obiegu faktur" },
      { path: "/kalkulator-roi-automatyzacji", label: "Kalkulator ROI automatyzacji" },
      { path: "/integracje-systemow", label: "Integracja systemów i API" },
      { path: "/poradniki/automatyzacja-w-malej-firmie", label: "Jak wybrać pierwszy proces" },
      { path: "/automatyzacja-raportow-excel", label: "Automatyzacja raportów Excel" },
    ],
    "/agenci-ai": [
      { path: "/agent-ai-do-obslugi-maili", label: "Agent AI do obsługi maili" },
      { path: "/poradniki/ile-kosztuje-agent-ai", label: "Koszt agenta AI" },
      { path: "/automatyzacja-procesow", label: "Automatyzacja procesu" },
    ],
    "/integracje-systemow": [
      { path: "/integracja-crm-z-erp", label: "Integracja CRM z ERP" },
      { path: "/automatyzacja-obiegu-faktur", label: "Automatyzacja obiegu faktur" },
      { path: "/tworzenie-aplikacji", label: "Oprogramowanie na zamówienie" },
      { path: "/automatyzacja-procesow", label: "Automatyzacja procesu" },
    ],
    "/tworzenie-stron": [
      { path: "/#o-nas", label: "Zespół notByte w Zabrzu" },
      { path: "/poradniki/ile-kosztuje-strona-internetowa", label: "Koszt strony firmowej" },
      { path: "/integracje-systemow", label: "Integracja systemów i API" },
      { path: "/tworzenie-aplikacji", label: "Oprogramowanie na zamówienie" },
    ],
    "/tworzenie-aplikacji": [
      { path: "/projects/tournament", label: "Aplikacja na turniej Knury Knurów" },
      { path: "/automatyzacja-raportow-excel", label: "Automatyzacja raportów Excel" },
      { path: "/integracje-systemow", label: "Integracja systemów i API" },
      { path: "/mvp-prototypy", label: "Wycena MVP" },
    ],
    "/mvp-prototypy": [
      { path: "/poradniki/proof-of-concept-a-mvp", label: "Porównanie PoC i MVP" },
      { path: "/projects/tournament", label: "Aplikacja na turniej Knury Knurów" },
      { path: "/tworzenie-aplikacji", label: "Oprogramowanie na zamówienie" },
    ],
    "/agent-ai-do-obslugi-maili": [
      { path: "/agenci-ai", label: "Pilotaż agenta AI" },
      { path: "/poradniki/ile-kosztuje-agent-ai", label: "Koszt agenta AI" },
      { path: "/integracja-crm-z-erp", label: "Integracja CRM z ERP" },
    ],
    "/poradniki/koszt-obslugi-faktury": [
      { path: "/automatyzacja-obiegu-faktur", label: "Automatyzacja obiegu faktur" },
    ],
    "/automatyzacja-obiegu-faktur": [
      { path: "/poradniki/koszt-obslugi-faktury", label: "Ile kosztuje obsługa jednej faktury?" },
      { path: "/automatyzacja-procesow", label: "Automatyzacja procesu" },
      { path: "/integracje-systemow", label: "Integracja systemów i API" },
      { path: "/kalkulator-roi-automatyzacji", label: "Kalkulator ROI automatyzacji" },
    ],
    "/integracja-crm-z-erp": [
      { path: "/integracje-systemow", label: "Integracja systemów i API" },
      { path: "/agent-ai-do-obslugi-maili", label: "Agent AI do obsługi maili" },
      { path: "/tworzenie-aplikacji", label: "Oprogramowanie na zamówienie" },
    ],
    "/poradniki/ile-kosztuje-strona-internetowa": [
      { path: "/projects/eureka", label: "Zobacz stronę Eureki" },
      { path: "/tworzenie-stron", label: "Strony internetowe w Zabrzu" },
      { path: "/integracje-systemow", label: "Integracja systemów i API" },
    ],
    "/poradniki/automatyzacja-w-malej-firmie": [
      { path: "/automatyzacja-procesow", label: "Automatyzacja procesu" },
      { path: "/agent-ai-do-obslugi-maili", label: "Agent AI do obsługi maili" },
      { path: "/kalkulator-roi-automatyzacji", label: "Kalkulator ROI automatyzacji" },
      { path: "/automatyzacja-obiegu-faktur", label: "Automatyzacja obiegu faktur" },
    ],
    "/poradniki/proof-of-concept-a-mvp": [
      { path: "/mvp-prototypy", label: "Wycena MVP" },
      { path: "/tworzenie-aplikacji", label: "Oprogramowanie na zamówienie" },
    ],
    "/kalkulator-roi-automatyzacji": [
      { path: "/automatyzacja-procesow", label: "Automatyzacja procesu" },
      { path: "/automatyzacja-obiegu-faktur", label: "Automatyzacja obiegu faktur" },
      { path: "/poradniki/automatyzacja-w-malej-firmie", label: "Jak wybrać pierwszy proces" },
    ],
    "/poradniki/ile-kosztuje-agent-ai": [
      { path: "/agenci-ai", label: "Pilotaż agenta AI" },
      { path: "/agent-ai-do-obslugi-maili", label: "Agent AI do obsługi maili" },
      { path: "/kalkulator-roi-automatyzacji", label: "Kalkulator ROI automatyzacji" },
    ],
    "/automatyzacja-raportow-excel": [
      { path: "/automatyzacja-procesow", label: "Automatyzacja procesu" },
      { path: "/tworzenie-aplikacji", label: "Oprogramowanie na zamówienie" },
      { path: "/kalkulator-roi-automatyzacji", label: "Kalkulator ROI automatyzacji" },
    ],
  },
  en: {
    "/automatyzacja-procesow": [
      { path: "/agent-ai-do-obslugi-maili", label: "AI email automation" },
      { path: "/automatyzacja-obiegu-faktur", label: "Invoice processing automation" },
      { path: "/kalkulator-roi-automatyzacji", label: "Automation ROI calculator" },
      { path: "/integracje-systemow", label: "API integration services" },
      { path: "/poradniki/automatyzacja-w-malej-firmie", label: "Small business automation checklist" },
    ],
    "/agenci-ai": [
      { path: "/agent-ai-do-obslugi-maili", label: "AI email automation" },
      { path: "/automatyzacja-procesow", label: "Workflow automation services" },
      { path: "/integracje-systemow", label: "API integration services" },
    ],
    "/integracje-systemow": [
      { path: "/automatyzacja-procesow", label: "Workflow automation services" },
      { path: "/integracja-crm-z-erp", label: "CRM and ERP integration" },
      { path: "/automatyzacja-obiegu-faktur", label: "Invoice processing automation" },
      { path: "/tworzenie-aplikacji", label: "Custom software development" },
    ],
    "/tworzenie-stron": [
      { path: "/#o-nas", label: "Our team in Poland" },
      { path: "/poradniki/ile-kosztuje-strona-internetowa", label: "Website costs in Poland" },
      { path: "/integracje-systemow", label: "API integration services" },
      { path: "/tworzenie-aplikacji", label: "Custom software development" },
    ],
    "/tworzenie-aplikacji": [
      { path: "/projects/tournament", label: "The Knury Knurów project" },
      { path: "/excel-to-web-app", label: "Moving an Excel workflow to a web app" },
      { path: "/integracje-systemow", label: "API integration services" },
      { path: "/mvp-prototypy", label: "MVP development in Poland" },
    ],
    "/mvp-prototypy": [
      { path: "/poradniki/proof-of-concept-a-mvp", label: "PoC and MVP comparison" },
      { path: "/projects/tournament", label: "The Knury Knurów project" },
      { path: "/poradniki/mvp-development-cost-poland", label: "MVP development costs in Poland" },
      { path: "/tworzenie-aplikacji", label: "Custom software development" },
    ],
    "/agent-ai-do-obslugi-maili": [
      { path: "/agenci-ai", label: "AI agent pilot" },
      { path: "/integracja-crm-z-erp", label: "CRM and ERP integration" },
      { path: "/automatyzacja-procesow", label: "Workflow automation services" },
    ],
    "/poradniki/koszt-obslugi-faktury": [
      { path: "/automatyzacja-obiegu-faktur", label: "Invoice processing automation" },
    ],
    "/automatyzacja-obiegu-faktur": [
      { path: "/poradniki/koszt-obslugi-faktury", label: "Cost per invoice" },
      { path: "/automatyzacja-procesow", label: "Workflow automation services" },
      { path: "/integracje-systemow", label: "API integration services" },
      { path: "/kalkulator-roi-automatyzacji", label: "Automation ROI calculator" },
    ],
    "/integracja-crm-z-erp": [
      { path: "/integracje-systemow", label: "API integration services" },
      { path: "/agent-ai-do-obslugi-maili", label: "AI email automation" },
      { path: "/tworzenie-aplikacji", label: "Custom software development" },
    ],
    "/poradniki/ile-kosztuje-strona-internetowa": [
      { path: "/projects/eureka", label: "See the Eureka website" },
      { path: "/tworzenie-stron", label: "Web design in Poland" },
      { path: "/integracje-systemow", label: "API integration services" },
    ],
    "/poradniki/automatyzacja-w-malej-firmie": [
      { path: "/automatyzacja-procesow", label: "Workflow automation services" },
      { path: "/agent-ai-do-obslugi-maili", label: "AI email automation" },
      { path: "/kalkulator-roi-automatyzacji", label: "Automation ROI calculator" },
      { path: "/automatyzacja-obiegu-faktur", label: "Invoice processing automation" },
    ],
    "/poradniki/proof-of-concept-a-mvp": [
      { path: "/mvp-prototypy", label: "MVP development in Poland" },
      { path: "/poradniki/mvp-development-cost-poland", label: "MVP development costs in Poland" },
    ],
    "/kalkulator-roi-automatyzacji": [
      { path: "/automatyzacja-procesow", label: "Workflow automation services" },
      { path: "/automatyzacja-obiegu-faktur", label: "Invoice processing automation" },
      { path: "/poradniki/automatyzacja-w-malej-firmie", label: "Small business automation checklist" },
    ],
    "/poradniki/mvp-development-cost-poland": [
      { path: "/mvp-prototypy", label: "MVP development in Poland" },
      { path: "/poradniki/proof-of-concept-a-mvp", label: "PoC and MVP comparison" },
      { path: "/tworzenie-aplikacji", label: "Custom software development" },
    ],
    "/excel-to-web-app": [
      { path: "/tworzenie-aplikacji", label: "Custom software development" },
      { path: "/integracje-systemow", label: "API integration services" },
      { path: "/projects/tournament", label: "The Knury Knurów project" },
    ],
  },
};

export function relatedContent(lang: Locale, path: string) {
  return lang === "de" ? [] : related[lang][path] ?? [];
}
