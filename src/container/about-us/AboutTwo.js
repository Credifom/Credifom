import { Col, Container, Row } from "react-bootstrap";
import Button from "components/button";
import SlickSlider from "components/slick";
import CarouselSliderItem from "components/carousel-slider";
import carouselSliderData from '../../data/carousel-slider/CarouselSliderThree.json';
import SliderSwiper from "components/swiper";
import { useState } from 'react';
import Marquee from "react-fast-marquee";

const AboutTwo = () => {

    const [swiper, updateSwiper] = useState(null);

    const params = {
        autoplay: {
            delay: 1,
            disableOnInteraction: false
        },
        slidesPerView: "auto",
        direction: "vertical",
        speed: 4000,
        loop: true,
        grabCursor: true,
        breakpoints: {
            320: {
                slidesPerView: 2
            },
            601: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 4
            }
        }
    };

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        speed: 4000,
        autoplaySpeed: 4000,
        cssEase: "linear",
        vertical: true,

        pauseOnHover: false,

        responsive: [
            {
                "breakpoint": 801,
                "settings": {
                    slidesToShow: 2,
                    arrows: false,
                }
            },
            {
                "breakpoint": 577,
                "settings": {
                    vertical: false,
                    slidesToShow: 1,
                    waitForAnimate: false, pauseOnFocus: false, pauseOnHover: false, swipe: false,
                    arrows: false,
                }
            }
        ]

    };

    return (
        <div className="about-area-two bg_color--1 mt--120 mt_md--80 mt_sm--80 ptb--90 ptb-md--80 ptb-sm--80" id="descuentoDeNomina" style={{ scrollMarginTop: "80px" }}>
            <Container className='position-relative' fluid="sm">
                <Row className="align-items-center">
                    <Col lg={6}>
                        <div className="about-inner authentic-about">
                            <h2 className="heading heading-h2 wow move-up">
                                Descuento de nómina
                            </h2>

                            <p className="wow move-up">
                                El monto prestado se divide en cuotas con intereses fijos incluidos, que serán descontados automáticamente de manera mensual, semanal o quincenal de tu cuenta de nómina.
                                <br></br><br></br>
                                El objetivo es que pagues tu crédito sin retrasos y, además, mantengas tu liquidez y seguridad económica.
                            </p>

                            <div className="bk-separator--40" />

                            <Button
                                type={'link'}
                                btnText={'Contacto'}
                                btnLink={'#contacto'}
                                size={'lg'}
                                color={'theme'}
                                btnStyle={'rounded'}
                            />
                        </div>
                    </Col>

                    {/* <Col lg={6} className="carousel-vertical-container pt_sm--40">
                        <SlickSlider settings={settings}
                            classes="brook-element-carousel slick-arrow-center slick-dots-bottom slick-gutter-15">
                            {carouselSliderData.map(carousel => (
                                <CarouselSliderItem
                                    key={carousel.id}
                                    center={false}
                                    title={carousel.title}
                                    icon={carousel.icon}
                                />
                            ))}
                        </SlickSlider>
                    </Col> */}

                    <Col lg={6} className="vertical-marquee d-none d-lg-flex">
                        <Marquee direction='right' speed={15}>
                            {carouselSliderData.map(carousel => (
                                <div className="item-marquee"  key={carousel.id}>
                                    <CarouselSliderItem
                                        key={carousel.id}
                                        center={false}
                                        title={carousel.title}
                                        icon={carousel.icon}
                                    />
                                </div>
                            ))}
                            {carouselSliderData.map(carousel => (
                                <div className="item-marquee"  key={carousel.id}>
                                    <CarouselSliderItem
                                        key={carousel.id}
                                        center={false}
                                        title={carousel.title}
                                        icon={carousel.icon}
                                    />
                                </div>
                            ))}
                        </Marquee>
                    </Col>

                    <Col lg={6} className="d-block d-lg-none vertical-marquee-mobile mt--40">
                        <Marquee>
                            {carouselSliderData.map(carousel => (
                                <div className="item-marquee"  key={carousel.id}>
                                    <CarouselSliderItem
                                        key={carousel.id}
                                        center={false}
                                        title={carousel.title}
                                        icon={carousel.icon}
                                    />
                                </div>
                            ))}
                        </Marquee>
                    </Col>

                    {/* <Col xs={12}>
                        <div className="brand-wrapper">
                            <div className={`discount__list brand-default carousel-vertical-container pt_sm--40`}>
                                <SliderSwiper settings={params} reference={updateSwiper} classes="brook-element-carousel slick-arrow-center slick-dots-bottom slick-gutter-15">
                                    {carouselSliderData.map(carousel => (
                                        <CarouselSliderItem
                                           key={carousel.id}
                                    center={false}
                                    title={carousel.title}
                                    icon={carousel.icon}
                                            className={"swiper-slide discount-item"}
                                        />
                                    ))}
                                </SliderSwiper>

                            </div>
                        </div>
                    </Col> */}
                </Row>
            </Container>
        </div>
    );
};

export default AboutTwo;
