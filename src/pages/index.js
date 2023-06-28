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
import { useEffect, useState } from 'react'
import ResultsOne from 'container/results/ResultsOne'

export default function Home() {

  const [formData, setFormData] = useState({
    money: '2000',
    fortnightly: '0',
    city: '',
    name: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });

  const [submitForm, setSubmitForm] = useState(false)

  useEffect(() => {
    document.getElementById("form-three").addEventListener("submit", () => {
      setSubmitForm(true)
    })
  }, [])

  return (
    <>
      <Head>
        <title>Credifom</title>
        <meta name="description" content="Te prestamos desde $2,000 a $300,000 pesos" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <LayoutDefault className="template-color-1 template-font-1 bg_color--1" formData={formData} setFormData={setFormData}>
        <HeaderOne />

        {
          submitForm ?
            <ResultsOne money={formData.money} fortnightly={formData.fortnightly} />
            :
            <>
              <HeroBannerOne formData={formData} setFormData={setFormData} />
              <ClientLogoOne
                arrows={false}
                dots={false}
                variant="brand-style--1"
                wrapClasses="section-separator-with--border"
              />
              <AboutOne />
              <CarouselSliderOne />
              <ImageSection />
            </>
        }
        <AboutTwo />
        <IconBoxOne />
        <FooterOne formData={formData} setFormData={setFormData} submit={submitForm} />

      </LayoutDefault>
    </>
  )
}
