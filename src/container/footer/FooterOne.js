import Link from 'next/link';
import {Row, Col} from 'react-bootstrap';
import Copyright from "components/footer/Copyright";
import ContactFormTwo from 'components/forms/ContactFormTwo';

const FooterOne = () => {
    return (
        <footer
            className="page-footer pl--150 pr--150 pl_lp--70 pr_lp--70 pl_lg--70 pr_lg--70 pl_md--50 pr_md--50 pl_sm--30 pr_sm--30" id="contacto" style={{scrollMarginTop:"40px"}}>
            <div className="footer-inner pt--120 pb--90 pt_md--90 pt_sm--90 pb_md--30 pb_sm--20">
                <Row>
                    <Col lg={6}>
                        <h1 className="heading heading-h1 text-white">Así de fácil, así de rápido</h1>
                        <p>Te prestamos desde $2,000 a $300,000 pesos</p>
                    </Col>

                    <Col lg={6} xl={{span:5, offset: 1}}>
                        <ContactFormTwo/>
                    </Col>
                </Row>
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
        </footer>
    );
};

export default FooterOne;