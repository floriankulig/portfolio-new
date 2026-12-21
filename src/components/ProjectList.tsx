import { getProjectYear } from "helpers";
import Link from "next/link";
import styled from "styled-components";
import { Project } from "ts/types";

const StyledList = styled.ul`
  border-top: 1px solid var(--bg3);

  li {
    border-bottom: 1px solid var(--bg3);
  }
  a {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1.5rem;
    padding-block: 1rem;
    transition: color 0.3s ease-out;

    @media (${({ theme }) => theme.bp.small}) {
      grid-template-columns: 1fr 1fr 3rem;
    }
  }
  span {
    font-size: 0.9375rem;
    color: var(--text3);
  }
  .keywords {
    display: none;
    @media (${({ theme }) => theme.bp.small}) {
      display: block;
    }
  }
  .year {
    text-align: right;
  }
  &:hover a:not(:hover) {
    color: var(--text3);
  }
`;

export const ProjectList: React.FC<{ projects: Project[] }> = ({
  projects,
}) => (
  <StyledList>
    {projects.map((project) => (
      <li key={project.id}>
        <Link href={`/project/${project.id}`}>
          {project.title}
          <span className="keywords">{project.keywords.join(", ")}</span>
          <span className="year">{getProjectYear(project)}</span>
        </Link>
      </li>
    ))}
  </StyledList>
);
