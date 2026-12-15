export function InputField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  prefix,
  suffix,
  placeholder,
}) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className={`field-control ${hasError ? 'field-control-error' : ''}`}>
        {prefix ? <span className="field-affix">{prefix}</span> : null}
        <input
          id={id}
          className="field-input"
          type="text"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
        />
        {suffix ? <span className="field-affix">{suffix}</span> : null}
      </div>
      {hasError ? (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
