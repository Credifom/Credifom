import React from 'react';
import {Col, Container, Row} from "react-bootstrap";
import AboutThumb from "components/about-us/thumbnail/AboutThumbOne";
import thumb from '../../../public/img/about/hero-banner.png'

const HeroBannerOne = () => {
    return (
        <div className="brook-about-area bg_color--1 ptb--120 ptb-md--80 ptb-sm--80">
            <Container>
                <Row className="align-items-center">
                    <Col lg={6}>
                        <div className="about-inner authentic-about pr--30">
                            <h6 className="heading heading-h6 theme-color wow move-up">👌 Así de fácil, así de rápido</h6>
                            <div className="bk-separator--30"/>
                            <h3 className="heading heading-h3 heading-font line-height-1-5 wow move-up">
                                ¿Eres trabajador del sector público?
                            </h3>

                            <div className="bk-separator--40"/>
                            <p className="bk_pra font-20 line-height-1-6 dark-2 heading-font2 wow move-up">
                                Te prestamos desde $2,000 a $300,000 pesos
                            </p>
                            <div className="bk-separator--65"/>
                        </div>
                    </Col>

                    <Col lg={6}>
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
