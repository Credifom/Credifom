import Head from 'next/head'
import LayoutDefault from 'layouts/LayoutDefault'
import HeaderOne from 'components/header/HeaderOne'
import FooterOne from 'container/footer/FooterOne'
import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'

export default function TerminosYCondiciones() {

    const [formData, setFormData] = useState({
        money: '2000',
        fortnightly: '0',
        city: '',
        name: '',
        lastName: '',
        email: '',
        phoneNumber: ''
    });

    const [submitForm, setSubmitForm] = useState(false)
    const [cities, setCities] = useState([])

    useEffect(() => {
        document.getElementById("form-three").addEventListener("submit", () => {
            setSubmitForm(true)
        })
    }, [])

    return (
        <>
            <Head>
                <title>Terminos y Condiciones | Credifom</title>
                <meta name="description" content="Te prestamos desde $2,000 a $300,000 pesos" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <LayoutDefault className="template-color-1 template-font-1 bg_color--1" formData={formData} setFormData={setFormData} cities={cities}>
                <HeaderOne />
                <div className='ptb--200'>
                    <Container>
                        <h1 className='text-center'>Terminos y Condiciones</h1>

                        <p className='pt--40' style={{ fontSize: '16px' }}>
                            Lea detenidamente estos Términos y condiciones generales (Términos) antes de utilizar nuestros servicios o acceder a nuestro sitio web. Estos Términos rigen su uso de nuestros servicios y forman un acuerdo legalmente vinculante entre usted y [Nombre de la empresa]. Al utilizar nuestros servicios o acceder a nuestro sitio web, usted acepta estar sujeto a estos Términos. Si no está de acuerdo con estos Términos, absténgase de utilizar nuestros servicios o acceder a nuestro sitio web.
                            <br></br><br></br>
                            Aceptación de los términos
                            Al usar nuestros servicios o acceder a nuestro sitio web, usted reconoce que ha leído, entendido y acepta estar sujeto a estos Términos, así como a cualquier término y condición adicional que pueda aplicarse a servicios o características específicas que ofrecemos. Estos Términos constituyen el acuerdo completo entre usted y [Nombre de la empresa] con respecto a su uso de nuestros servicios y reemplazan cualquier acuerdo anterior.
                            <br></br><br></br>
                            Elegibilidad
                            Debe tener al menos 18 años o la mayoría de edad legal en su jurisdicción para utilizar nuestros servicios o acceder a nuestro sitio web. Al utilizar nuestros servicios o acceder a nuestro sitio web, declara y garantiza que cumple con los requisitos de elegibilidad y que toda la información que proporciona es precisa y completa.
                            <br></br><br></br>
                            Propiedad intelectual
                            Todo el contenido, las marcas comerciales, los logotipos y los derechos de propiedad intelectual que se muestran en nuestro sitio web o se proporcionan a través de nuestros servicios son propiedad de [Nombre de la empresa] o de sus respectivos dueños. Se le otorga una licencia limitada, no exclusiva e intransferible para utilizar nuestros servicios con fines personales y no comerciales. No puede reproducir, distribuir, modificar ni crear obras derivadas de ningún contenido sin el consentimiento previo por escrito de [Nombre de la empresa].
                            <br></br><br></br>
                            Conducta del usuario
                            Al utilizar nuestros servicios o acceder a nuestro sitio web, usted acepta:
                            <br></br><br></br>
                            a. Cumplir con todas las leyes, reglamentos y estos Términos aplicables.
                            b. Proporcionar información precisa y actualizada.
                            C. Respetar los derechos de los demás y no participar en actividades dañinas, ofensivas o ilegales.
                            d. No suplantar a ninguna persona o entidad ni tergiversar su afiliación con ninguna persona o entidad.
                            mi. No intentar obtener acceso no autorizado a nuestros sistemas ni interferir con el correcto funcionamiento de nuestros servicios o sitio web.
                            <br></br><br></br>
                            Privacidad
                            Su privacidad es importante para nosotros. Recopilamos y procesamos información personal de acuerdo con nuestra Política de privacidad, que se incorpora a estos Términos por referencia. Al utilizar nuestros servicios o acceder a nuestro sitio web, acepta la recopilación, el uso y la divulgación de su información personal como se describe en nuestra Política de privacidad.
                            <br></br><br></br>
                            Renuncia de garantía
                            Nuestros servicios y sitio web se proporcionan tal cual y según disponibilidad, sin garantías de ningún tipo, ya sean expresas o implícitas. No garantizamos que nuestros servicios o sitio web sean ininterrumpidos, estén libres de errores o estén libres de virus u otros componentes dañinos. Usted utiliza nuestros servicios y sitio web bajo su propio riesgo.
                            <br></br><br></br>
                            Limitación de responsabilidad
                            En la máxima medida permitida por la ley, [Nombre de la empresa] y sus afiliados, funcionarios, directores, empleados y agentes no serán responsables de ningún daño directo, indirecto, incidental, consecuente o especial que surja de o esté relacionado de alguna manera con su uso de nuestros servicios o sitio web, incluso si se le advierte de la posibilidad de tales daños.
                            <br></br><br></br>
                            Modificación y Terminación
                            [Nombre de la empresa] se reserva el derecho de modificar, suspender o cancelar sus servicios o sitio web, o estos Términos, en cualquier momento sin previo aviso. También podemos imponer límites a ciertas funciones o restringir su acceso a partes o todos nuestros servicios sin responsabilidad.
                            <br></br><br></br>
                            Ley aplicable y jurisdicción
                            Estos Términos se regirán e interpretarán de conformidad con las leyes de [Jurisdicción]. Cualquier disputa que surja de o en relación con estos Términos estará sujeta a la jurisdicción exclusiva de los tribunales de [Jurisdicción].
                            <br></br><br></br>
                            Divisibilidad
                            Si alguna disposición de estos Términos se considera inválida, ilegal o inaplicable, las disposiciones restantes continuarán en pleno vigor y efecto.
                            <br></br><br></br>
                            Acuerdo completo
                            Estos Términos constituyen el acuerdo completo entre usted y [Nombre de la empresa] con respecto a su uso de nuestros servicios y sitio web, reemplazando cualquier acuerdo o entendimiento anterior.
                            <br></br><br></br>
                            Si tiene alguna pregunta o inquietud con respecto a estos Términos, comuníquese con nosotros a [Información de contacto].
                            <br></br><br></br>
                            Última actualización: [Fecha]
                        </p>
                    </Container>

                </div>

                <FooterOne formData={formData} setFormData={setFormData} submit={submitForm} setCities={setCities} />

            </LayoutDefault>
        </>
    )
}
