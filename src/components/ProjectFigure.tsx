import { getProjectYear } from "helpers";
import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { Project } from "ts/types";

const StyledFigure = styled(Link)<{ $ratio: string }>`
  display: block;

  .frame {
    position: relative;
    aspect-ratio: ${({ $ratio }) => $ratio};
    overflow: hidden;
    border-radius: 6px;
    background: var(--bg3);
  }
  img {
    object-fit: cover;
    transition: transform 0.6s ease-out;
  }
  &:hover img {
    transform: scale(1.015);
  }

  .text {
    display: flex;
    justify-content: space-between;
    gap: 1.5rem;
    padding-top: 0.875rem;
  }
  h3 {
    font-size: 1.0625rem;
    letter-spacing: -0.015em;
    line-height: 1.5;
  }
  p,
  .year {
    font-size: 0.9375rem;
    color: var(--text3);
  }
`;

interface ProjectFigureProps {
  project: Project;
  /** CSS aspect-ratio the cover is cropped to. */
  ratio: string;
  sizes: string;
  priority?: boolean;
}

export const ProjectFigure: React.FC<ProjectFigureProps> = ({
  project,
  ratio,
  sizes,
  priority,
}) => {
  const { image } = project;
  return (
    <StyledFigure href={`/project/${project.id}`} $ratio={ratio}>
      <div className="frame">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
        />
      </div>
      <div className="text">
        <div>
          <h3>{project.title}</h3>
          <p>
            {project.summary}
            {image.caption && ` ${image.caption}.`}
          </p>
        </div>
        <span className="year">{getProjectYear(project)}</span>
      </div>
    </StyledFigure>
  );
};
