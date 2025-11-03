function MessageDisplay({ isLoading }) {
  if (!isLoading) {
    return null;
  }

  return (
    <div className="typing-indicator-wrapper">
      <div className="loading-indicator" role="status" aria-live="polite">
        <div className="typing-dots">
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
        </div>
        <span className="loading-text">thinking...</span>
      </div>
    </div>
  );
}

export default MessageDisplay;
