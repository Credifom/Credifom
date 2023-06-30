import { Col, Row } from "react-bootstrap";
import Input from "components/input";
import { useEffect, useState } from "react";

const ContactFormTwo = ({ formData, setFormData, setCities}) => {

    // const [formData, setFormData] = useState({
    //     money: '2000',
    //     fortnightly: '0'
    // });

    const [places] = useState(require('data/results/places.json'));

    var values = ['24', '36', '48', '72', '96']

    useEffect(() => {
        const rangeInputOne = document.getElementById('input-rangeF')
        const rangeInputTwo = document.getElementById('input-range2F')

        const handleInputChange = (e) => {
            let target = e.target
            if (e.target.type !== 'range') {
                target = document.getElementById('input-rangeF')
            }
            const min = target.min
            const max = target.max
            const val = target.value

            target.style.backgroundSize = (val - min) * 100 / (max - min) + '% 100%'
        }

        const handleInputChangeTwo = (e) => {
            let target = e.target
            if (e.target.type !== 'rangeF') {
                target = document.getElementById('input-range2F')
            }
            const min = target.min
            const max = target.max
            const val = target.value

            target.style.backgroundSize = (val - min) * 100 / (max - min) + '% 100%'
        }

        rangeInputOne.addEventListener('input', handleInputChange)
        rangeInputTwo.addEventListener('input', handleInputChangeTwo)
    }, [])

    const onSubmit = (e) => {
        // display form data on success
        e.preventDefault();
        console.log(formData)

        const greaterThanTen = places.filter(element => element.amountMin <= formData.money && element.amountMax >= formData.money && element.terms.includes(parseInt(values[formData.fortnightly])));
        console.log(greaterThanTen)
        setCities(greaterThanTen)

        const body = document.querySelector('body');
        const html = document.querySelector('html');

        body.classList.add('page-search-popup-opened');
        html.style.overflow = 'hidden'
    }

    return (
        <div className="request-form">
            <form onSubmit={onSubmit}>
                <Row>
                    <Col xs={12}>
                        <div className="question">
                            <p>¿Cuánto dinero necesitas?</p>
                            <p id="rangeValueF">$2000</p>
                        </div>
                        <div className="slider">
                            <input id="input-rangeF" name="input-rangeF" type="range" min="2000" max="300000" step="1000" value={formData.money}
                                onChange={(event) => {
                                    setFormData({ ...formData, money: event.target.value })
                                }}
                                onInput={() => rangeValueF.innerText = "$" + (parseInt(document.getElementById("input-rangeF").value)).toLocaleString("en-US")} />
                            <div className="range-text">
                                <p>$2,000</p>
                                <p>$300,000</p>
                            </div>
                        </div>
                    </Col>

                    <div className="bk-separator--40" />

                    <Col xs={12}>
                        <div className="question">
                            <p>¿En cuántas quincenas quieres pagar?</p>
                            <p id="rangeValue2F">24 quincenas</p>
                        </div>
                        <div className="slider">
                            <input id="input-range2F" name="input-range2F" type="range" min="0" max="4" step="1" value={formData.fortnightly}
                                onChange={(event) => {
                                    setFormData({ ...formData, fortnightly: event.target.value })
                                }}
                                onInput={() => { rangeValue2F.innerText = values[document.getElementById("input-range2F").value] + " quincenas" }} />
                            <div className="range-text">
                                <p>24</p>
                                <p>36</p>
                                <p>48</p>
                                <p>72</p>
                                <p>96</p>
                            </div>
                        </div>
                    </Col>

                    <div className="bk-separator--40" />

                    <Col xs={12} className="text-center">
                        <Input
                            id={'submit_btn'}
                            name={'submit_btn'}
                            type={'submit'}
                            value={'Solicitar crédito'}
                        />
                    </Col>
                </Row>
            </form>
        </div>
    );
};

export default ContactFormTwo;
