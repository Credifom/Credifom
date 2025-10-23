import React, { useState, useEffect, useRef } from 'react';
import { Col, Container, Row } from "react-bootstrap";
import Image from 'next/image';

import contactIcon from '../../assets/img/offices/contactIcon.svg';
import close from '../../assets/img/offices/close.svg';

import ContactNumbers from 'components/contact-numbers/ContactNumbers';

import leftArrow from '../../assets/img/offices/arrow-left-s-line.svg';
import rightArrow from '../../assets/img/offices/arrow-right-s-line.svg';

const Offices = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalData, setModalData] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slides, setSlides] = useState([]);
    const sliderRef = useRef(null);

    const cards = [
        {
            title: 'Ignea',
            description: 'Ignea Servicios y Consultoria, S.A. de C.V. <br/><br/> Juan Escutia No. 94, Col. Condesa, Alcaldía Cuauhtemoc, C.P. 03940',
            emails: ["lizcortes@recit.mx", "victor.fernandez@recit.mx"],
            phones: ["5587894721", "5586628815", "5563634196"]
        },
        // {
        //     title: 'Cmonit',
        //     description: 'Corporativo de Servicios Integrales RJG, S.A. de C.V. <br/><br/> Calzada Vallejo No. 1758, Col. Santa Rosa, Alcaldía Gustavo A. Madero, C.P. 07620',
        //     emails: ["administración@cmonit.com.mx"],
        //     phones: ContactNumbers,
        // },
        {
            title: 'Abogados y Consultores Asociados',
            description: 'Delgado Perdomo Virginia <br/><br/> Vicente Guerrero No. Ext. 3 Col. Santa Ana Tlapaltitlán Mun. Toluca C.P. 50160',
            emails: ['viky310372@hotmail.com'],
            phones: ["5555555555", "7221571282", "7228414988"]
        },
        {
            title: 'JGS',
            description: 'Jgs Servicios De Recuperación De Cartera S.C. <br/><br/> Revolución No. Ext. 2 No. Int. 401 Col. Los Reyes Mun. Tultitlán C.P. 54900',
            emails: ['ogutierrez@jgscyc.com.mx'],
            phones: ["5620895666", "5550350764", "5550350746"]
        },
        {
            title: 'Aim',
            description: 'Servicios Profesionales Y Empresariales Aim De Oriente, S.A. De C.V. <br/><br/> Manuel J Tello No. Ext. 126 Col. Adolfo López Mateos Mun. Venustiano Carranza C.P. 15670',
            emails: ["contacto@profesionalesaim.com", "j.hernandez@profesionalesaim.com"],
            phones: ["5568668300", "5543960352"]
        },
        {
            title: 'TUTRATO',
            description: 'Sistemas De Contacto Legons, S.A. De C.V. <br/><br/> Calle 13 No. Ext. 146 No. Int. 6 Col. Progreso Nacional Mun. Gustavo A. Madero C.P. 7600',
            emails: ["c.najera@tutrato.com.mx", "i.benumea@somostutrato.com"],
            phones: ["5566117182", "5598043374"]
        },
        {
            title: 'COEFREEX',
            description: 'Sistemas De Recuperación Integral S.A. De C.V. <br/><br/> Av. Instituto Politécnico Nacional No. Ext. 2021 No. Int. 4 Col. Lindavista Mun. Gustavo A. Madero C.P. 7300',
            emails: ['jguzman@coefreex.com'],
            phones: ["5593170914",
                "4776431187",
                "5578163641",
                "5626520922",
                "5529815629",
                "5632551246",
                "5616574455",
                "5635310171",
                "5566024202",
                "5635310171",
                "5518351712",
                "5610364967"]
        }
    ];

    const handleOpenModal = (title) => {
        const data = cards.find(c => c.title === title);
        setModalData(data);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    const goToSlide = (index) => setCurrentSlide(index);

    // --- AUTO SLIDE CADA 5 SEGUNDOS, PAUSADO SI MODAL ESTÁ ABIERTO ---
    useEffect(() => {
        if (!isModalOpen) {
            const interval = setInterval(() => {
                nextSlide();
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [currentSlide, isModalOpen]);
    // -----------------------------------

    // --- CALCULAR SLIDES DEPENDIENDO DE MOBILE O DESKTOP ---
    useEffect(() => {
        const updateSlides = () => {
            const isMobile = window.innerWidth <= 768; // tu breakpoint sm
            const perSlide = isMobile ? 1 : 2;
            const newSlides = [];
            for (let i = 0; i < cards.length; i += perSlide) {
                newSlides.push(cards.slice(i, i + perSlide));
            }
            setSlides(newSlides);
        };

        updateSlides();
        window.addEventListener('resize', updateSlides);
        return () => window.removeEventListener('resize', updateSlides);
    }, []);
    // -----------------------------------

    // --- TOUCH EVENTS PARA SWIPE ---
    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        let startX = 0;
        let endX = 0;

        const handleTouchStart = (e) => {
            startX = e.touches[0].clientX;
        };

        const handleTouchMove = (e) => {
            endX = e.touches[0].clientX;
        };

        const handleTouchEnd = () => {
            const diff = startX - endX;
            if (Math.abs(diff) > 50) { // umbral para swipe
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        };

        slider.addEventListener('touchstart', handleTouchStart);
        slider.addEventListener('touchmove', handleTouchMove);
        slider.addEventListener('touchend', handleTouchEnd);

        return () => {
            slider.removeEventListener('touchstart', handleTouchStart);
            slider.removeEventListener('touchmove', handleTouchMove);
            slider.removeEventListener('touchend', handleTouchEnd);
        };
    }, [slides]);

    return (
        <div className="offices-section pt--120 pt_md--80 pt_sm--80" id='despachos'>
            <Container fluid="sm">
                <Row className='rowOffices'>
                    <Col>
                        <h2>Despachos de cobranza</h2>
                        <p>
                            CREDIFOM S.A.P.I de C.V SOFOM E.N.R, informa al publico en general que cuenta con los siguientes despachos de cobranza, que gestionan nuestra cartera y están inscritos en el Registro de Despachos de Cobranza de la CONDUSEF:{" "}
                            <a href='https://eduweb.condusef.gob.mx/redeco/wpresultados.aspx?0,CREDIFOM,,0,,,' target='_blank'>Resultados</a>
                        </p>
                    </Col>
                    <Col className='listContact'>
                        <div className="slider-container">
                            <div
                                ref={sliderRef}
                                className="slider"
                                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                                {slides.map((slide, idx) => (
                                    <div key={idx} className="slide">
                                        {slide.map((card, i) => (
                                            <div key={i} className='cardContact'>
                                                <div className='icon-wrapper'>
                                                    <Image src={contactIcon} alt='Contact'></Image>
                                                </div>
                                                <h5>{card.title}</h5>
                                                <p dangerouslySetInnerHTML={{ __html: card.description }}></p>
                                                <button onClick={() => handleOpenModal(card.title)}>Contactar</button>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {/* FLECHAS REEMPLAZADAS POR IMÁGENES */}
                            <button className='arrow left' onClick={prevSlide}>
                                <Image src={leftArrow} alt="Anterior" />
                            </button>
                            <button className='arrow right' onClick={nextSlide}>
                                <Image src={rightArrow} alt="Siguiente" />
                            </button>

                            <div className='dots'>
                                {slides.map((_, idx) => (
                                    <span
                                        key={idx}
                                        className={currentSlide === idx ? 'dot active' : 'dot'}
                                        onClick={() => goToSlide(idx)}
                                    ></span>
                                ))}
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>

            {/* Modal */}
            {isModalOpen && modalData && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: '500',
                }}>
                    <div className="modal-content" style={{
                        backgroundColor: 'white', padding: '24px 50px 60px 50px',
                        borderRadius: '8px', width: '500px', textAlign: 'center',
                        position: 'relative'
                    }}>
                        <button onClick={handleCloseModal} style={{
                            position: 'absolute', top: '24px', right: '24px',
                            background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer',
                            marginBottom: '16px'
                        }}>
                            <Image src={close} alt="Cerrar"></Image>
                        </button>

                        <h5 className='titleCard'>Contacta a {modalData.title}</h5>

                        {/* Correos */}
                        {modalData.emails && modalData.emails.length > 0 && (
                            <div className='itemCard item1'>
                                <p>Correo{modalData.emails.length > 1 ? 's' : ''}</p>
                                {modalData.emails.map((email, index) => (
                                    <div key={index}>
                                        <a href={`mailto:${email}`} target='_blank'>{email}</a>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Teléfonos */}
                        {modalData.phones && modalData.phones.length > 0 ? (
                            <div className='itemCard'>
                                <p>Teléfono{modalData.phones.length > 1 ? 's' : ''}</p>
                                {modalData.phones.map((phone, index) => (
                                    <div key={index}>
                                        <a href={`tel:${phone}`} target='_blank'>{phone}</a>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className='itemCard'>
                                <p>Teléfonos</p>
                                <div className='listNumbers'>
                                    <ContactNumbers />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Offices;
