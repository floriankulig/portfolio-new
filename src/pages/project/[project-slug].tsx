import { getProjectByID } from "helpers";
import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { PROJECTS } from "ts/content";
import { Project, ProjectPerson } from "ts/types";

export const getStaticPaths = (async () => {
  const paths = PROJECTS.map((project) => ({
    params: { "project-slug": project.id },
  }));

  // { fallback: false } means other routes should 404
  return { paths, fallback: false };
}) satisfies GetStaticPaths;

export const getStaticProps = (async (context) => {
  const projectID = context.params!["project-slug"] as string;
  const fetchedProject = getProjectByID(projectID)!;
  return { props: { project: fetchedProject } };
}) satisfies GetStaticProps<{
  project: Project;
}>;

const Intro = styled.header`
  padding-block: clamp(2.5rem, 7vw, 5rem) clamp(2rem, 4vw, 3rem);

  h1 {
    font-size: clamp(2rem, 4.2vw, 3.25rem);
    text-wrap: balance;
  }
  p {
    padding-top: 1.25rem;
    font-size: clamp(1rem, 1.5vw, 1.125rem);
    max-width: 62ch;
    text-wrap: pretty;
  }
  .links {
    display: flex;
    gap: 1.5rem;
    padding-top: 1.25rem;
  }
  .links a {
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.25em;
    text-decoration-color: var(--text3);
    transition: text-decoration-color 0.3s ease-out;
    &:hover {
      text-decoration-color: currentColor;
    }
  }
`;

const Figure = styled.figure`
  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 6px;
    border: 1px solid var(--bg3);
  }
  figcaption {
    padding-top: 0.625rem;
    font-size: 0.9375rem;
    color: var(--text3);
  }
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: 7rem 1fr;
  gap: 0.5rem 1rem;
  padding-block: clamp(2rem, 4vw, 3rem);
  font-size: 0.9375rem;

  dt {
    color: var(--text3);
  }
`;

const Next = styled.p`
  border-top: 1px solid var(--bg3);
  padding-top: 1.5rem;
  color: var(--text3);

  a {
    color: var(--text1);
  }
`;

const Person: React.FC<ProjectPerson> = ({ name, link }) =>
  link ? (
    <a className="link" href={link} target="_blank" rel="noopener noreferrer">
      {name}
    </a>
  ) : (
    <>{name}</>
  );

const ProjectDetailPage = ({
  project,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  const { title, description, image, github, externalLink, client, team } =
    project;
  const index = PROJECTS.findIndex(({ id }) => id === project.id);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <Head>
        <title>{`${title} | Florian Kulig`}</title>
        <meta key="description" name="description" content={project.summary} />
      </Head>
      <main className="main-col">
        <Intro>
          <h1>{title}</h1>
          <p>{description}</p>
          {(github || externalLink) && (
            <div className="links">
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              )}
              {externalLink && (
                <a
                  href={externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {externalLink.endsWith(".pdf") ? "Thesis" : "Site"}
                </a>
              )}
            </div>
          )}
        </Intro>
        <Figure>
          <Image src={image.src} alt={image.alt} sizes="90vw" priority />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </Figure>
        <Facts>
          <dt>{project.date.includes("-") ? "Timeframe" : "Date"}</dt>
          <dd>{project.date.replace(" - ", " – ")}</dd>
          <dt>Built with</dt>
          <dd>{project.technologies.join(", ")}</dd>
          {client && (
            <>
              <dt>Client</dt>
              <dd>
                <Person {...client} />
              </dd>
            </>
          )}
          {team && (
            <>
              <dt>Team</dt>
              <dd>
                {team.map((person, i) => (
                  <span key={person.name}>
                    {i > 0 && ", "}
                    <Person {...person} />
                  </span>
                ))}
              </dd>
            </>
          )}
        </Facts>
        <Next>
          Next:{" "}
          <Link className="link" href={`/project/${next.id}`}>
            {next.title}
          </Link>
        </Next>
      </main>
    </>
  );
};

export default ProjectDetailPage;
