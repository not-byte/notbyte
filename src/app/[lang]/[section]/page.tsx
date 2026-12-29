import { notFound } from "next/navigation";
import { getServices } from "@/lib/data/services";
import { getSite } from "@/lib/data/site";
import { isLocale, localize, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PageGraph } from "@/components/shared/PageGraph";
import { getTopics } from "@/lib/data/topics";
import TopicPage from "@/components/Pages/TopicPage";
import ServicesPage from "@/components/Pages/ServicesPage";
import ServicePage from "@/components/Pages/ServicePage";
import PortfolioPage from "@/components/Pages/PortfolioPage";
import GuidesPage from "@/components/Pages/GuidesPage";
import ProcessPage from "@/components/Pages/ProcessPage";
import LabsPage from "@/components/Pages/Labs";

type Props = { params: Promise<{ lang: Locale; section: string }> };

function sections(lang: Locale) {
  const { guidesPage, processPage, portfolioPage, servicesPage, labsPage } = getSite(lang);
  return [
    { page: labsPage, render: () => <LabsPage lang={lang} /> },
    { page: servicesPage, render: () => <ServicesPage lang={lang} /> },
    { page: guidesPage, render: () => <GuidesPage lang={lang} /> },
    { page: processPage, render: () => <ProcessPage lang={lang} /> },
    { page: portfolioPage, render: () => <PortfolioPage lang={lang} /> },
    ...getTopics(lang).map(page => ({ page, render: () => <TopicPage page={page} /> })),
    ...getServices(lang).map(page => ({ page, render: () => <ServicePage lang={lang} service={page} /> })),
  ];
}

export function generateStaticParams({ params: { lang } }: { params: { lang: string } }) {
  if (!isLocale(lang)) return [];
  return sections(lang).map(({ page }) => ({ section: localize(lang, page.path).split("/")[2] }));
}

async function currentSection({ params }: Props) {
  const { lang, section } = await params;
  if (!isLocale(lang)) notFound();
  const entry = sections(lang).find(({ page }) => localize(lang, page.path) === `/${lang}/${section}`);
  if (!entry) notFound();
  return { ...entry, lang };
}

export async function generateMetadata(props: Props) {
  const { page, lang } = await currentSection(props);
  return pageMetadata(page, lang);
}

export default async function Section(props: Props) {
  const { page, lang, render } = await currentSection(props);
  return <>{render()}<PageGraph page={page} lang={lang} /></>;
}
