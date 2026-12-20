import { isLocale, localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideChecklist from "@/components/Pages/GuideChecklist";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import { PageGraph } from "@/components/shared/PageGraph";
import ContactLink from "@/components/shared/ContactLink";
import { getGuides } from "@/lib/data/guides";
import { guideDiagram, relatedGuides } from "@/lib/data/guideTopics";
import { getServices } from "@/lib/data/services";
import { pageMetadata } from "@/lib/metadata";
import { modified, figures } from "@/lib/publication";
import styles from "@/app/content.module.css";

type Props = { params: Promise<{ lang: Locale; section: string; slug: string }> };

export function generateStaticParams({ params: { lang } }: { params: { lang: string } }) {
  if (!isLocale(lang)) return [];
  return getGuides(lang).map(({ path }) => {
    const [, , section, slug] = localize(lang, path).split("/");
    return { section, slug };
  });
}

async function currentGuide({ params }: Props) {
  const { lang, section, slug } = await params;
  if (!isLocale(lang)) notFound();
  const guides = getGuides(lang);
  const guide = guides.find(({ path }) => localize(lang, path) === `/${lang}/${section}/${slug}`);
  if (!guide) notFound();
  return { guide, guides, lang };
}

export async function generateMetadata(props: Props) {
  const { guide, lang } = await currentGuide(props);
  return pageMetadata(guide, lang);
}

export default async function GuidePage(props: Props) {
  const { guide, guides, lang } = await currentGuide(props);
  const related = getServices(lang).filter(item => guide.services.includes(item.path));
  return (
    <main id="main" className={styles.content}>
      <article>
        <header className="site-hero isolate" data-kind="article">
          <Header ambient />
          <div className={`site-frame ${styles.hero}`}>
            <Link className={styles.back} prefetch={false} href={localize(lang, "/poradniki")}><ArrowLeft size={15} aria-hidden="true" /> {textFor(lang, "Wszystkie poradniki", "All guides", "Alle Ratgeber")}</Link>
            <div>
              <span className={styles.topic}>{guide.topic} · {textFor(lang, "Zespół notByte", "The notByte team", "Das notByte-Team")}</span>
              <h1>{guide.title}</h1>
              {modified(guide.path) && <p className="text-sm">{textFor(lang,"Aktualizacja","Updated","Aktualisiert")} <time dateTime={modified(guide.path)}>{modified(guide.path)}</time></p>}
              <p className={styles.lead}>{guide.lead}</p>
              <a className={`${styles.link} mt-4`} href="#checklist">
                {textFor(lang, "Przejdź do listy kontrolnej", "Jump to the checklist", "Zur Checkliste")}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.art}>
              <ResponsiveImage
                diagram
                eager
                sizes="(max-width: 364px) calc(90vw - 28px), (max-width: 767px) 300px, (max-width: 1280px) 37.5vw, 480px"
                src={figures(localize(lang, guide.path))[1]}
                alt={guideDiagram(guide.path, lang).alt}
              />
            </div>
          </div>
        </header>
        {guide.sections.map(({ heading, paragraphs }, index) => (
          <section key={heading} className={`site-frame border-t border-[var(--line)] ${styles.row}`}>
            <div>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2>{heading}</h2>
            </div>
            <div className={styles.prose}>{paragraphs.map(text => <p key={text}>{text}</p>)}</div>
          </section>
        ))}
        <section id="checklist" className="site-glow border-t border-[var(--line)]">
          <div className={`site-frame ${styles.row}`}>
            <h2>{guide.takeaway}</h2>
            <div>
              <GuideChecklist items={guide.checklist} title={guide.takeaway} />
              <a className={`mt-5 ${styles.link}`} href={localize(lang, guide.example.path)}>
                {guide.example.name} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </article>
      <section className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Jak możemy pomóc?", "How can we help?", "Wie können wir Ihnen helfen?")}</h2>
        <div className="grid justify-items-start">
          {related.map(service => (
            <Link className={styles.link} key={service.path} href={localize(lang, service.path)}>
              {service.name} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <ContactLink className="mt-4 h-11 px-5 text-sm" />
        </div>
      </section>
      <section className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Powiązane poradniki", "Related guides", "Passende Ratgeber")}</h2>
        <div className="grid justify-items-start">
          {relatedGuides(guide.path, guides).map(g =>
            <Link prefetch={false} key={g.path} className={styles.link} href={localize(lang,g.path)}>{g.title} <ArrowUpRight size={16} aria-hidden="true" /></Link>)}
        </div>
      </section>
      <PageGraph lang={lang} page={guide} />
    </main>
  );
}
