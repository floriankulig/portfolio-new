import { rgba } from "polished";
import styled from "styled-components";

const StyledIntro = styled.header`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-bottom: 1rem;

  h1 {
    font-size: clamp(2.5rem, 12dvw, 6rem);
    font-weight: 600;
    letter-spacing: -0.06em;
    line-height: 1;
    width: fit-content;
    padding-block: 0.05em 0.1em;
    padding-inline: 0 0.1em;
    background: var(--text1);
    background-image: radial-gradient(
      circle at 20% 0%,
      ${({ theme }) => rgba(theme.bg3, 0.45)} 0%,
      transparent 45%
    );
    color: transparent;
    background-clip: text;

    .pronunciation {
      padding-left: 0.25em;
      font-family: var(--jakarta);
      font-size: 0.4em;
      font-weight: 500;
      letter-spacing: -0.02em;
      white-space: nowrap;
      vertical-align: middle;
      color: var(--text3);
    }
  }

  p {
    font-family: var(--jakarta);
    font-size: clamp(1rem, 2.4vw, 1.25rem);
    line-height: 1.6;
    color: ${({ theme }) => rgba(theme.text2, 0.85)};
    max-width: 70ch;
    word-break: keep-all;
    text-wrap: pretty;

    b {
      font-weight: 600;
      color: var(--text2);
    }
  }
`;

export const AboutIntro = () => (
  <StyledIntro>
    <h1>
      About Flo <span className="pronunciation">/floʊ/</span>
    </h1>
    <p>
      I&apos;m an ML research engineer and M.Sc. student in Robotics,
      Cognition, Intelligence at TU Munich. I work on perception for machines
      that act in the physical world: end-to-end models for automated driving
      at BMW, and 3D vision for humanoid soccer robots with FC Isar Robotics.
    </p>
    <p>
      Before that, I spent four years as a software engineer at Capgemini, most
      recently leading an engineering team of 8. That taught me how to build systems
      that hold up in production. My move into machine learning started with
      my research thesis, supervised by Bosch, where I built a multimodal model
      that predicts braking from camera and vehicle data in under 8 ms on a
      Raspberry Pi.
    </p>
  </StyledIntro>
);
