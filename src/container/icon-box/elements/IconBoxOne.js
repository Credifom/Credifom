import { Container, Row, Col } from 'react-bootstrap';
import IconBoxItemOne from "components/icon-box/IconBoxItemOne";
import iconBoxData from '../../../data/icon-box/IconBoxTwo.json';

const IconBoxOne = () => {
    return (
        <div className="icon-box-locations ptb--120 ptb-md--80 ptb-sm--80" id="sucursales" style={{scrollMarginTop:"40px"}}>
            <Container fluid="sm">
                <h2 className='text-center mb--60'>Visítanos en nuestras 4 sucursales</h2>
                <Row className='row-icon-box-locations'>
                    {iconBoxData.map(iconbox => (
                        <div key={iconbox.id} className='icon-box-wrapper'>
                            <IconBoxItemOne data={iconbox} border={false} padding={true} showBtn={true} iconType={"img"} />
                        </div>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default IconBoxOne;