import React from 'react';
import { Col, Container, Row } from "react-bootstrap";
import thumb from '../../../public/img/about/image-section.png'
import thumbMobile from '../../../public/img/about/image-section-mobile.png'
import Image from 'next/image';

const ImageSection = () => {
    return (
        <div className="image-section pt--120 pt_md--80 pt_sm--80">
            <Container fluid="sm">
                <Row>
                    <Col xs={12} className='position-relative d-flex justify-content-center'>
                        <Image src={thumb} className='d-none d-lg-block' alt="section-image"/>
                        <Image src={thumbMobile} className='d-lg-none' alt="section-image"/>
                        <h2 className='text-center mb--60 text-white'>Te prestamos desde <br></br> $2,000 a $300,000 pesos</h2>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ImageSection;
