import { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const ResultsOne = ({ money, fortnightly }) => {
    useEffect(() => {
        // console.log(money)
        // console.log(fortnightly)
    }, [])
    return (
        <div className="results-section pt--150 pt_md--100 pt_sm--100">
            <Container fluid="sm">
                <h2 className='text-center heading-h2'>Simulación de crédito</h2>
                <Row className='d-flex justify-content-center'>
                    <div className='d-flex flex-column data-calculated'>
                        <div className='d-flex justify-content-between element'>
                            <p>Monto solicitado</p>
                            <p className='result-number'>${money}</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>Plazo</p>
                            <p className='result-number'>{fortnightly} quincenas</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>Pago quincenal aproximado</p>
                            <p className='result-number'>${0}</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>Tasa de interes mensual</p>
                            <p className='result-number'>{0}%</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>CAT</p>
                            <p className='result-number'>{0}%</p>
                        </div>
                    </div>
                </Row>
            </Container>
        </div>
    );
};

export default ResultsOne;