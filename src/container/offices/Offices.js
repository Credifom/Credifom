import React, { useState } from 'react';
import { Col, Container, Row } from "react-bootstrap";
import Image from 'next/image';

import contactIcon from '../../assets/img/offices/contactIcon.svg';
import close from '../../assets/img/offices/close.svg';

import ContactNumbers from 'components/contact-numbers/ContactNumbers';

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
                        <p>CREDIFOM S.A.P.I de C.V SOFOM E.N.R, informa al publico en general que cuenta con los siguientes despachos de cobranza, que gestionan nuestra cartera y están inscritos en el Registro de Despachos de Cobranza de la CONDUSEF: <a href='https://eduweb.condusef.gob.mx/redeco/paginas-error/500.html?aspxerrorpath=/redeco/wpresultados.aspx' target='_blank'>Resultados</a></p>
                    </Col>
                    <Col className='listContact'>
                        <div className='cardContact'>
                            <div className='icon-wrapper'>
                                <Image src={contactIcon} alt='Contact'></Image>
                            </div>
                            <h5>Ignea</h5>
                            <p>Ignea Servicios y Consultoria, S.A. de C.V. <br></br><br></br> Juan Escutia No. 94, Col. Condesa, Alcaldía Cuauhtemoc, C.P. 03940</p>
                            <button onClick={() => handleOpenModal('Ignea')}>Contactar</button>
                        </div>
                        <div className='cardContact'>
                            <div className='icon-wrapper'>
                                <Image src={contactIcon} alt='Contact'></Image>
                            </div>
                            <h5>Cmonit</h5>
                            <p>Corporativo de Servicios Integrales RJG, S.A. de C.V. <br></br><br></br>  Calzada Vallejo No. 1758, Col. Santa Rosa, Alcaldía Gustavo A. Madero, C.P. 07620</p>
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
                                    <p>Teléfonos</p>
                                    <div className='listNumbers'>
                                        <ContactNumbers />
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

