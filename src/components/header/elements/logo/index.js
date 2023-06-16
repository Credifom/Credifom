import Link from "next/link";
import CredifomLogo from './svg/CredifomLogo';

const Logo = () => {
    return (
        <div className="logo">
            <Link href="/">
                <CredifomLogo/>
            </Link>
        </div>
    );
};

export default Logo;