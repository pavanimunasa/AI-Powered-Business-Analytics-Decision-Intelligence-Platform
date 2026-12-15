import './Loader.css';

function Loader({ size = 'md', label = 'Loading...', className = '' }) {
  const spinnerClasses = ['loader-spinner', `loader-${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className="loader-wrapper"
      role="status"
      aria-live="polite"
      aria-label={label || 'Loading'}
      aria-busy="true"
    >
      <span className={spinnerClasses} aria-hidden="true" />
      {label && <span className="loader-label">{label}</span>}
    </div>
  );
}

export default Loader;
