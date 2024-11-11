import Logo from "../logo";
import NavbarItem from "./NavabarItem";

const Navbar = ({ className }) => {
    return (
        <div className={`mainmenu-wrapper d-none d-lg-block ${className ? className : ''}`}>
            <nav className="page_nav">
                <ul className="mainmenu">
                    <NavbarItem start={0} end={3} />
                </ul>

                <Logo />
                <ul className="mainmenu">
                    <NavbarItem start={3} end={6} />
                </ul>
            </nav>
        </div>
    );
};

export default Navbar;