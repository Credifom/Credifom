// import Link from 'next/link';
import { Row, Col, Container } from 'react-bootstrap';
// import Copyright from "components/footer/Copyright";
// import ContactFormTwo from 'components/forms/ContactFormTwo';
import ContactFormFour from 'components/forms/ContactFormFour';
import thumb1 from '../../../public/img/icons/email.svg';
import thumb2 from '../../../public/img/icons/phone.svg';
import AboutThumbOne from 'components/about-us/thumbnail/AboutThumbOne';

import thumb from '../../../public/img/about/burologo.png'
import Image from 'next/image';


const FooterOne = ({ formData, setFormData, submit, setCities }) => {
    return (
        <footer
            className="page-footer" id="contacto" style={{ scrollMarginTop: "40px" }}>
            <Container fluid="sm">
                <div className={`footer-inner ${submit ? "pt--40" : "pt--120 pt_md--90 pt_sm--90 pb--90 pb_md--30 pb_sm--20"} `}>
                    {
                        submit ?
                            <></>
                            :
                            <Row>
                                <Col lg={6} className='pb_sm--40'>
                                    <h1 className="heading heading-h1 text-white">Así de fácil, así de rápido</h1>
                                    <p>Te prestamos desde $2,000 a $300,000 pesos</p>


                                    <div className='contact-item d-flex align-items-center pt--40'>
                                        <AboutThumbOne
                                            thumb={thumb2}
                                            className="thumb-footer-icon about-thumb mt_md--40"
                                        />
                                        <div className='contact-info'>
                                            <p className="bk_pra text-gray line-height-1-63 bk-hover d-flex align-items-center">
                                                Llámanos
                                            </p>
                                            <p className="bk_pra text-white line-height-1-63 bk-hover d-flex align-items-center">
                                                <a className="text-white" href={`${'tel:800 703 7623'}`}>800 703 7623</a>
                                            </p>
                                        </div>

                                    </div>

                                    <div className='contact-item d-flex align-items-center'>
                                        <AboutThumbOne
                                            thumb={thumb1}
                                            className="thumb-footer-icon about-thumb"
                                        />
                                        <div className='contact-info'>
                                            <p className="bk_pra text-gray line-height-1-63 bk-hover d-flex align-items-center">
                                                Escríbenos
                                            </p>
                                            <p className="bk_pra text-white line-height-1-63 bk-hover d-flex align-items-center">
                                                <a className="text-white" href={`${'mailto:contacto@credifom.com.mx'}`} target="_blank" rel="noopener noreferrer">contacto@credifom.com.mx</a>
                                            </p>
                                        </div>

                                    </div>
                                </Col>

                                <Col lg={6} xl={{ span: 5, offset: 1 }}>
                                    {/* <ContactFormTwo formData={formData} setFormData={setFormData} setCities={setCities}/> */}
                                    <ContactFormFour />
                                </Col>
                            </Row>
                    }
                </div>

                <div className="copyright">
                    <Row className="align-items-center">
                        <Col xs={12}>
                            <div className="copyright-right">

                                <p>
                                    CREDIFOM S.A.P.I de C.V SOFOM E.N.R para su constitución y operación en tal carácter, no requiere de autorización de la Secretaría de Hacienda y Crédito Público, no obstante se encuentra sujeta a la supervisión de la Comisión Nacional Bancaria y de valores, únicamente para efectos de lo dispuesto por el artículo 56 de la Ley General de Organizaciones y Actividades Auxiliares del crédito.
                                    Consulta nuestro <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">Aviso de Privacidad</a> | <a href="http://www.amden.org.mx/codigo-de-etica.html" target="_blank" rel="noopener noreferrer">Código de ética de la AMDEM</a> | <a href="https://www.condusef.gob.mx" target="_blank" rel="noopener noreferrer">CONSUCEF</a> | <a href="/CODIGO_DE_ÉTICA_CREDIFOM_Público.pdf" target="_blank" rel="noopener noreferrer">Código de ética de Credifom</a>.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </div>

                <div className="copyright">
                    <Row className="align-items-center">
                        <Col xs={12}>
                            <div className="copyright-right">
                                <p>
                                    COMISIONES <br />
                                    CREDIFOM, S.A.P.I. de C.V., SOFOM, E.N.R., no contempla el cobro de comisión alguna en sus contratos de crédito.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </div>

                <div className="copyright">
                    <Row className="align-items-center">
                        <Col xs={12}>
                            <div className='copy-img'>
                                <div className="copyright-right">
                                    <p>
                                        BURÓ DE ENTIDADES <br />
                                        El Buró de Entidades Financieras contiene información de CREDIFOM, S.A.P.I. DE C.V., SOFOM, E.N.R. sobre las características de nuestros productos y nuestro desempeño frente a los Usuarios en la prestación de servicios. Te invitamos a consultarlo en la página <a href="https://www.buro.gob.mx/" target="_blank" rel="noopener noreferrer">https://www.buro.gob.mx/</a> o en nuestra página de internet <a href="https://credifom.com.mx" target="_blank" rel="noopener noreferrer">https://credifom.com.mx</a>
                                    </p>
                                </div>
                     
                                <Image src={thumb} alt="Buró" />

                            </div>

                        </Col>
                    </Row>
                    
                </div>
                 <div className="copyright">
                       <Row className="align-items-center">
                         <Col xs={12}>
                            <div className="copyright-right">
                               <p>
                    Unidad Especializada de Atención a Usuarios de CREDIFOM: Teléfonos 55 4742 3960, en un horario de 10:00 a 17:00 horas; dirección de correo electrónico <a href="mailto:une@credifom.com.mx">une@credifom.com.mx</a>.
                                </p>
                                   <p>
                                     CONDUSEF: Teléfonos 55 5340 0999 o 800-999-8080 (lada sin costo), página de Internet <a href="https://www.condusef.gob.mx" target="_blank" rel="noopener noreferrer">www.condusef.gob.mx</a>.
                                         </p>
                                                </div>
                                               </Col>
                                              </Row>
                                            </div>
                <div className="copyright last-copy">
                    <Row className="align-items-center">
                        <Col xs={12}>
                            <div className="copyright-right bottom-links">
                                <p>
                                    <a href="/FichasTecnicas.pdf" target="_blank" rel="noopener noreferrer">Fichas técnicas</a>
                                </p>

                                <p>
                                    <a href="/Buro.Ent.Fin(InfoRelevante).pdf" target="_blank" rel="noopener noreferrer">Buró de Entidades Financieras</a>
                                </p>
                            </div>
                        </Col>
                    </Row>
                </div>
                
            </Container>
        </footer>
    );
};

export default FooterOne;