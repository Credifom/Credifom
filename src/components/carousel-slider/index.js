import Image from "next/image";
import thumb from "../../../public/img/icons/check.svg"

const CarouselSliderItem = ({center, title, icon, className}) => {
    return (
        <div className={`carousel-slider cities-item ${center ? "text-center" : 'text-left'} ${className && className}`}>
            {thumb && (
                <div className="thumb">
                {
                    icon ? 
                    <Image src={"/img/icons/"+icon} width={60} height={60} alt="Carousel"/>
                    :
                    <Image src={'/img/icons/check.svg'} width={40} height={40} alt="Carousel"/>
                }
                </div>
            )}
            <div className="content">
                <h5>{title}</h5>
            </div>
        </div>
    );
};

export default CarouselSliderItem;