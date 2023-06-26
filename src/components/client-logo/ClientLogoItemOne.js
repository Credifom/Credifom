import Image from "next/image";

const ClientLogoItemOne = ({ clientLogo, slideClass }) => {
    return (
        <div className={`brand ${slideClass && slideClass}`}>
            <Image src={('/img/agreement/' + clientLogo)} width={200} height={60} alt="Client Logo" />
        </div>
    );
};

export default ClientLogoItemOne;