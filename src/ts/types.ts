import type { StaticImageData } from "next/image";

export interface Project {
  id: string;
  title: string;
  /** One line, shown next to the cover image. */
  summary: string;
  /** Two or three sentences for the project page. */
  description: string;
  image: ProjectImage;
  technologies: string[];
  keywords: string[];
  date: string;
  externalLink?: string;
  github?: string;
  client?: ProjectPerson;
  team?: ProjectPerson[];
}

export interface ProjectImage {
  src: StaticImageData;
  alt: string;
  caption?: string;
}

export interface ProjectPerson {
  name: string;
  link?: string;
}
