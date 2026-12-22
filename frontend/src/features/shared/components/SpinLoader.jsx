import "./SpinLoader.css";

const SpinLoader = ({ className = "" }) => (
  <svg
    className={`spin-loader ${className}`}
    viewBox="0 0 24 24"
    fill="none"
    role="status"
    aria-label="Loading"
  >
    <circle
      className="spin-loader__track"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="spin-loader__arc"
      fill="currentColor"
      d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4Z"
    />
  </svg>
);

export default SpinLoader;
