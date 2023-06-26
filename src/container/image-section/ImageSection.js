import React from 'react';
import { Col, Container, Row } from "react-bootstrap";
import thumb from '../../../public/img/about/image-section.png'
import Image from 'next/image';

const ImageSection = () => {
    return (
        <div className="image-section pt--120 pt-md--80 pt-sm--80">
            <Container>
                <Row>
                    <Col xs={12} className='position-relative d-flex justify-content-center'>
                        <Image src={thumb} alt="section-image"/>
                        <h2 className='text-center mb--60 text-white'>Te prestamos desde <br></br> $2,000 a $300,000 pesos</h2>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ImageSection;
