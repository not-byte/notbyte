import ProjectDetails from "@/components/Pages/Project";
import { getProjects } from "@/lib/data/projects/projectsData";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { PageGraph } from "@/components/shared/PageGraph";

import { isLocale, type Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: Locale; projectID: string }>;
}

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return [];
  return getProjects(params.lang).map((project) => ({
    projectID: String(project.id),
  }));
}

async function getProject({ params }: Props) {
  const { projectID, lang } = await params;
  if (!isLocale(lang)) notFound();
  const project = getProjects(lang).find(item => item.id === projectID);
  if (!project) notFound();
  const page = { path: `/projects/${project.id}`, title: project.pageTitle, description: project.description };
  return { project, page, lang };
}

export async function generateMetadata(props: Props) {
  const { page, lang } = await getProject(props);
  return pageMetadata(page, lang);
}

export default async function ProjectPage(props: Props) {
  const { project, page, lang } = await getProject(props);
  return (
    <>
      <ProjectDetails lang={lang} project={project} />
      <PageGraph lang={lang} page={page} />
    </>
  );
}
