import Providers from "@/lib/providers";
import AgentTools from "@/components/AgentTools";
import { initialThemeScript } from "@/lib/preferences";
import { origin } from "@/lib/data/site";
import { isLocale, locales, textFor } from "@/lib/i18n";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { menuPanels } from "@/components/Navbar/MenuPanel";
import Navbar from "@/components/Navbar";
import { TopBanner } from "@/components/Header/TopBanner";
import ContactLink from "@/components/shared/ContactLink";

import { fontFamily } from "@/lib/fonts";
import "../globals.css";
import Footer from "@/components/Footer";

const icons = [
  { url: "/dark/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
  {
    url: "/dark/favicon.ico",
    type: "image/x-icon",
  },
  {
    url: "/dark/favicon-32x32.png",
    type: "image/png",
    sizes: "32x32",
  },
  {
    url: "/dark/favicon-16x16.png",
    type: "image/png",
    sizes: "16x16",
  },
  {
    url: "/dark/apple-touch-icon.png",
    type: "image/png",
    sizes: "180x180",
    rel: "apple-touch-icon",
  },
  {
    url: "/light/favicon.ico",
    type: "image/x-icon",
    media: "(prefers-color-scheme: dark)",
  },
  {
    url: "/light/favicon-32x32.png",
    type: "image/png",
    sizes: "32x32",
    media: "(prefers-color-scheme: dark)",
  },
  {
    url: "/light/favicon-16x16.png",
    type: "image/png",
    sizes: "16x16",
    media: "(prefers-color-scheme: dark)",
  },
  {
    url: "/light/apple-touch-icon.png",
    type: "image/png",
    sizes: "180x180",
    media: "(prefers-color-scheme: dark)",
    rel: "apple-touch-icon",
  },
];

const authors = [{ name: "notByte", url: origin + "/" }];

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map(lang => ({ lang }));
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const missing = textFor(lang,"Nie znaleźliśmy tej strony","Page not found","Seite nicht gefunden");
  return {
    metadataBase: new URL(origin),
    title: {
      default: `${missing} | notByte`,
      template: "%s | notByte",
    },
    description: textFor(lang,"Wróć na stronę główną notByte.","Return to the notByte homepage.","Zurück zur Startseite von notByte."),
    icons,
    authors,
    manifest: "/site.webmanifest",
  };
}

export default async function RootLayout({
  children,
  params,
}: Props & Readonly<{
  children: ReactNode;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className="dark font-display" style={{ "--font-display": fontFamily } as CSSProperties} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialThemeScript }} />
      </head>
      <body className="bg-[var(--page-bg)] text-[color:var(--ink)] overflow-x-clip">
        <Providers lang={lang}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-[6vw] focus:top-3 focus:z-[70] focus:bg-[var(--ink)] focus:px-4 focus:py-3 focus:text-[color:var(--page-bg)]">
            {textFor(lang, "Przejdź do treści", "Skip to content", "Zum Inhalt")}
          </a>
          <TopBanner lang={lang} />
          <Navbar menus={menuPanels(lang)}>
            <ContactLink variant="nav" label={{ en: "Let’s talk", pl: "Porozmawiajmy", de: "Anfragen" }[lang]} className="justify-self-end" />
          </Navbar>
          {/* not yet used, will be used for some external api calls */}
          <div id="progress_bar"></div>
          <div id="dialog"></div>
          {children}
          <Footer lang={lang} />
          <AgentTools />
        </Providers>
      </body>
    </html>
  );
}
