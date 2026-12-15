import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BsArrowRight,
  BsCheck2,
  BsEnvelope,
  BsExclamationCircle,
  BsPerson
} from 'react-icons/bs';
import AuthCard from '../../components/common/AuthCard';
import AuthInput from '../../components/common/AuthInput';
import PasswordInput from '../../components/common/PasswordInput';
import SocialButton from '../../components/common/SocialButton';
import Button from '../../components/common/Button/Button';
import './Register.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PASSWORD_REQUIREMENTS = [
  'At least 8 characters',
  'One uppercase letter',
  'One lowercase letter',
  'One number',
  'One special character'
];

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [errors, setErrors] = useState({});

  const validateFullName = (value) => {
    if (!value.trim()) {
      return 'Full name is required.';
    }
    return '';
  };

  const validateEmail = (value) => {
    if (!value.trim()) {
      return 'Email address is required.';
    }
    if (!EMAIL_REGEX.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const validatePassword = (value) => {
    if (!value) {
      return 'Password is required.';
    }
    return '';
  };

  const validateConfirmPassword = (value, currentPassword) => {
    if (!value) {
      return 'Please confirm your password.';
    }
    if (value !== currentPassword) {
      return 'Passwords do not match.';
    }
    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword, password),
      terms: agreedTerms ? '' : 'Please agree to the Terms & Conditions.'
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setErrors(nextErrors);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <AuthCard
      title="Create Your Account"
      subtitle="Start your analytics journey today."
      footer={
        <p className="register-footer-text">
          Already have an account?{' '}
          <Link to="/login" className="register-footer-link">
            Login
          </Link>
        </p>
      }
    >
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <AuthInput
          label="Full Name"
          type="text"
          name="fullName"
          value={fullName}
          onChange={(event) => {
            const nextValue = event.target.value;
            setFullName(nextValue);
            if (errors.fullName) {
              setErrors((prev) => ({
                ...prev,
                fullName: validateFullName(nextValue)
              }));
            }
          }}
          onBlur={() =>
            setErrors((prev) => ({
              ...prev,
              fullName: validateFullName(fullName)
            }))
          }
          placeholder="Alex Morgan"
          icon={BsPerson}
          error={errors.fullName}
          autoComplete="name"
          required
        />

        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          value={email}
          onChange={(event) => {
            const nextValue = event.target.value;
            setEmail(nextValue);
            if (errors.email) {
              setErrors((prev) => ({
                ...prev,
                email: validateEmail(nextValue)
              }));
            }
          }}
          onBlur={() =>
            setErrors((prev) => ({ ...prev, email: validateEmail(email) }))
          }
          placeholder="you@company.com"
          icon={BsEnvelope}
          error={errors.email}
          autoComplete="email"
          required
        />

        <PasswordInput
          label="Password"
          name="password"
          value={password}
          onChange={(event) => {
            const nextValue = event.target.value;
            setPassword(nextValue);
            if (errors.password) {
              setErrors((prev) => ({
                ...prev,
                password: validatePassword(nextValue)
              }));
            }
          }}
          onBlur={() =>
            setErrors((prev) => ({
              ...prev,
              password: validatePassword(password)
            }))
          }
          placeholder="Create a strong password"
          error={errors.password}
          autoComplete="new-password"
          required
        />

        <div className="password-requirements-card" aria-label="Password requirements">
          <p className="password-requirements-title">Password requirements:</p>
          <ul className="password-requirements-list">
            {PASSWORD_REQUIREMENTS.map((requirement) => (
              <li key={requirement} className="password-requirement-item">
                <BsCheck2
                  className="password-requirement-icon"
                  aria-hidden="true"
                />
                <span>{requirement}</span>
              </li>
            ))}
          </ul>
        </div>

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(event) => {
            const nextValue = event.target.value;
            setConfirmPassword(nextValue);
            if (errors.confirmPassword) {
              setErrors((prev) => ({
                ...prev,
                confirmPassword: validateConfirmPassword(nextValue, password)
              }));
            }
          }}
          onBlur={() =>
            setErrors((prev) => ({
              ...prev,
              confirmPassword: validateConfirmPassword(confirmPassword, password)
            }))
          }
          placeholder="Re-enter your password"
          error={errors.confirmPassword}
          autoComplete="new-password"
          required
        />

        <div className="register-terms-group">
          <label className="register-terms-label">
            <input
              type="checkbox"
              className="register-checkbox"
              checked={agreedTerms}
              onChange={(event) => {
                const checked = event.target.checked;
                setAgreedTerms(checked);
                if (errors.terms) {
                  setErrors((prev) => ({
                    ...prev,
                    terms: checked
                      ? ''
                      : 'Please agree to the Terms & Conditions.'
                  }));
                }
              }}
            />
            <span>I agree to Terms &amp; Conditions</span>
          </label>
          {errors.terms && (
            <span className="register-terms-error" role="alert">
              <BsExclamationCircle aria-hidden="true" />
              <span>{errors.terms}</span>
            </span>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          className="register-submit-btn"
        >
          <span>Create Account</span>
          <BsArrowRight aria-hidden="true" />
        </Button>
      </form>

      <div className="register-divider" role="separator" aria-label="or">
        <span className="register-divider-line" />
        <span className="register-divider-text">OR</span>
        <span className="register-divider-line" />
      </div>

      <SocialButton
        text="Sign up with Google"
        onClick={() => navigate('/dashboard')}
      />
    </AuthCard>
  );
}

export default Register;
