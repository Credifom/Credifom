import Head from 'next/head'
import LayoutDefault from 'layouts/LayoutDefault'
import HeaderOne from 'components/header/HeaderOne'
import HeroBannerOne from 'container/hero-banner/HeroBannerOne'
import AboutOne from 'container/about-us/AboutOne'
import ClientLogoOne from 'container/client-logo/elements/ClientLogoOne'
import CarouselSliderOne from 'container/carousel-slider/CarouselSliderOne'
import AboutTwo from 'container/about-us/AboutTwo'
import IconBoxOne from 'container/icon-box/elements/IconBoxOne'
import FooterOne from 'container/footer/FooterOne'
import ImageSection from 'container/image-section/ImageSection'
import ScrollSpy from "react-ui-scrollspy";


export default function Home() {

  return (
    <>
      <Head>
        <title>Credifom</title>
        <meta name="description" content="Te prestamos desde $2,000 a $300,000 pesos" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <LayoutDefault className="template-color-1 template-font-1 bg_color--1">
        <HeaderOne />
        <ScrollSpy>
          <HeroBannerOne />
          <ClientLogoOne
            arrows={true}
            dots={true}
            variant="brand-style--1"
            wrapClasses="section-separator-with--border"
          />
          <AboutOne />
          <CarouselSliderOne />
          <ImageSection />
          <AboutTwo />
          <IconBoxOne />
          <FooterOne />
        </ScrollSpy>

      </LayoutDefault>
    </>
  )
}
