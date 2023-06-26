import Link from 'next/link';
import {Row, Col} from 'react-bootstrap';
import Copyright from "components/footer/Copyright";

const FooterOne = () => {
    return (
        <footer
            className="page-footer bg_color--3 pl--150 pr--150 pl_lp--70 pr_lp--70 pl_lg--70 pr_lg--70 pl_md--50 pr_md--50 pl_sm--30 pr_sm--30">
            <div className="bk-footer-inner pt--150 pb--60 pt_md--90 pt_sm--90 pb_md--30 pb_sm--20">
                <Row>
                    <Col lg={6}>
                        <h2 className="heading heading-h2 text-white line-height-1-39">Start working on a <br/> new project?</h2>
                    </Col>

                    <Col lg={6} xl={{span:5, offset: 1}}>
                        
                    </Col>
                </Row>
            </div>

            <div className="copyright ptb--50">
                <Row className="align-items-center">
                    <Col xs={12} md={6}>
                        <div className="copyright-left text-md-left text-center">
                            <ul className="bk-copyright-menu d-flex bk-hover justify-content-center justify-content-md-start flex-wrap flex-sm-nowrap">
                                <li><Link href={process.env.PUBLIC_URL + "/blog"}>Our blog</Link></li>
                                <li><Link href={process.env.PUBLIC_URL + "/portfolio"}>Latest projects</Link></li>
                                <li><Link href={process.env.PUBLIC_URL + "/contact"}>Contact us</Link></li>
                            </ul>
                        </div>
                    </Col>

                    <Col xs={12} md={6}>
                        <div className="copyright-right text-md-right text-center">
                            <Copyright/>
                        </div>
                    </Col>
                </Row>
            </div>
        </footer>
    );
};

export default FooterOne;