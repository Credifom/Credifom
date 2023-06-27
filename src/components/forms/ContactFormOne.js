import { Col, Row } from "react-bootstrap";
import Input from "components/input";
import { useEffect } from "react";

const ContactFormOne = () => {

    useEffect(() => {
        const rangeInputOne = document.getElementById('input-range')
        const rangeInputTwo = document.getElementById('input-range2')

        const handleInputChange = (e) => {
            let target = e.target
            if (e.target.type !== 'range') {
                target = document.getElementById('input-range')
            }
            const min = target.min
            const max = target.max
            const val = target.value

            target.style.backgroundSize = (val - min) * 100 / (max - min) + '% 100%'
        }

        const handleInputChangeTwo = (e) => {
            let target = e.target
            if (e.target.type !== 'range') {
                target = document.getElementById('input-range2')
            }
            const min = target.min
            const max = target.max
            const val = target.value

            target.style.backgroundSize = (val - min) * 100 / (max - min) + '% 100%'
        }

        rangeInputOne.addEventListener('input', handleInputChange)
        rangeInputTwo.addEventListener('input', handleInputChangeTwo)
    }, [])

    return (
        <div className="request-form">
            <form>
                <Row>
                    <Col xs={12}>
                        <div className="question">
                            <p>¿Cuánto dinero necesitas?</p>
                            <p id="rangeValue">$2000</p>
                        </div>
                        <div className="slider">
                            <input id="input-range" type="range" min="2000" max="300000" defaultValue="2000" onInput={() => rangeValue.innerText = "$" + document.getElementById("input-range").value} />
                            <div className="range-text">
                                <p>$2,000</p>
                                <p>$300,000</p>
                            </div>
                        </div>
                    </Col>

                    <div className="bk-separator--40"/>

                    <Col xs={12}>
                        <div className="question">
                            <p>¿En cuántas quincenas quieres pagar?</p>
                            <p id="rangeValue2">0 quincenas</p>
                        </div>
                        <div className="slider">
                            <input id="input-range2" type="range" min="0" max="104" defaultValue="0" onInput={() => {rangeValue2.innerText = document.getElementById("input-range2").value + " quincenas"}} />
                            <div className="range-text">
                                <p>0</p>
                                <p>26</p>
                                <p>52</p>
                                <p>78</p>
                                <p>104</p>
                            </div>
                        </div>
                    </Col>

                    <div className="bk-separator--40"/>

                    <Col xs={12} className="text-center">
                        <Input
                            id={'submit_btn'}
                            name={'submit_btn'}
                            type={'submit'}
                            value={'Solicitar crédito'}
                            className=""
                        />
                    </Col>
                </Row>
            </form>
        </div>
    );
};

export default ContactFormOne;
