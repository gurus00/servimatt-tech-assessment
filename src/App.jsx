import { useState, useEffect } from "react";
import ChatInput from "./components/ChatInput";
import ChatHistory from "./components/ChatHistory";
import MessageDisplay from "./components/MessageDisplay";
import ThemeToggle from "./components/ThemeToggle";
import Modal from "./components/Modal";
import Avatar from "./components/Avatar";
import { sendPrompt } from "./utils/api";
import "./styles/App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showClearModal, setShowClearModal] = useState(false);

  useEffect(() => {
    const savedMessages = localStorage.getItem("aiAssistantHistory");
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (err) {
        console.error("Failed to load conversation history:", err);
      }
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("aiAssistantHistory", JSON.stringify(messages));
    }
  }, [messages]);

  const handleSubmit = async (prompt) => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setIsLoading(true);
    setError(null);

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: prompt.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await sendPrompt(prompt.trim());

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: response,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError(err.message || "Failed to get AI response");
      console.error("Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearClick = () => {
    setShowClearModal(true);
  };

  const handleClearConfirm = () => {
    setMessages([]);
    localStorage.removeItem("aiAssistantHistory");
    setError(null);
    setShowClearModal(false);
  };

  const handleClearCancel = () => {
    setShowClearModal(false);
  };

  return (
    <div className="app">
      <main className="app-main">
        <header className="app-header">
          <div className="header-left">
            <Avatar type="ai" size="large" />
            <div className="header-info">
              <div className="header-title">AI Assistant</div>
              <div className="header-subtitle">
                {messages.length === 0 ? "Always ready to help" : `${messages.length} conversations`}
              </div>
            </div>
          </div>
          <div className="header-actions">
            {messages.length > 0 && (
              <button
                className="header-clear-button"
                onClick={handleClearClick}
                aria-label="Clear conversation history"
                title="Clear conversation history"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            )}
            <ThemeToggle />
          </div>
        </header>
        <ChatHistory messages={messages} isLoading={isLoading} />
        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}
        <ChatInput
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <Modal
          isOpen={showClearModal}
          onClose={handleClearCancel}
          onConfirm={handleClearConfirm}
          title="Clear Conversation History"
          message="Are you sure you want to clear your entire conversation history with the AI assistant? This action cannot be undone."
        />
      </main>
    </div>
  );
}

export default App;
