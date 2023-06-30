import Head from 'next/head'
import LayoutDefault from 'layouts/LayoutDefault'
import HeaderOne from 'components/header/HeaderOne'
import AboutTwo from 'container/about-us/AboutTwo'
import IconBoxOne from 'container/icon-box/elements/IconBoxOne'
import FooterOne from 'container/footer/FooterOne'
import { useEffect, useState } from 'react'
import ResultsOne from 'container/results/ResultsOne'
import { useRouter } from 'next/router'

export default function Simulacion() {

    const router = useRouter();

    const [monto, setMonto] = useState(0)
    const [plazo, setPlazo] = useState(0)
    const [place, setPlace] = useState('')
    
    useEffect(() => {
        if (router.isReady){
            setMonto(router.query.monto); 
            setPlazo(router.query.plazo); 
            setPlace(router.query.ciudad); 
        }
    }, [router.isReady]);


    return (
        <>
            <Head>
                <title>Simulación de crédito | Credifom</title>
                <meta name="description" content="Te prestamos desde $2,000 a $300,000 pesos" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <LayoutDefault className="template-color-1 template-font-1 bg_color--1" unshowPopForm={true}>

                <HeaderOne />

                {
                    monto != 0 && plazo !==0 ?
                    <ResultsOne money={monto} fortnightly={plazo} city={place} />
                    :
                    <></>
                }

               

                <AboutTwo />
                <IconBoxOne />
                <FooterOne submit={true}/>

            </LayoutDefault>
        </>
    )
}
