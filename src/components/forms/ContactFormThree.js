import { Col, Row } from "react-bootstrap";
import Input from "components/input";
import { useEffect, useState, useRef } from "react";
import { useRouter } from 'next/router'
import emailjs from '@emailjs/browser';

const ContactFormThree = ({ formData, setFormData, cities }) => {

    const router = useRouter();
    const form = useRef();

    // const [formData, setFormData] = useState({
    //     city: '',
    //     name: '',
    //     lastName: '',
    //     email: '',
    //     phoneNumber: ''
    // });

    var values = ['24', '36', '48', '72', '96']
    const [places] = useState(require('data/results/places.json'));


    useEffect(() => {
        if (values.includes(formData.fortnightly)) {
            console.log(formData)


            formData.name === '' || formData.lastname === '' || formData.phonenumber === '' || formData.email === '' || formData.city === '' ?
                null
                :
                emailjs.sendForm('service_dqlz2hg', 'template_yikjr27', form.current, 'Vs7RzXK3ln-XtDheJ')
                    .then((result) => {
                        console.log(result.text);
                      
                    }, (error) => {
                        console.log(error.text);
                    
                    });
              

            const body = document.querySelector('body');
            const html = document.querySelector('html');
            body.classList.remove('page-search-popup-opened');
            html.style.overflow = "auto"
            const place = places.find(element => element.city === formData.city)
            router.push({
                pathname: '/simulacion',
                query: { monto: formData.money, plazo: formData.fortnightly, ciudad: place.archive }
            })
        }
    }, [formData])

    const onSubmit = (e) => {
        // display form data on success
        e.preventDefault();
        setFormData({
            ...formData,
            fortnightly: values[formData.fortnightly]
        })
    }

    return (
        <div className="contact-form">
            <form onSubmit={onSubmit} ref={form} id="form-three">
                <Row>
                    <Col xs={12}>
                        <select name="city" id="city" required defaultValue={'DEFAULT'}
                            onChange={(event) => {
                                setFormData({ ...formData, city: event.target.value })
                            }}
                        >
                            <option value="DEFAULT" disabled>Ciudad</option>
                            {
                                cities.map((element, key) => (
                                    <option key={key} value={element.city}>{element.city}</option>
                                ))
                            }
                            {/* <option value="Ensenada">Ensenada</option>
                            <option value="Tijuana">Tijuana</option> */}
                            {/* <option value="EDOMEX">EDOMEX</option>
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
                            <option value="Sonora">Sonora</option> */}
                        </select>
                    </Col>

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
                            value={formData.fortnightly}
                            onChange={(event) => {
                                setFormData({ ...formData, fortnightly: event.target.value })
                            }}
                        />
                    </Col>

                    <Col xs={12} className="mt--24">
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

                    <Col xs={12} className="mt--34 text-center">
                        <Input
                            id={'submit_btn'}
                            name={'submit_btn'}
                            type={'submit'}
                            value={'Simular mi crédito'}
                            className=""
                        />
                    </Col>
                </Row>
            </form>
        </div>
    );
};

export default ContactFormThree;
