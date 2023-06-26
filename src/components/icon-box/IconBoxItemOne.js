import Image from "next/image";

const IconBoxItemOne = ({data, border, padding, iconType, className, showBtn}) => {
    return (
        <div
            className={`${className} icon-box ${border ? '' : 'no-border'} ${!border && padding ? 'with-padding' : ''}`}>
            <div className="inner">
                <div className="icon">
                    {iconType === 'img' ? (
                        <Image src={'/img/icons/' + data.icon} width={90} height={90} alt={data.title}/>
                    ) : (
                        <i className={data.iconClass}/>
                    )}
                </div>
                <div className="content">
                    <h5 className="heading heading-h5">{data.title}</h5>
                    <p className="bk_pra">{data.content}</p>
                    {showBtn ? (
                        <a className="icon-btn" href={data.btnLink}>
                            <span>{data.btnText}</span>
                        </a>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default IconBoxItemOne;