import { createGlobalStyle } from "styled-components";
import theme from "./theme";

const GlobalStyle = createGlobalStyle`
  :root{
    --text1: ${theme.text1};
    --text2: ${theme.text2};
    --text3: ${theme.text3};
    --bg1: ${theme.bg1};
    --bg2: ${theme.bg2};
    --bg3: ${theme.bg3};
  }
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    -webkit-tap-highlight-color: transparent;
  }
  *,
  *:before,
  *:after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  :focus-visible {
    outline: 2px solid var(--text1);
    outline-offset: 4px;
    border-radius: 2px;
  }
  body {
    line-height: 1.6;
    background-color: var(--bg1);
    color: var(--text2);
    font-size: 16px;
    font-family: var(--jakarta), sans-serif;
  }
  h1, h2, h3 {
    font-family: var(--poppins), sans-serif;
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: -0.03em;
    color: var(--text1);
  }
  li {
    list-style: none;
  }
  a {
    text-decoration: none;
    color: inherit;
  }

  .main-col {
    max-width: 90rem;
    margin-inline: auto;
    padding-inline: 5vw;
    @media (${theme.bp.small}){
      padding-inline: ${theme.mainColPadding};
    }
  }
  .link {
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
    transition: background-size 0.3s ease-out;
    &:hover, &[aria-current="page"] {
      background-size: 100% 1px;
    }
  }
  .page {
    animation: fade 0.4s ease-out;
  }
  @keyframes fade {
    from { opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *:before, *:after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

export default GlobalStyle;
