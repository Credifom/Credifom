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
import IconBoxTwo from 'container/icon-box/elements/IconBoxTwo'
import Offices from 'container/offices/Offices'
import Head from 'next/head'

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
  const [cities, setCities] = useState([])

  useEffect(() => {
    console.log(formData)
    document.getElementById("form-three").addEventListener("submit", () => {
      setSubmitForm(true)
    })
  }, [])

  return (
    <>

      <Head>
        <title>🫰Así de fácil, así de rápido</title>
      </Head>

      <LayoutDefault className="template-color-1 template-font-1 bg_color--1" formData={formData} setFormData={setFormData} cities={cities}>
        <HeaderOne />
        <HeroBannerOne formData={formData} setFormData={setFormData} setCities={setCities} />
        <ClientLogoOne
          arrows={false}
          dots={false}
          variant="brand-style--1"
          wrapClasses="section-separator-with--border"
        />
        <AboutOne />
        <IconBoxTwo />
        <CarouselSliderOne />
        <ImageSection />

        <AboutTwo />
        <IconBoxOne />
        <Offices />
        <FooterOne formData={formData} setFormData={setFormData} submit={submitForm} setCities={setCities} />

      </LayoutDefault>
    </>
  )
}
