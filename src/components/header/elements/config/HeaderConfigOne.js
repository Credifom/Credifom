import { useEffect } from "react";

const HeaderConfigOne = () => {

    // var body = undefined;
    // var html = undefined;

    // useEffect(() => {
    //     body = document.querySelector('body');
    //     html = document.querySelector('html');
    // },[])

    const mobileMenuHandler = () => {
        const body = document.querySelector('body');
        const html = document.querySelector('html');
        body.classList.add('popup-mobile-menu-wrapper');
        html.style.overflow = 'hidden'
    };

    return (
        <div className="header-right have-not-flex pl--35 pl_md--5 pl_sm--5 d-lg-none">
            <div className="menu-hamburger popup-mobile-click light-version d-block d-lg-none">
                <div onClick={() => {
                    mobileMenuHandler()
                }}>
                    <i/>
                </div>
            </div>
        </div>
    );
};

export default HeaderConfigOne;