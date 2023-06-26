import { Col, Container, Row } from "react-bootstrap";
import Button from "components/button";
import IconBoxItemOne from "components/icon-box/IconBoxItemOne";
import iconBoxData from '../../data/icon-box/IconBoxOne.json';

const AboutOne = () => {
    return (
        <div className="brook-about-area bg_color--1 ptb--120 ptb-md--80 ptb-sm--80">
            <Container>
                <Row className="align-items-center">
                    <Col lg={5}>
                        <div className="about-inner authentic-about pr--30">
                            <h3 className="heading heading-h3 heading-font line-height-1-5 wow move-up">
                                Créditos de nómina
                            </h3>

                            <div className="bk-separator--40" />
                            <p className="bk_pra font-20 line-height-1-6 dark-2 heading-font2 wow move-up">
                                Somos una financiera especializada en ofrecer créditos de nómina a trabajadores del sector público
                            </p>
                            <div className="bk-separator--65" />

                            <Button
                                type={'link'}
                                btnText={'Contacto'}
                                btnLink={'/'}
                                size={'lg'}
                                color={'theme'}
                                btnStyle={'rounded'}
                            />
                        </div>
                    </Col>

                    <Col lg={7} className="about-cards-container">
                        {iconBoxData.map(iconbox => (
                            <Col xs={12} key={iconbox.id}>
                                <IconBoxItemOne data={iconbox} border={false} padding={true} showBtn={false} />
                            </Col>
                        ))}
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AboutOne;
