import { useId } from 'react';
import { BsExclamationCircle } from 'react-icons/bs';
import './AuthInput.css';

function AuthInput({
  label,
  type = 'text',
  name,
  id,
  value,
  onChange,
  onBlur,
  placeholder = '',
  icon: Icon,
  error = '',
  required = false,
  autoComplete
}) {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="auth-input-group">
      {label && (
        <label htmlFor={inputId} className="auth-input-label">
          <span>{label}</span>
          {required && (
            <span className="auth-input-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div
        className={`auth-input-control ${
          error ? 'auth-input-control-error' : ''
        }`}
      >
        {Icon && (
          <span className="auth-input-icon" aria-hidden="true">
            <Icon />
          </span>
        )}
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`auth-input-field ${Icon ? 'auth-input-has-icon' : ''}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      </div>

      {error && (
        <span id={errorId} className="auth-input-error" role="alert">
          <BsExclamationCircle aria-hidden="true" />
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}

export default AuthInput;
