import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700&display=swap" rel="stylesheet" />

        <title>🫰Así de fácil, así de rápido</title>
        <meta name="title" content="🫰Así de fácil, así de rápido" />
        <meta name="description" content="Te prestamos desde $2,000.00 hasta $300,000.00" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://credifom.com.mx/" />
        <meta property="og:title" content="🫰Así de fácil, así de rápido" />
        <meta property="og:description" content="Te prestamos desde $2,000.00 hasta $300,000.00" />
        <meta property="og:image" content="/meta-img-credifom.jpg" />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://credifom.com.mx/" />
        <meta property="twitter:title" content="🫰Así de fácil, así de rápido" />
        <meta property="twitter:description" content="Te prestamos desde $2,000.00 hasta $300,000.00" />
        <meta property="twitter:image" content="/meta-img-credifom.jpg" />


        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff"></meta>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
