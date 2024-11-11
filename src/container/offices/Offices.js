import React, { useState } from 'react';
import { Col, Container, Row } from "react-bootstrap";
import Image from 'next/image';

import contactIcon from '../../assets/img/offices/contactIcon.svg';
import close from '../../assets/img/offices/close.svg';

const Offices = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [isIgnea, setIsIgnea] = useState(false); // Nuevo estado para diferenciar los modales

    const handleOpenModal = (title) => {
        setModalTitle(title);
        setIsIgnea(title === 'Ignea'); // True si es "Ignea", false si es "Cmonit"
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="offices-section pt--120 pt_md--80 pt_sm--80" id='despachos'>
            <Container fluid="sm">
                <Row className='rowOffices'>
                    <Col>
                        <h2>Despachos de cobranza</h2>
                        <p>Trabajamos con soluciones personalizadas, asegurando un proceso sencillo para apoyar su tu avance económico.</p>
                    </Col>
                    <Col className='listContact'>
                        <div className='cardContact'>
                            <div className='icon-wrapper'>
                                <Image src={contactIcon} alt='Contact'></Image>
                            </div>
                            <h5>Ignea</h5>
                            <p>Ignea Servicios y Consultoria, S.A. de C.V.</p>
                            <button onClick={() => handleOpenModal('Ignea')}>Contactar</button>
                        </div>
                        <div className='cardContact'>
                            <div className='icon-wrapper'>
                                <Image src={contactIcon} alt='Contact'></Image>
                            </div>
                            <h5>Cmonit</h5>
                            <p>Corporativo de Servicios Integrales RJG, S.A. de C.V.</p>
                            <button onClick={() => handleOpenModal('Cmonit')}>Contactar</button>
                        </div>
                    </Col>
                </Row>
            </Container>

            {/* Modal */}
            {isModalOpen && (
                <div className="modal-overlay" style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: '500',
                }}>
                    <div className="modal-content" style={{
                        backgroundColor: 'white',
                        padding: '24px 50px 60px 50px',
                        borderRadius: '8px',
                        width: '500px',
                        textAlign: 'center',
                        maxHeight: '500px'
                    }}>
                        <button onClick={handleCloseModal} style={{
                            position: 'absolute',
                            top: '24px',
                            right: '24px',
                            background: 'none',
                            border: 'none',
                            fontSize: '16px',
                            cursor: 'pointer',
                            marginBottom: '16px'
                        }}>
                            <Image src={close} alt="Cerrar"></Image>
                        </button>

                        {/* Contenido dinámico del modal */}
                        {isIgnea ? (
                            <>
                                <h5 className='titleCard'>Contacta a Ignea</h5>
                                <div className='itemCard item1'>
                                    <p>Correo</p>
                                    <a href='mailto:contacto@igneaservicios.com' target='_blank'>contacto@igneaservicios.com</a>
                                </div>
                                <div className='itemCard'>
                                    <p>Teléfono</p>
                                    <a href='tel:555586628815' target='_blank'>555586628815</a>
                                </div>
                            </>
                        ) : (
                            <>
                                <h5 className='titleCard'>Contacta a Cmonit</h5>
                                <div className='itemCard item1'>
                                    <p>Correo</p>
                                    <a href='mailto:administración@cmonit.com.mx' target='_blank'>administración@cmonit.com.mx</a>
                                </div>
                                <div className='itemCard'>
                                    <p>Teléfono</p>
                                    <div className='listNumbers'>
                                        <a href='tel:555590880882' target='_blank'>555590880882</a>
                                        <a href='tel:555683204977' target='_blank'>555683204977</a>
                                        <a href='tel:555695256143' target='_blank'>555695256143</a>
                                        <a href='tel:555590880882' target='_blank'>555590880882</a>
                                        <a href='tel:555683204977' target='_blank'>555683204977</a>
                                        <a href='tel:555695256143' target='_blank'>555695256143</a>
                                        <a href='tel:555590880882' target='_blank'>555590880882</a>
                                        <a href='tel:555683204977' target='_blank'>555683204977</a>
                                        <a href='tel:555695256143' target='_blank'>555695256143</a>
                                        <a href='tel:555590880882' target='_blank'>555590880882</a>
                                        <a href='tel:555683204977' target='_blank'>555683204977</a>
                                        <a href='tel:555695256143' target='_blank'>555695256143</a>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Offices;

