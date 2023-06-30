import PageContainer from "container/page";
import PopupMobileMenu from "components/popup/PopupMobileMenu";
import PopupForm from "components/popup/PopupForm";

const LayoutDefault = ({children, className, revealFooter, formData, setFormData, unshowPopForm, cities}) => {
    return (
        <PageContainer className={className} revealFooter={revealFooter}>
        {
            unshowPopForm ? 
            <></>
            :
            <PopupForm formData={formData} setFormData={setFormData} cities={cities}/>
        }
           
            <PopupMobileMenu/>
            {children}
        </PageContainer>
    );
};

export default LayoutDefault;