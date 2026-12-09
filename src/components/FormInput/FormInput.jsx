
function FormInput({ label, id, value, onChange, required = true }) {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>

            <input
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                required={required}
            />
        </div>
    );
}

export default FormInput;
