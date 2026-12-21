import React from "react";
import styled from "styled-components";

const StyledSection = styled.section`
  display: grid;
  gap: 1.25rem 3rem;
  padding-block: 2rem 3rem;
  border-top: 1px solid var(--bg3);

  @media (${({ theme }) => theme.bp.small}) {
    grid-template-columns: 180px 1fr;
  }

  h2 {
    font-size: 1.0625rem;
    letter-spacing: -0.015em;
    line-height: 1.5;
    color: var(--text3);
  }
`;

interface AboutSectionProps {
  label: string;
  children: React.ReactNode;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  label,
  children,
}) => (
  <StyledSection>
    <h2>{label}</h2>
    <div>{children}</div>
  </StyledSection>
);
