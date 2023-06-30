import ContactFormThree from "components/forms/ContactFormThree";
import { useEffect } from "react";

const PopupForm = ({ formData, setFormData, cities }) => {


    const closeSearchPopup = () => {
        const body = document.querySelector('body');
        const html = document.querySelector('html');
        body.classList.remove('page-search-popup-opened');
        html.style.overflow = "auto"
    };

    useEffect(() => {
        console.log(cities)
    }, [cities])

    return (
        <div className="brook-search-popup">
            <div className="overlay" onClick={() => {
                closeSearchPopup();
            }} />
            <div className="inner">
                <div className="search-header">
                    <button className="search-close" onClick={() => {
                        closeSearchPopup();
                    }} />
                    <h3 className="text-center">Comparte tus datos para obtener tu simulación</h3>
                </div>
                <div className="search-content">
                    <ContactFormThree formData={formData} setFormData={setFormData} cities={cities}/>
                </div>
            </div>
        </div>
    );
};

export default PopupForm;