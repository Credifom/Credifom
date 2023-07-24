import React from 'react';
import { Col, Container, Row } from "react-bootstrap";
import AboutThumb from "components/about-us/thumbnail/AboutThumbOne";
import thumb from '../../../public/img/about/hero-banner.png'
import ContactFormOne from 'components/forms/ContactFormOne';
import icon from '../../../public/img/icons/icon-plant-dollar.svg'
import Image from 'next/image';

const HeroBannerOne = ({formData, setFormData, setCities}) => {
    return (
        <div className="hero-banner bg_color--1 pt--120 pb--60 pt_md--80 pt_sm--80">
            <Container fluid="sm">
                <Row>
                    <Col lg={5} className='pt--60'>
                        <div className="hero-inner authentic-about">
                            <h5 className="heading heading-h5 wow move-up">👌 Así de fácil, así de rápido</h5>
                            <h1 className="heading heading-h1 heading-font wow move-up">
                                ¿Eres trabajador del <span className='highlighted'>sector público</span>?
                            </h1>
                            <p className="line-height-1-5 dark-2 wow move-up">
                                Te prestamos desde $2,000.00 hasta $300,000.00
                            </p>
                            <div className="bk-separator--42" />
                            <ContactFormOne formData={formData} setFormData={setFormData} setCities={setCities}/>
                        </div>
                    </Col>

                    <Col lg={7} className='position-relative'>
                        <AboutThumb
                            thumb={thumb}
                            className="about-thumb text-center text-lg-right mt_md--40 mt_sm--40"
                        />
                        <div className='card-hero-image'>
                            <Image src={icon} width={70} height={70} alt="thumb" />
                            <div className='inner'>
                                <h2>+21,000</h2>
                                <p>Créditos dispersados</p>
                            </div>

                        </div>
                    </Col>


                </Row>
            </Container>
        </div>
    );
};

export default HeroBannerOne;
