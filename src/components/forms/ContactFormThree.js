import { Col, Row } from "react-bootstrap";
import Input from "components/input";
import { useEffect, useState, useRef } from "react";
import emailjs from '@emailjs/browser';

const ContactFormThree = ({ formData, setFormData, cities }) => {

    const form = useRef();
    const [status, setStatus] = useState('idle')

    var values = ['24', '36', '48', '72', '96']

    // Cada vez que se abre la ventana desde "Conoce tu crédito" se muestra el formulario de nuevo
    useEffect(() => {
        setStatus('idle')
    }, [cities])

    const onSubmit = (e) => {
        e.preventDefault();
        if (status === 'sending') return

        setStatus('sending')
        emailjs.sendForm('service_dqlz2hg', 'template_yikjr27', form.current, 'Vs7RzXK3ln-XtDheJ')
            .then(() => {
                form.current.reset()
                setStatus('sent')
            }, (error) => {
                console.log(error.text);
                setStatus('error')
            });
    }

    return (
        <div className="contact-form">
            {status === 'sent' &&
                <p className="text-center">¡Gracias! Un asesor te contactará pronto.</p>
            }
            <form onSubmit={onSubmit} ref={form} id="form-three" className={status === 'sent' ? 'd-none' : ''}>
                <Row>
                    <Col xs={12} className="mt--24 d-none">
                        <Input
                            id={'money'}
                            name={'money'}
                            type={'text'}
                            placeholder={'money'}
                            required={true}
                            value={formData.money}
                            onChange={(event) => {
                                setFormData({ ...formData, money: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12} className="mt--24 d-none">
                        <Input
                            id={'fortnightly'}
                            name={'fortnightly'}
                            type={'text'}
                            placeholder={'fortnightly'}
                            required={true}
                            value={values[formData.fortnightly]}
                            onChange={(event) => {
                                setFormData({ ...formData, fortnightly: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12}>
                        <Input
                            id={'name'}
                            name={'name'}
                            type={'text'}
                            placeholder={'Nombre(s)'}
                            required={true}
                            value={formData.name}
                            onChange={(event) => {
                                setFormData({ ...formData, name: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12} className="mt--24">
                        <Input
                            id={'lastname'}
                            name={'lastname'}
                            type={'text'}
                            placeholder={'Apellido(s)'}
                            required={true}
                            value={formData.lastName}
                            onChange={(event) => {
                                setFormData({ ...formData, lastName: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12} className="mt--24">
                        <Input
                            id={'email'}
                            name={'email'}
                            type={'text'}
                            placeholder={'Correo electrónico'}
                            required={true}
                            value={formData.email}
                            onChange={(event) => {
                                setFormData({ ...formData, email: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12} className="mt--24">
                        <Input
                            id={'phonenumber'}
                            name={'phonenumber'}
                            type={'text'}
                            placeholder={'Número celular'}
                            required={false}
                            value={formData.phoneNumber}
                            onChange={(event) => {
                                setFormData({ ...formData, phoneNumber: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12} className="mt--26 accept-checkbox">
                        <label>
                            <input type="checkbox" name="checkbox" required />
                            <p>Acepto el <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer" className="form-popup-link">aviso de privacidad</a></p>
                        </label>
                    </Col>

                    {status === 'error' &&
                        <Col xs={12} className="mt--24 text-center">
                            <p>No pudimos enviar tus datos. Intenta de nuevo.</p>
                        </Col>
                    }

                    <Col xs={12} className="mt--34 text-center">
                        <Input
                            id={'submit_btn'}
                            name={'submit_btn'}
                            type={'submit'}
                            value={'Ver ejemplo'}
                            className=""
                        />
                    </Col>
                </Row>
            </form>
        </div>
    );
};

export default ContactFormThree;
