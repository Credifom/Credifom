import Input from "components/input";
import Button from "components/button";
import { Col, Row } from "react-bootstrap";
import { useState } from "react";
import emailjs from '@emailjs/browser';
import Danger from "./svg/Danger";
import Success from "./svg/Success";

const ContactFormFour = () => {

    const [submittedForm, setSubmittedForm] = useState(true)
    const [successForm, setSuccessForm] = useState(true)
    const [showSuccess, setShowSuccess] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        lastname: '',
        phonenumber: '',
        email: '',
        city: ''
    });

    const onSubmit = (e) => {
        // display form data on success
        e.preventDefault();
        console.log(formData)

        formData.name === '' || formData.lastname === '' || formData.phonenumber === '' || formData.email === '' || formData.city === '' ?
            setSubmittedForm(false)
            :
            emailjs.sendForm('service_dqlz2hg', 'template_haq4lb6', e.target, 'Vs7RzXK3ln-XtDheJ')
                .then((result) => {
                    console.log(result.text);
                    setSubmittedForm(true)
                    setSuccessForm(true)
                    setShowSuccess(true)
                }, (error) => {
                    console.log(error.text);
                    setSubmittedForm(true)
                    setSuccessForm(false)
                });
       
    }

    return (
        <div className="contact-form contact-form--4">
            {
                showSuccess ?
                    <div className="success-card-form">
                        <Success />
                        <h3>¡Pronto nos pondremos en contacto contigo!</h3>
                        <p>{`Nos comunicaremos a ${formData.email}`}</p>
                    </div>
                    :
                    <form onSubmit={onSubmit}>
                        <Row>
                            <Col xs={6}>
                                <Input
                                    id={'name'}
                                    name={'name'}
                                    type={'text'}
                                    value={formData.name}
                                    placeholder={'Nombre'}
                                    // required={true}
                                    onChange={(event) => {
                                        setFormData({ ...formData, name: event.target.value })
                                    }}
                                />
                            </Col>

                            <Col xs={6}>
                                <Input
                                    id={'lastname'}
                                    name={'lastname'}
                                    type={'text'}
                                    value={formData.lastname}
                                    placeholder={'Apellido'}
                                    // required={true}
                                    onChange={(event) => {
                                        setFormData({ ...formData, lastname: event.target.value })
                                    }}
                                />
                            </Col>

                            <Col xs={12} className="mt--30 phone-input">
                                <div className="number-country">
                                    <p>MX +52</p>
                                </div>
                                <Input
                                    id={'phonenumber'}
                                    name={'phonenumber'}
                                    type={'text'}
                                    value={formData.phonenumber}
                                    placeholder={'222 123 4567'}
                                    // required={true}
                                    onChange={(event) => {
                                        setFormData({ ...formData, phonenumber: event.target.value })
                                    }}
                                />
                                <p className="input-sub-text">Solo te contactaremos para resolver tus dudas</p>
                            </Col>

                            <Col xs={12} className="mt--30">
                                <Input
                                    id={'email'}
                                    name={'email'}
                                    type={'text'}
                                    value={formData.email}
                                    placeholder={'Correo electrónico'}
                                    // required={true}
                                    onChange={(event) => {
                                        setFormData({ ...formData, email: event.target.value })
                                    }}
                                />
                            </Col>

                            <Col xs={12} className="mt--30">
                                <select name="city" id="city" defaultValue={'DEFAULT'} onChange={(event) => {
                                    setFormData({ ...formData, city: event.target.value })
                                }}>
                                    <option value="DEFAULT" disabled>Convenio</option>
                                    <option value="Ensenada">Ensenada</option>
                                    <option value="Tijuana">Tijuana</option>
                                    <option value="EDOMEX">EDOMEX</option>
                                    <option value="Veracruz">Veracruz</option>
                                    <option value="Oaxaca">Oaxaca</option>
                                    <option value="Tabasco">Tabasco</option>
                                    <option value="TEPJF">TEPJF</option>
                                    <option value="INDAABIN">INDAABIN</option>
                                    <option value="Mexicali">Mexicali</option>
                                    <option value="ISSEMYM">ISSEMYM</option>
                                    <option value="Sinaloa">Sinaloa</option>
                                    <option value="Guerrero">Guerrero</option>
                                    <option value="Baja California">Baja California</option>
                                    <option value="Sonora">Sonora</option>
                                </select>
                            </Col>

                            <Col xs={12} className="mt--40 text-center">
                                <Button
                                    btnText={'Enviar'}
                                    type="button"
                                    size={'lg'}
                                    color={'theme'}
                                    btnStyle={'bullet'}
                                    className={"submit-button"}
                                />
                            </Col>

                            {

                                submittedForm === false ?
                                    <div className="mt--20 error-form-model">
                                        <Danger />
                                        <p>Para continuar completa todos los campos</p>
                                    </div>
                                    :
                                    <></>
                            }

                            {

                                successForm === false ?
                                    <div className="mt--20 error-form-model">
                                        <Danger />
                                        <p>Algo salió mal. Intentalo más tarde</p>
                                    </div>
                                    :
                                    <></>
                            }
                        </Row>
                    </form>

            }

        </div>
    );
};

export default ContactFormFour;