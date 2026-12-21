import styled from "styled-components";
import { EMAIL, GITHUB, LINKEDIN, MAILTO } from "ts/content";

const StyledFooter = styled.footer`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding-block: clamp(5rem, 12vw, 9rem) 2.5rem;
  font-size: 0.9375rem;

  div {
    display: flex;
    gap: clamp(1rem, 3vw, 2rem);
  }
`;

export const Footer = () => (
  <StyledFooter className="main-col">
    <a className="link" href={MAILTO}>
      {EMAIL}
    </a>
    <div>
      <a className="link" href={GITHUB} target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
      <a
        className="link"
        href={LINKEDIN}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
    </div>
  </StyledFooter>
);
