// import {useEffect} from 'react';
import {Container, Row, Col} from 'react-bootstrap';
// import {isSticky} from '../../utils/isSticky';

const HeaderContainerOne = ({children, classes, transparent, sticky, logoVersion}) => {
    // useEffect(() => {
    //     sticky && window.addEventListener('scroll', isSticky);

    //     return () => {
    //         sticky && window.removeEventListener('scroll', isSticky);
    //     }
    // });

    return (
        <header
            className={`br_header header-default header-fixed-width header-mega-menu clearfix header-${transparent ? 'transparent pt--40' : 'not-transparent'} ${sticky ? 'is-sticky sticky' : 'not-sticky'} ${logoVersion}-logo--version ${classes ? classes : ' '}`}>
            <Container 
            // fluid={true}
            fluid="sm"
            >
                <Row>
                    <Col xs={12}>
                        <div className="header__wrapper">
                            {children}
                        </div>
                    </Col>
                </Row>
            </Container>
        </header>
    );
};

export default HeaderContainerOne;