import { PROJECTS } from "ts/content";
import { Project } from "ts/types";

export const getProjectByID = (projectID: string) => {
  return PROJECTS.find((project) => project.id === projectID);
};

export const getProjectYear = (project: Project) => {
  // Extract the last year from the date string using regex
  const yearMatch = project.date.match(/\d{4}/g);
  return yearMatch ? parseInt(yearMatch[yearMatch.length - 1]) : undefined;
};
