import React from 'react';
import {Col, Container, Row} from "react-bootstrap";
import AboutThumb from "components/about-us/thumbnail/AboutThumbOne";
import thumb from '../../../public/img/about/hero-banner.png'
import ContactFormOne from 'components/forms/ContactFormOne';

const HeroBannerOne = () => {
    return (
        <div className="hero-banner bg_color--1 ptb--120 ptb-md--80 ptb-sm--80">
            <Container>
                <Row>
                    <Col lg={5} className='pt--60'>
                        <div className="hero-inner authentic-about pr--30">
                            <h5 className="heading heading-h5 wow move-up">👌 Así de fácil, así de rápido</h5>
                            <h1 className="heading heading-h1 heading-font line-height-1-5 wow move-up">
                                ¿Eres trabajador del <span className='highlighted'>sector público</span>?
                            </h1>
                            <p className="line-height-1-6 dark-2 wow move-up">
                                Te prestamos desde $2,000 a $300,000 pesos
                            </p>
                            <div className="bk-separator--42"/>
                            <ContactFormOne/>
                        </div>
                    </Col>

                    <Col lg={7}>
                        <AboutThumb
                            thumb={thumb}
                            className="about-thumb text-center text-lg-right mt_md--40 mt_sm--40"
                        />
                    </Col>

                    
                </Row>
            </Container>
        </div>
    );
};

export default HeroBannerOne;
