import PageContainer from "container/page";
import PopupMobileMenu from "components/popup/PopupMobileMenu";

const LayoutDefault = ({children, className, revealFooter}) => {
    return (
        <PageContainer className={className} revealFooter={revealFooter}>
            <PopupMobileMenu/>
            {children}
        </PageContainer>
    );
};

export default LayoutDefault;