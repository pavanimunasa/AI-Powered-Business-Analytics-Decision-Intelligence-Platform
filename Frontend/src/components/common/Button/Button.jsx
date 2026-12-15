import './Button.css';

function Button({
  text,
  variant = 'primary',
  onClick,
  disabled = false,
  loading = false,
  type = 'button',
  className = '',
  children
}) {
  const variantClass = `btn-${variant}`;
  const classes = ['btn', variantClass, className].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className="btn-loading-indicator" aria-hidden="true" />}
      {children || text}
    </button>
  );
}

export default Button;
