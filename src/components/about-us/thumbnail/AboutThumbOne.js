import Image from "next/image";

const AboutThumbOne = ({className, thumb}) => {
    return (
        <div className={`thumb text-left wow move-up ${className && className}`}>
            <Image src={thumb} alt="thumb"/>
        </div>
    );
};

export default AboutThumbOne;
