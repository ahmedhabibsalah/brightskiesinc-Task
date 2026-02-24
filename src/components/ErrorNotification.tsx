import "./ErrorNotification.css";

interface ErrorNotificationProps {
  message: string;
  onClose: () => void;
}

export const ErrorNotification = ({
  message,
  onClose,
}: ErrorNotificationProps) => {
  return (
    <div className="error-notification">
      <div className="error-content">
        <svg
          className="error-icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>{message}</span>
      </div>
      <button onClick={onClose} className="close-button" aria-label="Close">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
};
