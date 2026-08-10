import { Col, Container, Row } from "react-bootstrap";
import Button from "components/button";
import IconBoxItemOne from "components/icon-box/IconBoxItemOne";
import iconBoxData from '../../data/icon-box/IconBoxOne.json';

const AboutOne = () => {
    return (
        <div className="about-area-one bg_color--1 pt--120 pt_md--80 pt_sm--80" id='nosotros' style={{ scrollMarginTop: "40px" }}>
            <Container fluid="sm">
                <Row>
                    <Col lg={4}>
                        <div className="about-inner authentic-about pr--30 pr_sm--0">
                            <h2 className="heading heading-h2 heading-font wow move-up">
                                Créditos de nómina
                            </h2>

                            <p className="wow move-up">
                                Somos una financiera especializada en ofrecer créditos de nómina a trabajadores del sector público
                            </p>

                            <div className="bk-separator--40" />

                            <div className="about-btn-wrapper">
                                <Button
                                    type={'link'}
                                    btnText={'Contacto'}
                                    btnLink={'#contacto'}
                                    size={'lg'}
                                    color={'theme'}
                                    btnStyle={'rounded'}
                                />

                                <Button
                                    type={'link'}
                                    linkType={'external'}
                                    btnText={'Fichas técnicas de producto'}
                                    btnLink={'/FichasTecnicas.pdf'}
                                    size={'lg'}
                                    color={'secondary'}
                                    btnStyle={'rounded'}
                                />
                                <Button
                                  type={'link'}
                                  linkType={'external'}
                                  btnText={'Características del producto'}
                                  btnLink={'/Caracteristicas_Producto.pdf'}
                                  size={'lg'}
                                  color={'secondary'}
                                  btnStyle={'rounded'}
                                  />
                            </div>

                        </div>
                    </Col>

                    <Col lg={8} className="about-cards-container">
                        {iconBoxData.map(iconbox => (
                            <Col xs={12} key={iconbox.id}>
                                <IconBoxItemOne iconType={"img"} data={iconbox} border={false} padding={true} showBtn={false} />
                            </Col>
                        ))}
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AboutOne;
