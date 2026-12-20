import { notFound } from "next/navigation";
import { PageGraph } from "@/components/shared/PageGraph";
import { getServices } from "@/lib/data/services";
import { getSite } from "@/lib/data/site";
import { isLocale, localize, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: Locale; section: string }> };

function sections(lang: Locale) {
    const { guidesPage, processPage, portfolioPage } = getSite(lang);
    return [
        {
            page: guidesPage,
            render: async () => {
                const { default: GuidesPage } =
                    await import("@/components/Pages/GuidesPage");
                return <GuidesPage lang={lang} />;
            },
        },
        {
            page: processPage,
            render: async () => {
                const { default: ProcessPage } =
                    await import("@/components/Pages/ProcessPage");
                return <ProcessPage lang={lang} />;
            },
        },
        {
            page: portfolioPage,
            render: async () => {
                const { default: PortfolioPage } =
                    await import("@/components/Pages/PortfolioPage");
                return <PortfolioPage lang={lang} />;
            },
        },
        ...getServices(lang).map((page) => ({
            page,
            render: async () => {
                const { default: ServicePage } =
                    await import("@/components/Pages/ServicePage");
                return <ServicePage lang={lang} service={page} />;
            },
        })),
    ];
}

export function generateStaticParams({
    params: { lang },
}: {
    params: { lang: string };
}) {
    if (!isLocale(lang)) return [];
    return sections(lang).map(({ page }) => ({
        section: localize(lang, page.path).split("/")[2],
    }));
}

async function currentSection({ params }: Props) {
    const { lang, section } = await params;
    if (!isLocale(lang)) notFound();
    const entry = sections(lang).find(
        ({ page }) => localize(lang, page.path) === `/${lang}/${section}`,
    );
    if (!entry) notFound();
    return { ...entry, lang };
}

export async function generateMetadata(props: Props) {
    const { page, lang } = await currentSection(props);
    return pageMetadata(page, lang);
}

export default async function Section(props: Props) {
    const { page, lang, render } = await currentSection(props);
    return (
        <>
            {await render()}
            <PageGraph page={page} lang={lang} />
        </>
    );
}
