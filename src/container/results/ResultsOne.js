import { Container, Row } from 'react-bootstrap';

const datos = [
    ['Monto solicitado', '$25,000.00'],
    ['Plazo', '24 quincenas'],
    ['Pago quincenal aproximado', '$1,462.17'],
    ['Tasa de interés mensual', '2.900%'],
    ['CAT sin IVA', '82.62%'],
]

const ResultsOne = () => {
    return (
        <div className="results-section pt--150 pt_md--100 pt_sm--100">
            <Container fluid="sm">
                <h2 className='text-center heading-h2'>Ejemplo de Crédito</h2>
                <Row className='d-flex justify-content-center'>
                    <div className='d-flex flex-column data-calculated'>
                        {datos.map(([nombre, valor]) => (
                            <div className='d-flex justify-content-between element' key={nombre}>
                                <p>{nombre}</p>
                                <p className='result-number'>{valor}</p>
                            </div>
                        ))}
                    </div>
                </Row>
                <div className='text-center pt--40'>
                    <a
                        href="/TABLA_AMORTIZACION.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn text-white px-4 py-3"
                        style={{ backgroundColor: '#483296', fontSize: '18px', fontWeight: 700 }}
                    >
                        Conoce la tabla de amortización
                    </a>
                </div>
            </Container>
        </div>
    );
};

export default ResultsOne;
