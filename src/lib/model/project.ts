import type { Collaborator } from "./profile";

export interface SmallProject {
  id: "tournament" | "eureka" | "post_manager";
  title: string;
  summary: string;
  kind: string;
  status: string;
}

export interface Milestone {
  name: string;
  date: string;
}

export interface ProjectData extends SmallProject {
  pageTitle: string;
  heading?: string;
  storyHeadings?: readonly (readonly [string, string])[];
  estimate?: { label: string; href: string };
  sectionTitle: string;
  description: string;
  bannerUrl: string;
  bannerAlt: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string;
  demoHint: string;
  linkLabel: string;
  question: string;
  related: { href: string; label: string }[];
  archiveLabel?: string;
  milestones?: Milestone[];
  collaborators: Collaborator[];
  gallery: { src: string; alt: string }[];
}
