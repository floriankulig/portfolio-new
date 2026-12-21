import { PROJECTS } from "./projects";

const EMAIL = "florian.kulig@tum.de" as const;
const EMAIL_SUBJECT = "Let's talk autonomous systems — Research opportunity";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
const LINKEDIN = "https://www.linkedin.com/in/floriankulig" as const;
const GITHUB = "https://github.com/floriankulig" as const;

/** The first projects are shown with their cover image, the rest as a list. */
const FEATURED_COUNT = 3;
const FEATURED_PROJECTS = PROJECTS.slice(0, FEATURED_COUNT);
const MORE_PROJECTS = PROJECTS.slice(FEATURED_COUNT);

export {
  EMAIL,
  FEATURED_PROJECTS,
  GITHUB,
  LINKEDIN,
  MAILTO,
  MORE_PROJECTS,
  PROJECTS,
};
