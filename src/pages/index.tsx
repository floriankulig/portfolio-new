import { PointCloud } from "components/PointCloud";
import { ProjectFigure } from "components/ProjectFigure";
import { ProjectList } from "components/ProjectList";
import { Reveal } from "components/Reveal";
import styled from "styled-components";
import { FEATURED_PROJECTS, MORE_PROJECTS } from "ts/content";

const Intro = styled.section`
  display: grid;
  align-items: center;
  gap: 2rem 4rem;
  padding-block: clamp(2.5rem, 7vw, 4rem) clamp(2.5rem, 6vw, 4rem);

  @media (${({ theme }) => theme.bp.medium}) {
    grid-template-columns: 1fr 1fr;
    padding-block: 1.5rem 3rem;
  }

  h1 {
    font-size: clamp(2rem, 4.2vw, 3.25rem);
    line-height: 1.12;
    text-wrap: balance;
  }
  p {
    padding-top: 1.25rem;
    font-size: clamp(1rem, 1.5vw, 1.125rem);
    max-width: 44ch;
    text-wrap: pretty;
  }
`;

const Work = styled.section`
  display: grid;
  gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem);
  scroll-margin-top: 2rem;

  @media (${({ theme }) => theme.bp.small}) {
    grid-template-columns: 1fr 1fr;
    & > :first-child {
      grid-column: 1 / -1;
    }
  }
`;

const More = styled.section`
  padding-top: clamp(4rem, 9vw, 7rem);

  h2 {
    font-size: 1.0625rem;
    letter-spacing: -0.015em;
    padding-bottom: 1rem;
  }
`;

const Home = () => {
  const [first, ...rest] = FEATURED_PROJECTS;
  return (
    <main className="main-col">
      <Intro>
        <div>
          <h1>Machine Learning Researcher</h1>
          <p>
            Machine learning for robots and vehicles that act in the real world.
            M.Sc. student at TU Munich, part-time at BMW and Isar Robotics.
          </p>
        </div>
        <PointCloud />
      </Intro>
      <Work id="work" aria-label="Work">
        <ProjectFigure project={first} ratio="16 / 9" sizes="90vw" priority />
        {rest.map((project) => (
          <Reveal key={project.id}>
            <ProjectFigure
              project={project}
              ratio="3 / 2"
              sizes="(min-width: 721px) 45vw, 90vw"
            />
          </Reveal>
        ))}
      </Work>
      <Reveal>
        <More>
          <h2>More</h2>
          <ProjectList projects={MORE_PROJECTS} />
        </More>
      </Reveal>
    </main>
  );
};

export default Home;
