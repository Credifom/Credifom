import { Col, Row } from "react-bootstrap";
import Input from "components/input";
import { useEffect } from "react";

const ContactFormOne = () => {

    useEffect(() => {
        const rangeInputs = document.querySelectorAll('input[type="range"]')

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

        rangeInputs.forEach(input => {
            input.addEventListener('input', handleInputChange)
        })
    }, [])

    return (
        <div className="request-form">
            <form>
                <Row>
                    <Col xs={12}>
                        <div className="slider">
                            <input id="input-range" type="range" min="0" max="100" defaultValue="0" onInput={() => rangeValue.innerText = document.getElementById("input-range").value} />
                            <p id="rangeValue">0</p>
                        </div>
                    </Col>

                    <Col xs={12} className="mt--30 text-center">
                        <Input
                            id={'submit_btn'}
                            name={'submit_btn'}
                            type={'submit'}
                            value={'Send Message'}
                            className=""
                        />
                    </Col>
                </Row>
            </form>
        </div>
    );
};

export default ContactFormOne;
