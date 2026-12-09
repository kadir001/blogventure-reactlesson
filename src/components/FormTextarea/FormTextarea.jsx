
function FormTextarea({
                          label,
                          id,
                          value,
                          onChange,
                          rows = 6,
                          minLength = 300,
                          maxLength = 2000,
                          required = true
                      }) {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>

            <textarea
                id={id}
                name={id}
                rows={rows}
                value={value}
                onChange={onChange}
                minLength={minLength}
                maxLength={maxLength}
                required={required}
            />
        </div>
    );
}

export default FormTextarea;
