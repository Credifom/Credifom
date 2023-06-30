import { Col, Row } from "react-bootstrap";
import Input from "components/input";
import { useEffect, useState } from "react";
import { useRouter } from 'next/router'

const ContactFormThree = ({ formData, setFormData, cities }) => {
    
    const router = useRouter();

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
            const body = document.querySelector('body');
            const html = document.querySelector('html');
            body.classList.remove('page-search-popup-opened');
            html.style.overflow = "auto"
            const place = places.find(element => element.city === formData.city )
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
            <form onSubmit={onSubmit} id="form-three">
                <Row>
                    <Col xs={12}>
                        <select name="city" id="city" required defaultValue={'DEFAULT'}
                            onChange={(event) => {
                                setFormData({ ...formData, city: event.target.value })
                            }}
                        >
                            <option value="DEFAULT" disabled>Ciudad</option>
                            {/* <option value="Ensenada">Ensenada</option>
                            <option value="Tijuana">Tijuana</option> */}
                            {
                                cities.map((element, key) => (
                                    <option key={key} value={element.city}>{element.city}</option>
                                ))
                            }
                            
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
                            id={'lastName'}
                            name={'lastName'}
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
                            id={'phoneNumber'}
                            name={'phoneNumber'}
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
                            <p>Acepto los <a href="/terminos-y-condiciones" target="_blank" rel="noopener noreferrer" className="form-popup-link">términos y condiciones</a></p>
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
