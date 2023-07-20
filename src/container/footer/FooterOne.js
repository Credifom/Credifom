import Link from 'next/link';
import {Row, Col, Container} from 'react-bootstrap';
import Copyright from "components/footer/Copyright";
// import ContactFormTwo from 'components/forms/ContactFormTwo';
import ContactFormFour from 'components/forms/ContactFormFour';

const FooterOne = ({formData, setFormData, submit, setCities}) => {
    return (
        <footer
            className="page-footer" id="contacto" style={{scrollMarginTop:"40px"}}>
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
                    </Col>

                    <Col lg={6} xl={{span:5, offset: 1}}>
                        {/* <ContactFormTwo formData={formData} setFormData={setFormData} setCities={setCities}/> */}
                        <ContactFormFour/>
                    </Col>
                </Row>
            }
            </div>

            <div className="copyright">
                <Row className="align-items-center">
                    <Col xs={12}>
                        <div className="copyright-right">
                            <Copyright/>
                        </div>
                    </Col>
                </Row>
            </div>
            </Container>
        </footer>
    );
};

export default FooterOne;