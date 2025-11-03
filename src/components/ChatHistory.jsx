import MessageDisplay from "./MessageDisplay";
import Avatar from "./Avatar";

function ChatHistory({ messages, isLoading }) {
  return (
    <div className="chat-history" role="log" aria-live="polite">
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" fill="url(#gradient1)" opacity="0.1"/>
                <path d="M32 8L36 24L48 28L36 32L32 48L28 32L16 28L28 24L32 8Z" fill="url(#gradient2)"/>
                <path d="M48 12L49.5 16.5L54 18L49.5 19.5L48 24L46.5 19.5L42 18L46.5 16.5L48 12Z" fill="url(#gradient2)" opacity="0.7"/>
                <path d="M48 44L49.5 48.5L54 50L49.5 51.5L48 56L46.5 51.5L42 50L46.5 48.5L48 44Z" fill="url(#gradient2)" opacity="0.7"/>
                <path d="M16 12L17.5 16.5L22 18L17.5 19.5L16 24L14.5 19.5L10 18L14.5 16.5L16 12Z" fill="url(#gradient2)" opacity="0.5"/>
                <defs>
                  <linearGradient id="gradient1" x1="32" y1="2" x2="32" y2="62" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0088cc"/>
                    <stop offset="1" stopColor="#006699"/>
                  </linearGradient>
                  <linearGradient id="gradient2" x1="32" y1="8" x2="32" y2="48" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0088cc"/>
                    <stop offset="1" stopColor="#54a9eb"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p>Welcome! Ask me anything to get started.</p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div key={message.id} className={`message message-${message.role}`}>
                <Avatar type={message.role === "user" ? "user" : "ai"} size="small" />
                <div className="message-bubble">
                  <div className="message-header">
                    <span className="message-role">
                      {message.role === "user" ? "You" : "AI Assistant"}
                    </span>
                  </div>
                  <div className="message-content">
                    {message.content}
                  </div>
                  <div className="message-footer">
                    <span className="message-timestamp">
                      {new Date(message.timestamp).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && <MessageDisplay isLoading={isLoading} />}
          </>
        )}
      </div>
    </div>
  );
}

export default ChatHistory;
