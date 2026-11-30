import Head from "next/head";
import Script from "next/script";

interface MetaProps {}

const Meta: React.FC<MetaProps> = () => (
  <>
    <Head>
      <meta charSet="utf-8" />
      <meta httpEquiv="x-ua-compatible" content="ie=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="darkorange" />
      <link rel="shortcut icon" href="/favicon.svg" />

      <title>regirock365</title>
    </Head>

    {/* Plausible and Fathom (in _app.tsx) both track pageviews; drop one. */}
    <Script
      strategy="afterInteractive"
      data-domain="regirock365.com"
      src="https://plausible.io/js/plausible.js"
    />
  </>
);

export default Meta;
