// Embeddable Chatbot Widget - MERN Version with Vite
;(() => {
  console.log("🤖 Loading MERN Chatbot Widget (Vite)...")

  // Check if widget is already loaded
  if (window.AIChatbotLoaded) {
    console.warn("⚠️ Chatbot widget already loaded")
    return
  }

  // Check configuration
  if (!window.AIChatbotConfig || !window.AIChatbotConfig.secretKey) {
    console.error("❌ AIChatbot: Missing configuration. Please set window.AIChatbotConfig")
    return
  }

  const config = {
    secretKey: window.AIChatbotConfig.secretKey,
    theme: window.AIChatbotConfig.theme || "light",
    position: window.AIChatbotConfig.position || "bottom-right",
    primaryColor: window.AIChatbotConfig.primaryColor || "#47a248",
    apiEndpoint: window.AIChatbotConfig.apiEndpoint || "http://localhost:5000/api/chat",
    title: window.AIChatbotConfig.title || "AI Assistant",
  }

  console.log("🔑 Using secret key:", config.secretKey)
  console.log("🌐 Current domain:", window.location.host)

  // Create chatbot HTML
  const chatbotHTML = `
    <div id="chatbot-widget-container" style="
      position: fixed;
      ${config.position.includes("bottom") ? "bottom: 20px;" : "top: 20px;"}
      ${config.position.includes("right") ? "right: 20px;" : "left: 20px;"}
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    ">
      <!-- Toggle Button -->
      <div id="chatbot-toggle" style="
        width: 60px;
        height: 60px;
        background: ${config.primaryColor};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        transition: all 0.3s ease;
        border: none;
        outline: none;
      ">
        <span style="font-size: 28px; color: white;">💬</span>
      </div>
      
      <!-- Chat Window -->
      <div id="chatbot-window" style="
        width: 380px;
        height: 520px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        display: none;
        flex-direction: column;
        overflow: hidden;
        margin-bottom: 10px;
        border: 1px solid #e5e7eb;
      ">
        <!-- Header -->
        <div style="
          background: ${config.primaryColor};
          color: white;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        ">
          <div>
            <h3 style="margin: 0; font-size: 18px; font-weight: 600;">${config.title}</h3>
            <p style="margin: 0; font-size: 13px; opacity: 0.9;">🍃Strancer AI Labs</p>
          </div>
          <button id="chatbot-close" style="
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
          ">×</button>
        </div>
        
        <!-- Messages -->
        <div id="chatbot-messages" style="
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
          background: #f9fafb;
        ">
          <!-- Welcome Message -->
          <div style="
            background: white;
            padding: 16px;
            border-radius: 12px;
            max-width: 85%;
            font-size: 14px;
            line-height: 1.5;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            border-left: 4px solid ${config.primaryColor};
          ">
            🍃 Hello! I'm your Strancer AI Labs assistant. How can I help you today?
          </div>
        </div>
        
        <!-- Input -->
        <div style="
          padding: 20px;
          border-top: 1px solid #e5e7eb;
          background: white;
          display: flex;
          gap: 12px;
          align-items: flex-end;
        ">
          <input id="chatbot-input" type="text" placeholder="Type your message..." style="
            flex: 1;
            padding: 12px 16px;
            border: 2px solid #e5e7eb;
            border-radius: 25px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.2s;
            resize: none;
            font-family: inherit;
          ">
          <button id="chatbot-send" style="
            background: ${config.primaryColor};
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.2s;
            white-space: nowrap;
          ">Send</button>
        </div>
      </div>
    </div>
  `

  // Initialize chatbot
  function initChatbot() {
    console.log("🚀 Initializing MERN chatbot widget...")

    const container = document.createElement("div")
    container.innerHTML = chatbotHTML
    document.body.appendChild(container)

    // Get elements
    const toggle = document.getElementById("chatbot-toggle")
    const chatWindow = document.getElementById("chatbot-window")
    const closeBtn = document.getElementById("chatbot-close")
    const input = document.getElementById("chatbot-input")
    const sendBtn = document.getElementById("chatbot-send")
    const messages = document.getElementById("chatbot-messages")

    let isOpen = false
    let messageCount = 0

    // Toggle chat window
    function toggleChat() {
      isOpen = !isOpen
      chatWindow.style.display = isOpen ? "flex" : "none"
      toggle.style.display = isOpen ? "none" : "flex"

      if (isOpen) {
        input.focus()
        console.log("📖 Chat window opened")
      } else {
        console.log("📕 Chat window closed")
      }
    }

    // Add message to chat
    function addMessage(content, isUser = false) {
      messageCount++
      const messageDiv = document.createElement("div")

      const messageStyle = isUser
        ? `
        background: ${config.primaryColor};
        color: white;
        align-self: flex-end;
        margin-left: 15%;
        border-radius: 18px 18px 4px 18px;
      `
        : `
        background: white;
        color: #374151;
        align-self: flex-start;
        margin-right: 15%;
        border-radius: 18px 18px 18px 4px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      `

      messageDiv.style.cssText = `
        ${messageStyle}
        padding: 12px 16px;
        max-width: 85%;
        font-size: 14px;
        line-height: 1.4;
        word-wrap: break-word;
        animation: slideIn 0.3s ease-out;
      `

      messageDiv.textContent = content
      messages.appendChild(messageDiv)
      messages.scrollTop = messages.scrollHeight
    }

    // Show typing indicator
    function showTypingIndicator() {
      const typingDiv = document.createElement("div")
      typingDiv.id = "typing-indicator"
      typingDiv.style.cssText = `
        background: white;
        padding: 16px;
        border-radius: 18px 18px 18px 4px;
        max-width: 85%;
        font-size: 14px;
        color: #6b7280;
        align-self: flex-start;
        margin-right: 15%;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      `

      typingDiv.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>🍃 Strancer AI Labs is typing</span>
          <div style="display: flex; gap: 2px;">
            <div style="width: 4px; height: 4px; background: #6b7280; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out;"></div>
            <div style="width: 4px; height: 4px; background: #6b7280; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out 0.2s;"></div>
            <div style="width: 4px; height: 4px; background: #6b7280; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out 0.4s;"></div>
          </div>
        </div>
      `

      messages.appendChild(typingDiv)
      messages.scrollTop = messages.scrollHeight
    }

    // Remove typing indicator
    function removeTypingIndicator() {
      const typing = document.getElementById("typing-indicator")
      if (typing) typing.remove()
    }

    // Send message with domain verification
    async function sendMessage() {
      const message = input.value.trim()
      if (!message) return

      console.log("📤 Sending message:", message)
      console.log("🌐 From domain:", window.location.host)

      // Add user message
      addMessage(message, true)
      input.value = ""
      sendBtn.disabled = true

      // Show typing indicator
      showTypingIndicator()

      try {
        console.log("🌐 Making API call to:", config.apiEndpoint)

        const response = await fetch(config.apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: message,
            secretKey: config.secretKey,
          }),
        })

        console.log("📡 API Response status:", response.status)

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || `HTTP ${response.status}`)
        }

        const data = await response.json()
        console.log("📨 API Response:", data)

        // Remove typing indicator
        removeTypingIndicator()

        // Add AI response
        addMessage(data.response || "Sorry, I encountered an error. Please try again.")
      } catch (error) {
        console.error("❌ API Error:", error)

        removeTypingIndicator()

        // Show specific error messages
        if (error.message.includes("not allowed")) {
          addMessage("🚫 Access denied: This chatbot is not authorized for this domain.")
        } else if (error.message.includes("Invalid secret key")) {
          addMessage("🔑 Invalid secret key. Please contact support.")
        } else {
          addMessage("❌ Connection error. Please check if the MERN server is running.")
        }
      } finally {
        sendBtn.disabled = false
      }
    }

    // Event listeners
    toggle.addEventListener("click", toggleChat)
    closeBtn.addEventListener("click", toggleChat)
    sendBtn.addEventListener("click", sendMessage)

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        sendMessage()
      }
    })

    input.addEventListener("focus", () => {
      input.style.borderColor = config.primaryColor
    })

    input.addEventListener("blur", () => {
      input.style.borderColor = "#e5e7eb"
    })

    // Hover effects
    toggle.addEventListener("mouseenter", () => {
      toggle.style.transform = "scale(1.05)"
      toggle.style.boxShadow = "0 6px 25px rgba(0,0,0,0.2)"
    })

    toggle.addEventListener("mouseleave", () => {
      toggle.style.transform = "scale(1)"
      toggle.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)"
    })

    closeBtn.addEventListener("mouseenter", () => {
      closeBtn.style.background = "rgba(255,255,255,0.2)"
    })

    closeBtn.addEventListener("mouseleave", () => {
      closeBtn.style.background = "none"
    })

    sendBtn.addEventListener("mouseenter", () => {
      sendBtn.style.transform = "translateY(-1px)"
      sendBtn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)"
    })

    sendBtn.addEventListener("mouseleave", () => {
      sendBtn.style.transform = "translateY(0)"
      sendBtn.style.boxShadow = "none"
    })

    // Add CSS animations
    const style = document.createElement("style")
    style.textContent = `
      @keyframes slideIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes bounce {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1); }
      }
    `
    document.head.appendChild(style)

    console.log("✅ MERN chatbot widget initialized successfully!")
    window.AIChatbotLoaded = true
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbot)
  } else {
    initChatbot()
  }
})()
