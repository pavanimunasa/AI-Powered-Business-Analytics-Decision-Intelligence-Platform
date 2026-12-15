import { useId, useState } from 'react';
import {
  BsExclamationCircle,
  BsEye,
  BsEyeSlash,
  BsLock
} from 'react-icons/bs';
import './PasswordInput.css';

function PasswordInput({
  label = 'Password',
  name,
  id,
  value,
  onChange,
  onBlur,
  placeholder = 'Enter your password',
  error = '',
  required = false,
  autoComplete = 'current-password'
}) {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorId = `${inputId}-error`;

  const handleToggleVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="password-input-group">
      {label && (
        <label htmlFor={inputId} className="password-input-label">
          <span>{label}</span>
          {required && (
            <span className="password-input-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div
        className={`password-input-control ${
          error ? 'password-input-control-error' : ''
        }`}
      >
        <span className="password-input-icon" aria-hidden="true">
          <BsLock />
        </span>

        <input
          id={inputId}
          name={name}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="password-input-field"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />

        <button
          type="button"
          className="password-toggle-btn"
          onClick={handleToggleVisibility}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          aria-pressed={showPassword}
        >
          {showPassword ? <BsEyeSlash /> : <BsEye />}
        </button>
      </div>

      {error && (
        <span id={errorId} className="password-input-error" role="alert">
          <BsExclamationCircle aria-hidden="true" />
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}

export default PasswordInput;
