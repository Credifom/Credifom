import { Container, Row, Col } from 'react-bootstrap'
import SlickSlider from "components/slick";
import CarouselSliderItem from "components/carousel-slider";
import carouselSliderData from '../../data/carousel-slider/CarouselSliderOne.json';
import carouselSliderDataTwo from '../../data/carousel-slider/CarouselSliderTwo.json';


const CarouselSliderOne = () => {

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
        pauseOnHover:false,

        responsive:[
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
                        <SlickSlider settings={settings}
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
                </Row>
            </Container>
        </div>
    );
};

export default CarouselSliderOne;