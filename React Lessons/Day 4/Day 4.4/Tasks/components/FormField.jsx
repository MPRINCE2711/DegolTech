function FormField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  autoComplete,
  className = "",
  children,
}) {
  const errorId = `${id}-error`;

  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={id}>{label}</label>
      {children ? (
        children
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={error ? "input-error" : ""}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {error && (
        <p id={errorId} className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
