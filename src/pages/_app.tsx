import { Footer } from "components/Footer";
import { Header } from "components/Header";
import type { AppProps } from "next/app";
import Head from "next/head";
import { ThemeProvider } from "styled-components";
import { GlobalStyle, JAKARTA, POPPINS, theme } from "styles";

export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <>
      <Head>
        <title>Florian Kulig, ML Researcher</title>
        <meta
          key="description"
          name="description"
          content="Florian Kulig, machine learning researcher in Munich. Machine learning for robots and vehicles that act in the real world."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest"></link>
      </Head>
      <style jsx global>{`
        :root {
          --poppins: ${POPPINS.style.fontFamily};
          --jakarta: ${JAKARTA.style.fontFamily};
        }
      `}</style>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Header />
        {/* The key restarts the fade on every page change. */}
        <div className="page" key={router.asPath.split("#")[0]}>
          <Component {...pageProps} />
        </div>
        <Footer />
      </ThemeProvider>
    </>
  );
}
