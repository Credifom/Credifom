import { Container, Row, Col } from 'react-bootstrap'
import SlickSlider from "components/slick";
import CarouselSliderItem from "components/carousel-slider";
import carouselSliderData from '../../data/carousel-slider/CarouselSliderOne.json';
import carouselSliderDataTwo from '../../data/carousel-slider/CarouselSliderTwo.json';
import SliderSwiper from "components/swiper";
import { useState } from 'react';


const CarouselSliderOne = () => {
    const [swiper, updateSwiper] = useState(null);

    const params = {
        autoplay: {
            delay: 1,
            disableOnInteraction: false
        },
        slidesPerView: "auto",
        speed: 4000,
        loop: true,
        grabCursor: true,
        freeMode: true,
        freeModeMomentum: false,
        breakpoints: {
            320: {
                slidesPerView: 1
            },
            601: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 4
            }
        }
    };

    const paramsTwo = {
        autoplay: {
            delay: 1,
            disableOnInteraction: false,
            reverseDirection: true
        },
        slidesPerView: "auto",
        speed: 4000,
        loop: true,
        freeMode: true,
        freeModeMomentum: false,
        grabCursor: true,
        breakpoints: {
            320: {
                slidesPerView: 1
            },
            601: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 4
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



    const NextArrow = ({ className, onClick }) => {
        return (
            <button className={`slick-btn ${className}`} onClick={onClick}>
                <i className="fa fa-angle-right" />
            </button>
        );
    };

    const PrevArrow = ({ className, onClick }) => {
        return (
            <button className={`slick-btn ${className}`} onClick={onClick}>
                <i className="fa fa-angle-left" />
            </button>
        );
    };

    const settings = {
        variableWidth: true,
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        speed: 4000,
        autoplaySpeed: 4000,
        cssEase: "linear",
        pauseOnHover: false,

        responsive: [
            {
                "breakpoint": 801,
                "settings": {
                    arrows: false,
                    variableWidth: false,
                    slidesToShow: 1
                }
            },
            {
                "breakpoint": 577,
                "settings": {
                    arrows: false,
                    variableWidth: false,
                    slidesToShow: 1
                }
            }
        ]

    };


    const settingsTwo = {
        variableWidth: true,
        dots: false,
        arrows: false,
        rtl:true,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        speed: 4000,
        autoplaySpeed: 4000,
        cssEase: "linear",
        pauseOnHover: false,

        responsive: [
            {
                "breakpoint": 801,
                "settings": {
                    arrows: false,
                    variableWidth: false,
                    slidesToShow: 1
                }
            },
            {
                "breakpoint": 577,
                "settings": {
                    arrows: false,
                    variableWidth: false,
                    slidesToShow: 1
                }
            }
        ]

    };

    return (
        <div className="carousel-slider-entities bg_color--1 section-separator-with--border pt--150 pt_md--80 pt_sm--80">
            <Container fluid="sm">
                <Row>
                    <h2 className='text-center mb--60'>Estamos presentes en estas entidades</h2>
                    <Col xs={12} className="pb--40">
                        <SlickSlider settings={settings}
                            classes="brook-element-carousel slick-arrow-center slick-dots-bottom slick-gutter-15">
                            {carouselSliderData.map(carousel => (
                                <CarouselSliderItem
                                    key={carousel.id}
                                    center={false}
                                    title={carousel.title}
                                />
                            ))}
                        </SlickSlider>
                    </Col>

                    <Col xs={12}>
                        <SlickSlider settings={settingsTwo}
                            classes="brook-element-carousel slick-arrow-center slick-dots-bottom slick-gutter-15">
                            {carouselSliderDataTwo.map(carousel => (
                                <CarouselSliderItem
                                    key={carousel.id}
                                    center={false}
                                    title={carousel.title}
                                />
                            ))}
                        </SlickSlider>
                    </Col>

                    {/* <Col xs={12}>
                        <div className="brand-wrapper pb--40">
                            <div className={`brand__list brand-default`}>
                                <SliderSwiper settings={params} reference={updateSwiper} classes="brook-element-carousel slick-arrow-center slick-dots-bottom slick-gutter-15">
                                    {carouselSliderData.map(carousel => (
                                        <CarouselSliderItem
                                            key={carousel.id}
                                            center={false}
                                            title={carousel.title}
                                            className={"swiper-slide cities"}
                                        />
                                    ))}
                                </SliderSwiper>

                            </div>
                        </div>
                    </Col>

                    <Col xs={12}>
                        <div className="brand-wrapper">
                            <div className={`brand__list brand-default`}>
                                <SliderSwiper settings={paramsTwo} reference={updateSwiper} classes="brook-element-carousel slick-arrow-center slick-dots-bottom slick-gutter-15">
                                    {carouselSliderDataTwo.map(carousel => (
                                        <CarouselSliderItem
                                            key={carousel.id}
                                            center={false}
                                            title={carousel.title}
                                            className={"swiper-slide cities"}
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

export default CarouselSliderOne;