const Input = ({type, name, id, placeholder, required, value, className, onClick, onChange}) => {
    return (
        type === 'textarea' ? (
            <textarea id={id} name={name} placeholder={placeholder} required={required} className={className}/>
        ) : (
            <input
                type={type}
                id={id} name={name}
                placeholder={placeholder}
                value={value && value}
                required={required}
                className={className}
                onClick={onClick}
                onChange={onChange}
            />
        )
    );
};

export default Input;