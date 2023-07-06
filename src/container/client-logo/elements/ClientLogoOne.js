import {Fragment, useState} from 'react';
import {Container, Row, Col} from 'react-bootstrap';
import SliderSwiper from "components/swiper";
import ClientLogoItem from "components/client-logo/ClientLogoItemOne";
import clientLogos from '../../../data/client-logo';
import Marquee from "react-fast-marquee";

const ClientLogoOne = ({arrows, dots, wrapClasses, variant}) => {
    const [swiper, updateSwiper] = useState(null);

    const params = {
        autoplay: {
            delay: 1,
            disableOnInteraction: false
        },
        slidesPerView: 'auto',
        speed: 4000,
        loop: true,
        grabCursor: true,
        breakpoints: {
            320: {
                slidesPerView: 1
            },
            601: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 3
            }
        }
    };

    const goNext = () => {
        if (swiper !== null) {
            swiper.slideNext();
        }
    };
    const goPrev = () => {
        if (swiper !== null) {
            swiper.slidePrev();
        }
    };

    return (
        <div className={`bk-brand-area bg_color--1 pt--150 pt_md--80 pt_sm--80 ${wrapClasses ? wrapClasses : ""}`}>
       
                <Row>
                    <Col xs={12}>
                        <div className="brand-wrapper">
                            <p className='brand-logos-heading'>Convenios actuales</p>
                            <div className={`brand__list brand-default ${variant ? variant : ""}`}>
                                <Marquee>
                                    {clientLogos.map(logo => (
                                        <ClientLogoItem key={logo.id} clientLogo={logo.logo} slideClass="swiper-slide"/>
                                    ))}
                                </Marquee>
                             
                            </div>
                        </div>
                    </Col>
                </Row>
    
        </div>
    );
};

export default ClientLogoOne;