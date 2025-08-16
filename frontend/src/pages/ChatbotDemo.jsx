"use client"

import { useState, useRef, useEffect } from "react"
import { chatAPI } from "../services/api"
import "./ChatbotDemo.css"

const ChatbotDemo = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant powered by MongoDB. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [secretKey, setSecretKey] = useState("demo-key-123")
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await chatAPI.sendMessage(input, secretKey)

      const botMessage = {
        id: Date.now() + 1,
        text: response.response,
        sender: "bot",
        timestamp: new Date(),
        client: response.client,
        responseTime: response.responseTime,
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: `❌ Error: ${error.message}`,
        sender: "bot",
        timestamp: new Date(),
        isError: true,
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your AI assistant powered by MongoDB. How can I help you today?",
        sender: "bot",
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="chatbot-demo">
      <div className="demo-header">
        <h1>Strancer AI Labs Chatbot</h1>
        <p>Test the Strancer AI Labs domain-restricted chatbot</p>
        <div className="tech-stack">
          <span className="tech-badge mongodb">MongoDB</span>
          <span className="tech-badge express">Express</span>
          <span className="tech-badge react">React</span>
          <span className="tech-badge node">Node.js</span>
        </div>

        <div className="demo-controls">
          <div className="secret-key-input">
            <label>Secret Key:</label>
            <select value={secretKey} onChange={(e) => setSecretKey(e.target.value)} className="key-select">
              <option value="demo-key-123">demo-key-123 (Demo Client)</option>
              <option value="client-abc-456">client-abc-456 (Acme Corp)</option>
              <option value="test-key-789">test-key-789 (Test Company)</option>
              <option value="invalid-key">invalid-key (Test Error)</option>
            </select>
          </div>
          <button onClick={clearChat} className="btn btn-secondary">
            🗑️ Clear Chat
          </button>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-header">
          <div className="status-indicator online"></div>
          <span>MongoDB AI Assistant - Connected</span>
          <div className="connection-info">
            <span className="db-status">🍃 MongoDB Connected</span>
          </div>
        </div>

        <div className="messages-container">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender} ${message.isError ? "error" : ""}`}>
              <div className="message-content">
                <p>{message.text}</p>
                <div className="message-meta">
                  <span className="timestamp">{message.timestamp.toLocaleTimeString()}</span>
                  {message.client && <span className="client-info">• {message.client}</span>}
                  {message.responseTime && <span className="response-time">• {message.responseTime}ms</span>}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message bot">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="message-meta">
                  <span className="timestamp">Processing...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isLoading}
            className="message-input"
          />
          <button onClick={sendMessage} disabled={!input.trim() || isLoading} className="send-button">
            {isLoading ? "⏳" : "📤"}
          </button>
        </div>
      </div>

      <div className="demo-info">
        <div className="info-card">
          <h3>🔒 Security Features</h3>
          <ul>
            <li>Domain-restricted access</li>
            <li>MongoDB document validation</li>
            <li>Rate limiting protection</li>
            <li>CORS security</li>
          </ul>
        </div>
        <div className="info-card">
          <h3>📊 MongoDB Benefits</h3>
          <ul>
            <li>Fast document queries</li>
            <li>Flexible schema design</li>
            <li>Real-time analytics</li>
            <li>Horizontal scaling</li>
          </ul>
        </div>
        <div className="info-card">
          <h3>⚡ Performance</h3>
          <ul>
            <li>Indexed key lookups</li>
            <li>Aggregation pipelines</li>
            <li>Connection pooling</li>
            <li>Optimized queries</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ChatbotDemo
