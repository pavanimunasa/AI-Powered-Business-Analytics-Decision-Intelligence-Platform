import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BsArrowLeft,
  BsCheckCircleFill,
  BsEnvelope
} from 'react-icons/bs';
import AuthCard from '../../components/common/AuthCard';
import AuthInput from '../../components/common/AuthInput';
import Button from '../../components/common/Button/Button';
import './ForgotPassword.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (value) => {
    if (!value.trim()) {
      return 'Email address is required.';
    }
    if (!EMAIL_REGEX.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const emailError = validateEmail(email);

    if (emailError) {
      setError(emailError);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <AuthCard
      title="Forgot Password?"
      subtitle="Enter your registered email address."
      footer={
        <Link to="/login" className="forgot-back-link">
          <BsArrowLeft aria-hidden="true" />
          <span>Back to Login</span>
        </Link>
      }
    >
      {submitted ? (
        <div className="forgot-success-card" role="status" aria-live="polite">
          <span className="forgot-success-icon" aria-hidden="true">
            <BsCheckCircleFill />
          </span>
          <p className="forgot-success-message">
            If an account exists with this email, a password reset link has been
            sent.
          </p>
        </div>
      ) : (
        <form className="forgot-form" onSubmit={handleSubmit} noValidate>
          <AuthInput
            label="Email Address"
            type="email"
            name="email"
            value={email}
            onChange={(event) => {
              const nextValue = event.target.value;
              setEmail(nextValue);
              if (error) {
                setError(validateEmail(nextValue));
              }
            }}
            onBlur={() => setError(validateEmail(email))}
            placeholder="you@company.com"
            icon={BsEnvelope}
            error={error}
            autoComplete="email"
            required
          />

          <Button
            type="submit"
            variant="primary"
            className="forgot-submit-btn"
          >
            <span>Send Reset Link</span>
          </Button>
        </form>
      )}
    </AuthCard>
  );
}

export default ForgotPassword;
