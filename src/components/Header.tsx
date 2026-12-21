import Link from "next/link";
import { useRouter } from "next/router";
import styled from "styled-components";
import { MAILTO } from "ts/content";

const StyledHeader = styled.header`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-block: clamp(1.25rem, 4vw, 2rem);
  font-size: 0.9375rem;

  nav {
    display: flex;
    gap: clamp(1rem, 3vw, 2rem);
  }
`;

export const Header = () => {
  const { pathname } = useRouter();
  return (
    <StyledHeader className="main-col">
      <Link href="/">Florian Kulig</Link>
      <nav>
        <Link className="link" href="/#work">
          Work
        </Link>
        <Link
          className="link"
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
        >
          About
        </Link>
        <a className="link" href={MAILTO}>
          Email
        </a>
      </nav>
    </StyledHeader>
  );
};
