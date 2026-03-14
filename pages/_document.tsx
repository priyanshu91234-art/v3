import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <meta name="description" content="Jay Alkhdhani Car World – Buy & Sell Premium Used Cars in Jetpur, Gujarat. Multi-brand inventory, transparent pricing, advance booking." />
        <meta property="og:title" content="Jay Alkhdhani Car World | Premium Used Cars Jetpur" />
        <meta name="theme-color" content="#E10000" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
