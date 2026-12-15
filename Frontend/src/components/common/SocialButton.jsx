import { BsGoogle } from 'react-icons/bs';
import './SocialButton.css';

function SocialButton({ text = 'Continue with Google', onClick }) {
  return (
    <button
      type="button"
      className="social-btn"
      onClick={onClick}
    >
      <BsGoogle className="social-btn-icon" aria-hidden="true" />
      <span>{text}</span>
    </button>
  );
}

export default SocialButton;
