"use client"

import { useState } from "react"
import "./TestPage.css"

const TestPage = () => {
  const [widgetLoaded, setWidgetLoaded] = useState(false)
  const [error, setError] = useState("")

  const loadWidget = () => {
    try {
      // Remove existing widget if any
      const existing = document.getElementById("chatbot-widget-container")
      if (existing) {
        existing.remove()
        window.AIChatbotLoaded = false
      }

      // Set configuration
      window.AIChatbotConfig = {
        secretKey: "demo-key-123",
        theme: "light",
        position: "bottom-right",
        primaryColor: "#47a248",
        title: "Test Assistant",
        apiEndpoint: "http://localhost:5000/api/chat",
      }

      // Create and load widget script
      const script = document.createElement("script")
      script.src = "/widget.js" // We'll create this file
      script.onload = () => {
        setWidgetLoaded(true)
        setError("")
        console.log("✅ Widget loaded successfully")
      }
      script.onerror = () => {
        setError("Failed to load widget script. Make sure the widget file exists.")
        setWidgetLoaded(false)
      }

      // Remove existing script if any
      const existingScript = document.querySelector('script[src="/widget.js"]')
      if (existingScript) existingScript.remove()

      document.head.appendChild(script)
    } catch (err) {
      setError("Error loading widget: " + err.message)
      setWidgetLoaded(false)
    }
  }

  const removeWidget = () => {
    const container = document.getElementById("chatbot-widget-container")
    const script = document.querySelector('script[src="/widget.js"]')

    if (container) container.remove()
    if (script) script.remove()

    window.AIChatbotLoaded = false
    setWidgetLoaded(false)
    setError("")
  }

  const embedCode = `<!-- Add this to any website -->
<script>
  window.AIChatbotConfig = {
    secretKey: 'demo-key-123',
    theme: 'light',
    position: 'bottom-right',
    primaryColor: '#47a248',
    title: 'AI Assistant'
  };
</script>
<script src="http://localhost:5000/widget.js"></script>`

  const copyEmbedCode = () => {
    navigator.clipboard.writeText(embedCode)
    alert("Embed code copied to clipboard!")
  }

  return (
    <div className="test-page">
      <div className="test-header">
        <h1>🧪 Widget Integration Test</h1>
        <p>Test the embeddable MERN chatbot widget on this page</p>
        <div className="tech-stack">
          <span className="tech-badge mongodb">🍃 MongoDB</span>
          <span className="tech-badge express">⚡ Express</span>
          <span className="tech-badge react">⚛️ React + Vite</span>
          <span className="tech-badge node">🟢 Node.js</span>
        </div>
      </div>

      {error && <div className="error-message">❌ {error}</div>}

      <div className="test-controls">
        <div className="control-buttons">
          <button
            onClick={loadWidget}
            disabled={widgetLoaded}
            className={`btn ${widgetLoaded ? "btn-success" : "btn-primary"}`}
          >
            {widgetLoaded ? "✅ Widget Loaded" : "🚀 Load Widget"}
          </button>

          <button onClick={removeWidget} disabled={!widgetLoaded} className="btn btn-danger">
            🗑️ Remove Widget
          </button>
        </div>

        {widgetLoaded && (
          <div className="success-message">✅ Widget loaded successfully! Check the bottom-right corner →</div>
        )}
      </div>

      <div className="embed-code-section card">
        <h2>📋 Embed Code</h2>
        <p>Copy this code and paste it into any website:</p>

        <div className="code-container">
          <pre className="embed-code">{embedCode}</pre>
          <button onClick={copyEmbedCode} className="btn btn-secondary btn-sm copy-btn">
            📋 Copy Code
          </button>
        </div>
      </div>

      <div className="test-content card">
        <h2>🌐 Sample Website Content</h2>
        <div className="content-grid">
          <div className="content-card">
            <h3>🎯 Our Services</h3>
            <ul>
              <li>Domain-restricted chatbots</li>
              <li>MongoDB-powered backend</li>
              <li>Real-time analytics</li>
              <li>Custom branding</li>
              <li>Easy integration</li>
            </ul>
          </div>

          <div className="content-card">
            <h3>📊 MERN Features</h3>
            <ul>
              <li>MongoDB document storage</li>
              <li>Express.js REST API</li>
              <li>React + Vite frontend</li>
              <li>Node.js runtime</li>
              <li>Real-time chat</li>
            </ul>
          </div>

          <div className="content-card">
            <h3>🚀 Benefits</h3>
            <ul>
              <li>Zero integration complexity</li>
              <li>Works on any website</li>
              <li>Instant deployment</li>
              <li>Professional support</li>
              <li>Scalable architecture</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="instructions card">
        <h2>📋 Testing Instructions</h2>
        <div className="instruction-steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Start MongoDB</h3>
              <p>Make sure MongoDB is running locally or connected to MongoDB Atlas</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Start Backend</h3>
              <p>Run your Express server on localhost:5000 with MongoDB connection</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Load Widget</h3>
              <p>Click the "Load Widget" button above to inject the chatbot</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h3>Test Chat</h3>
              <p>Look for the chat bubble in the bottom-right corner and start chatting</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">5</div>
            <div className="step-content">
              <h3>Verify Domain</h3>
              <p>The chatbot should work because localhost is in the allowed domains</p>
            </div>
          </div>
        </div>
      </div>

      <div className="widget-info card">
        <h2>🔧 Widget Configuration</h2>
        <div className="config-grid">
          <div className="config-item">
            <strong>Secret Key:</strong>
            <code>demo-key-123</code>
          </div>
          <div className="config-item">
            <strong>Theme:</strong>
            <code>light</code>
          </div>
          <div className="config-item">
            <strong>Position:</strong>
            <code>bottom-right</code>
          </div>
          <div className="config-item">
            <strong>Primary Color:</strong>
            <code>#47a248</code>
          </div>
          <div className="config-item">
            <strong>Title:</strong>
            <code>Test Assistant</code>
          </div>
          <div className="config-item">
            <strong>API Endpoint:</strong>
            <code>http://localhost:5000/api/chat</code>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestPage
