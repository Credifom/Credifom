import { Container, Row, Col } from 'react-bootstrap';
import IconBoxItemOne from "components/icon-box/IconBoxItemOne";
import iconBoxData from '../../../data/icon-box/IconBoxThree.json';

const IconBoxTwo = () => {
    return (
        <div className="icon-box-process pt--120 pt-md--80 pt-sm--80" id="proceso" style={{scrollMarginTop:"40px"}}>
            <Container fluid="sm">
                <h2 className='text-center mb--60'>Conoce nuestro proceso</h2>
                <Row className='row-icon-box-process'>
                    {iconBoxData.map(iconbox => (
                        <Col key={iconbox.id}>
                            <IconBoxItemOne data={iconbox} border={false} padding={true} showBtn={false} iconType={"img"} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default IconBoxTwo;