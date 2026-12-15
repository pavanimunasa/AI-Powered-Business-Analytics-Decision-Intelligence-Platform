import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BsArrowRight, BsEnvelope } from 'react-icons/bs';
import AuthCard from '../../components/common/AuthCard';
import AuthInput from '../../components/common/AuthInput';
import PasswordInput from '../../components/common/PasswordInput';
import SocialButton from '../../components/common/SocialButton';
import Button from '../../components/common/Button/Button';
import './Login.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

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

  const handleEmailChange = (event) => {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(nextValue) }));
    }
  };

  const handlePasswordChange = (event) => {
    const nextValue = event.target.value;
    setPassword(nextValue);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: validatePassword(nextValue) }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }

    navigate('/dashboard');
  };

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to continue using InsightIQ AI"
      footer={
        <p className="login-footer-text">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="login-footer-link">
            Create Account
          </Link>
        </p>
      }
    >
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          value={email}
          onChange={handleEmailChange}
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
          onChange={handlePasswordChange}
          onBlur={() =>
            setErrors((prev) => ({
              ...prev,
              password: validatePassword(password)
            }))
          }
          placeholder="Enter your password"
          error={errors.password}
          autoComplete="current-password"
          required
        />

        <div className="login-options">
          <label className="login-remember">
            <input
              type="checkbox"
              className="login-checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Remember Me</span>
          </label>

          <Link to="/forgot-password" className="login-forgot-link">
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" variant="primary" className="login-submit-btn">
          <span>Login</span>
          <BsArrowRight aria-hidden="true" />
        </Button>
      </form>

      <div className="login-divider" role="separator" aria-label="or">
        <span className="login-divider-line" />
        <span className="login-divider-text">OR</span>
        <span className="login-divider-line" />
      </div>

      <SocialButton
        text="Continue with Google"
        onClick={() => navigate('/dashboard')}
      />
    </AuthCard>
  );
}

export default Login;
