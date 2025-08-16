import axios from "axios"

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log("🌐 API Request:", config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error("❌ API Request Error:", error)
    return Promise.reject(error)
  },
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log("✅ API Response:", response.status, response.config.url)
    return response
  },
  (error) => {
    console.error("❌ API Response Error:", error.response?.status, error.message)

    // Handle specific error cases
    if (error.response?.status === 401) {
      console.warn("🔒 Unauthorized access")
    } else if (error.response?.status === 429) {
      console.warn("⏰ Rate limit exceeded")
    } else if (error.code === "ECONNABORTED") {
      console.warn("⏱️ Request timeout")
    }

    return Promise.reject(error)
  },
)

// Chat API
export const chatAPI = {
  // Send message to chatbot
  sendMessage: async (message, secretKey, sessionId = null) => {
    try {
      const headers = {}
      if (sessionId) {
        headers["x-session-id"] = sessionId
      }

      const response = await api.post(
        "/chat",
        {
          message,
          secretKey,
        },
        { headers },
      )

      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to send message")
    }
  },

  // Get chat statistics
  getStats: async (secretKey, days = 30) => {
    try {
      const response = await api.get(`/chat/stats/${secretKey}?days=${days}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to fetch statistics")
    }
  },
}

// Keys API
export const keysAPI = {
  // Get all secret keys
  getAllKeys: async () => {
    try {
      const response = await api.get("/keys")
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to fetch keys")
    }
  },

  // Create new secret key
  createKey: async (clientName, domains) => {
    try {
      const response = await api.post("/keys", {
        clientName,
        domains,
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to create key")
    }
  },

  // Update key
  updateKey: async (secretKey, updates) => {
    try {
      const response = await api.patch(`/keys/${secretKey}`, updates)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to update key")
    }
  },

  // Update key status only
  updateKeyStatus: async (secretKey, active) => {
    try {
      const response = await api.patch(`/keys/${secretKey}`, { active })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to update key status")
    }
  },

  // Delete key
  deleteKey: async (secretKey) => {
    try {
      const response = await api.delete(`/keys/${secretKey}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to delete key")
    }
  },

  // Get key details with chat history
  getKeyDetails: async (secretKey, page = 1, limit = 50) => {
    try {
      const response = await api.get(`/keys/${secretKey}?page=${page}&limit=${limit}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to fetch key details")
    }
  },
}

// Health check API
export const healthAPI = {
  checkHealth: async () => {
    try {
      const response = await api.get("/health")
      return response.data
    } catch (error) {
      throw new Error("Health check failed")
    }
  },
}

// Export default api instance for custom requests
export default api
