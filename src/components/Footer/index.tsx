import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { company } from "@/lib/data/site";
import { getServices } from "@/lib/data/services";
import { localeCookie, localize, type Locale } from "@/lib/i18n";
import { preferenceDays } from "@/lib/preferences";
import { navigation } from "../Navbar/copy";
import LanguageSwitcher from "../Navbar/LanguageSwitcher";
import Logo from "../Navbar/Logo";
import ContactLink from "../shared/ContactLink";
import ThemeSwitch from "../shared/ThemeSwitch-debug";
import CookieSettings from "./CookieSettings";
import FooterFrame from "./FooterFrame";
import DropdownDetails from "../shared/DropdownDetails";

const socialIcons = { LinkedIn: FaLinkedinIn, Facebook: FaFacebookF, Instagram: FaInstagram, YouTube: FaYoutube };
const socials = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((label) => ({
  label,
  href: company.socials[label],
  icon: socialIcons[label],
}));

const copy = {
  pl: {
    nav: "Nawigacja w stopce",
    resources: "Materiały",
    company: "Firma",
    about: "O nas",
    team: "Nasz zespół",
    heading: "Masz pomysł na projekt?",
    description: "Opowiedz nam o nim. Zrealizujmy go razem.",
    action: "Napisz do nas",
    rights: "Wszelkie prawa zastrzeżone.",
    details: "Dane kontaktowe",
    privacy: "Prywatność",
    contact: "Formularz przesyła Twoje imię, adres e-mail i treść wiadomości do zespołu notByte. Na podany adres wysyłamy potwierdzenie i odpowiedź na zapytanie. W sprawach związanych z danymi napisz na",
    cookies: `Plik notbyte_preferences przechowuje decyzję o zapisie motywu oraz, za Twoją zgodą, wybrany motyw. Możesz zmienić decyzję w ustawieniach cookies. Jeśli wybierzesz język w menu, zapiszemy go osobno w pliku ${localeCookie}. Opcjonalne notbyte_metrics zapamiętuje zgodę na pomiary wydajności. Pliki wygasają po ${preferenceDays} dniach.`,
  },
  en: {
    nav: "Footer navigation",
    resources: "Resources",
    company: "Company",
    about: "About us",
    team: "Our team",
    heading: "Ready to build something great?",
    description: "Tell us about your project and let’s ship it together.",
    action: "Get in touch",
    rights: "All rights reserved.",
    details: "Contact details",
    privacy: "Privacy policy",
    contact: "The form sends your name, email address and message to notByte. We use your email address to confirm receipt and reply to your enquiry. For questions about your data, contact us at",
    cookies: `The notbyte_preferences cookie stores your decision about saving the theme and, with your permission, your chosen theme. You can change this in the cookie settings. When you select a language from the menu, we save it separately in the ${localeCookie} cookie. The optional notbyte_metrics cookie records your consent to performance measurement. Cookies expire after ${preferenceDays} days.`,
  },
  de: {
    nav: "Navigation in der Fußzeile",
    resources: "Ressourcen",
    company: "Unternehmen",
    about: "Über uns",
    team: "Unser Team",
    heading: "Haben Sie ein Projekt im Kopf?",
    description: "Lassen Sie uns Ihr Vorhaben gemeinsam umsetzen.",
    action: "Kontakt aufnehmen",
    rights: "Alle Rechte vorbehalten.",
    details: "Kontaktdaten",
    privacy: "Datenschutz",
    contact: "Das Formular übermittelt Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht an notByte. Wir nutzen Ihre E-Mail-Adresse für die Eingangsbestätigung und unsere Antwort. Bei Fragen zu Ihren Daten schreiben Sie uns an",
    cookies: `Das Cookie notbyte_preferences speichert Ihre Entscheidung zur Darstellung und mit Ihrer Zustimmung auch den gewählten Modus. Sie können dies in den Cookie-Einstellungen ändern. Wenn Sie im Menü eine Sprache auswählen, speichern wir diese separat im Cookie ${localeCookie}. Das optionale Cookie notbyte_metrics speichert Ihre Einwilligung zur Leistungsmessung. Die Cookies laufen nach ${preferenceDays} Tagen ab.`,
  },
};

function Separator() {
  return <div className="relative h-px bg-gray-stroke-500 pointer-events-none" aria-hidden="true"><span className="footer-border-glow absolute inset-0" /></div>;
}

export default function Footer({ lang }: { lang: Locale }) {
  const text = navigation[lang];
  const data = copy[lang];
  const groups = [
    { title: text.services, links: [{ path: "/uslugi", name: { en: "All services", pl: "Wszystkie usługi", de: "Alle Leistungen" }[lang] }, ...getServices(lang)] },
    {
      title: data.resources,
      links: [
        { path: "/realizacje", name: text.projects },
        { path: "/labs", name: "notByte Labs" },
        { path: "/#automation", name: text.demo },
        { path: "/poradniki", name: text.guides },
        { path: lang === "de" ? "/poradniki/automatyzacja-w-malej-firmie#roi" : "/kalkulator-roi-automatyzacji", name: { en: "ROI calculator", pl: "Kalkulator ROI", de: "ROI-Rechner" }[lang] },
        { path: "/#faq", name: "FAQ" },
      ],
    },
    {
      title: data.company,
      links: [
        { path: "/#o-nas", name: data.about },
        { path: "/how-we-build", name: lang === "pl" ? "Jak pracujemy" : text.process },
        { path: "/#team", name: data.team },
        { path: "/#kontakt", name: text.contact },
      ],
    },
  ];
  const { address, phone, email } = company;
  return (
    <FooterFrame>
      <Separator />
      <div className="site-frame grid grid-cols-1 md:grid-cols-[minmax(36px,1fr)_auto_minmax(200px,max-content)] gap-6 md:gap-12 lg:gap-16 items-start py-12 px-[var(--gutter)]">
        <Logo lang={lang} />
        <nav className="flex flex-wrap gap-5 md:gap-9" aria-label={data.nav}>
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-sm text-[var(--footer-note)]">{title}</h2>
              <ul className="grid gap-1 mt-2">
                {links.map(({ path, name }) => (
                  <li key={path}>
                    <Link
                      href={localize(lang, path)}
                      prefetch={false}
                      className="inline-flex items-center min-h-6 text-[var(--footer-link)] text-base leading-6 font-medium hover:opacity-80 transition-opacity"
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="max-w-xs md:text-right">
          <h2 className="text-[var(--footer-link)] font-medium">{data.heading}</h2>
          <p className="mt-1.5 text-xs leading-4 text-balance">{data.description}</p>
          <ContactLink
            label={data.action}
            variant="footer"
            className="mt-4"
          />
        </div>
      </div>

      <Separator />
      <div className="site-frame flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6">
        <div className="flex flex-wrap items-center gap-6">
          <p className="text-xs">{lang === "en" && "Copyright "}© {company.name}. {data.rights}</p>
          <div className="flex flex-wrap items-center gap-2">
            <DropdownDetails className="relative">
              <summary>{data.details}</summary>
              <div>
                <address>
                  <a href={`mailto:${email}`}>{email}</a>
                  <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
                  <span>ul. {address.streetAddress}<br />{address.postalCode} {address.addressLocality}</span>
                </address>
              </div>
            </DropdownDetails>
            <DropdownDetails id="prywatnosc" className="relative">
              <summary>{data.privacy}</summary>
              <div>
                <p>{data.contact} <a href={`mailto:${email}`}>{email}</a>.</p>
                <p>{data.cookies}</p>
              </div>
            </DropdownDetails>
            <CookieSettings />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                aria-label={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--footer-link)] hover:opacity-80 transition-opacity"
              >
                <Icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <ThemeSwitch compact />
            <LanguageSwitcher variant="footer" />
          </div>
        </div>
      </div>
    </FooterFrame>
  );
}
