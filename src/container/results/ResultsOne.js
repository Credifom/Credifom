import { useEffect, useState } from 'react';
import { Container, Row } from 'react-bootstrap';

const ResultsOne = ({ money, fortnightly, city }) => {

    const [cityData] = useState(require(`data/results/${city}.json`));
    const [places] = useState(require('data/results/places.json'));

    const [pagoQuin, setPagoQuin] = useState(0)
    const [tasaIM, setTasaIM] = useState(0)
    const [cat, setCat] = useState(0)

    useEffect(() => {
        // const greaterThanTen = places.filter(element => element.amountMin <= money && element.amountMax >= money && element.terms.includes(parseInt(fortnightly)));
        // console.log(greaterThanTen)

        const number = parseFloat(money);
        const formatNumber = number.toLocaleString("en-US") + ".00";

        const montoJSON = cityData[formatNumber]
        const dataCity = places.find(element => element.archive === city)
        setPagoQuin(montoJSON["pago quincena "+ fortnightly])
        setTasaIM(dataCity.monthlyInterestRate)
        setCat(dataCity.catPerTerm[fortnightly])

    }, [])

    return (
        <div className="results-section pt--150 pt_md--100 pt_sm--100">
            <Container fluid="sm">
                <h2 className='text-center heading-h2'>Simulación de crédito</h2>
                <Row className='d-flex justify-content-center'>
                    <div className='d-flex flex-column data-calculated'>
                        <div className='d-flex justify-content-between element'>
                            <p>Monto solicitado</p>
                            <p className='result-number'>${(parseInt(money)).toLocaleString("en-US")+".00"}</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>Plazo</p>
                            <p className='result-number'>{fortnightly} quincenas</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>Pago quincenal aproximado</p>
                            <p className='result-number'>${pagoQuin}</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>Tasa de interes mensual</p>
                            <p className='result-number'>{tasaIM}</p>
                        </div>
                        <div className='d-flex justify-content-between element'>
                            <p>CAT</p>
                            <p className='result-number'>{cat}</p>
                        </div>
                    </div>
                </Row>
            </Container>
        </div>
    );
};

export default ResultsOne;