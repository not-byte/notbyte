import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import { projectOgImage, projectOgSize } from "@/UI/og";

export const alt = "notByte";
export const contentType = "image/png";
export const size = projectOgSize;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return [];
  return getSmallProjects(params.lang).map(({ id }) => ({ projectID: id }));
}

export default async function ProjectImage({ params }: { params: Promise<{ lang: Locale; projectID: string }> }) {
  const { projectID, lang } = await params;
  const project = getSmallProjects(lang).find(({ id }) => id === projectID);
  if (!project) notFound();

  return projectOgImage(project);
}
