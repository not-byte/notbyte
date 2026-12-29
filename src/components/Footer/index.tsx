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
import styles from "./footer.module.css";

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
    cookies: `Plik notbyte_preferences przechowuje decyzję o zapisie motywu oraz, za Twoją zgodą, wybrany motyw. Możesz zmienić decyzję w ustawieniach cookies. Jeśli wybierzesz język w menu, zapiszemy go osobno w pliku ${localeCookie}. Oba pliki wygasają po ${preferenceDays} dniach.`,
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
    cookies: `The notbyte_preferences cookie stores your decision about saving the theme and, with your permission, your chosen theme. You can change this in the cookie settings. When you select a language from the menu, we save it separately in the ${localeCookie} cookie. Both cookies expire after ${preferenceDays} days.`,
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
    cookies: `Das Cookie notbyte_preferences speichert Ihre Entscheidung zur Darstellung und mit Ihrer Zustimmung auch den gewählten Modus. Sie können dies in den Cookie-Einstellungen ändern. Wenn Sie im Menü eine Sprache auswählen, speichern wir diese separat im Cookie ${localeCookie}. Beide Cookies laufen nach ${preferenceDays} Tagen ab.`,
  },
};

function Separator() {
  return <div className={styles.line} aria-hidden="true"><span className={styles.glow} /></div>;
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
      <div className={`site-frame ${styles.main}`}>
        <Logo lang={lang} />
        <nav className={styles.groups} aria-label={data.nav}>
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ path, name }) => (
                  <li key={path}>
                    <Link href={localize(lang, path)} prefetch={false}>{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className={styles.invitation}>
          <h2>{data.heading}</h2>
          <p>{data.description}</p>
          <ContactLink label={data.action} className={styles.cta} />
        </div>
      </div>

      <Separator />
      <div className={`site-frame ${styles.bottom}`}>
        <div className={styles.legal}>
          <p>{lang === "en" && "Copyright "}© {company.name}. {data.rights}</p>
          <div className={styles.policies}>
            <DropdownDetails className={styles.details}>
              <summary>{data.details}</summary>
              <div>
                <address>
                  <a href={`mailto:${email}`}>{email}</a>
                  <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
                  <span>ul. {address.streetAddress}<br />{address.postalCode} {address.addressLocality}</span>
                </address>
              </div>
            </DropdownDetails>
            <DropdownDetails id="prywatnosc" className={styles.details}>
              <summary>{data.privacy}</summary>
              <div>
                <p>{data.contact} <a href={`mailto:${email}`}>{email}</a>.</p>
                <p>{data.cookies}</p>
              </div>
            </DropdownDetails>
            <CookieSettings />
          </div>
        </div>
        <div className={styles.controls}>
          <div className={styles.socials}>
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} aria-label={label} href={href} target="_blank" rel="noopener noreferrer">
                <Icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className={styles.preferences}>
            <ThemeSwitch compact />
            <LanguageSwitcher variant="footer" />
          </div>
        </div>
      </div>
    </FooterFrame>
  );
}
