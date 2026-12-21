import React from "react";
import styled from "styled-components";

export const Entries = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const StyledEntry = styled.div`
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 1.5rem;
    justify-content: space-between;
  }
  h3 {
    font-size: 1.0625rem;
    letter-spacing: -0.015em;
    line-height: 1.5;
  }
  .meta {
    font-size: 0.9375rem;
    color: var(--text3);
    white-space: nowrap;
  }
  .now {
    color: var(--text1);
    &::before {
      content: "";
      display: inline-block;
      width: 0.4375rem;
      height: 0.4375rem;
      margin-right: 0.5rem;
      border-radius: 50%;
      background: #3f9d6b;
      vertical-align: 0.0625rem;
    }
    &::after {
      content: ", ";
    }
  }
  p {
    padding-top: 0.25rem;
    max-width: 62ch;
    text-wrap: pretty;
  }
  .org {
    color: var(--text3);
    padding-top: 0;
  }
`;

interface EntryProps {
  title: string;
  org: string;
  meta: string;
  /** Marks what is happening right now. */
  now?: boolean;
  children: React.ReactNode;
}

export const Entry: React.FC<EntryProps> = ({
  title,
  org,
  meta,
  now,
  children,
}) => (
  <StyledEntry>
    <div className="head">
      <h3>{title}</h3>
      <span className="meta">
        {now && <span className="now">Now</span>}
        {meta}
      </span>
    </div>
    <p className="org">{org}</p>
    <p>{children}</p>
  </StyledEntry>
);
