const express = require("express")
const SecretKey = require("../models/SecretKey")
const ChatLog = require("../models/ChatLog")
const { validateSecretKey } = require("../utils/validation")

const router = express.Router()

// Mock AI responses
const AI_RESPONSES = [
  "Hello {clientName}! You said: '{message}'. Your MongoDB-powered chatbot is working perfectly!",
  "Hi there! I received your message: '{message}'. This response is authorized for {clientName}.",
  "Regarding '{message}', this proves your MERN stack integration is successful for {clientName}!",
  "Message processed: '{message}'. Your secure MongoDB chatbot is working correctly, {clientName}!",
  "Hello! You asked about: '{message}'. Domain validation passed for {clientName}.",
]

// Chat endpoint
// router.post("/", async (req, res) => {
//   const startTime = Date.now()

//   try {
//     const { message, secretKey } = req.body
//     const origin = req.headers.origin || req.headers.referer || ""
//     const ipAddress = req.ip || req.connection.remoteAddress
//     const userAgent = req.headers["user-agent"]

//     console.log("📨 Chat request:", { message, secretKey, origin })

//     // Validate input
//     if (!message || !secretKey) {
//       return res.status(400).json({
//         error: "Missing required fields: message and secretKey",
//       })
//     }

//     if (message.length > 1000) {
//       return res.status(400).json({
//         error: "Message too long. Maximum 1000 characters allowed.",
//       })
//     }

//     // Validate secret key and domain using MongoDB
//     const validation = await validateSecretKey(secretKey, origin)

//     if (!validation.valid) {
//       console.log("❌ Validation failed:", validation.reason)
//       return res.status(401).json({ error: validation.reason })
//     }

//     console.log("✅ Validation passed for client:", validation.clientName)

//     // Generate AI response
//     const randomResponse = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)]
//       .replace("{clientName}", validation.clientName)
//       .replace("{message}", message)

//     // Calculate response time
//     const responseTime = Date.now() - startTime

//     // Log conversation to MongoDB
//     try {
//       const domain = origin ? new URL(origin).host : "unknown"

//       const chatLog = new ChatLog({
//         secretKey,
//         clientName: validation.clientName,
//         domain,
//         message,
//         response: randomResponse,
//         metadata: {
//           ipAddress,
//           userAgent,
//           responseTime,
//           messageLength: message.length,
//           responseLength: randomResponse.length,
//         },
//         sessionId: req.headers["x-session-id"] || `session-${Date.now()}`,
//       })

//       await chatLog.save()

//       // Update key usage statistics
//       const keyDoc = await SecretKey.findOne({ secretKey })
//       if (keyDoc) {
//         await keyDoc.incrementUsage(ipAddress, userAgent)
//       }
//     } catch (logError) {
//       console.error("Failed to log conversation:", logError)
//     }

//     // Simulate AI processing delay
//     await new Promise((resolve) => setTimeout(resolve, 800))

//     res.json({
//       success: true,
//       response: randomResponse,
//       timestamp: new Date().toISOString(),
//       client: validation.clientName,
//       source: "MERN Stack Chatbot (MongoDB)",
//       responseTime: Date.now() - startTime,
//     })
//   } catch (error) {
//     console.error("❌ Chat error:", error)
//     res.status(500).json({ error: "Internal server error" })
//   }
// })

// Chat endpoint
router.post("/", async (req, res) => {
  const startTime = Date.now()

  try {
    const { message, secretKey } = req.body
    const origin = req.headers.origin || req.headers.referer || ""
    const ipAddress = req.ip || req.connection.remoteAddress
    const userAgent = req.headers["user-agent"]

    console.log("📨 Chat request:", { message, secretKey, origin })

    // Validate input
    if (!message || !secretKey) {
      return res.status(400).json({
        error: "Missing required fields: message and secretKey",
      })
    }

    if (message.length > 1000) {
      return res.status(400).json({
        error: "Message too long. Maximum 1000 characters allowed.",
      })
    }

    // Validate secret key and domain using MongoDB
    const validation = await validateSecretKey(secretKey, origin)

    if (!validation.valid) {
      console.log("❌ Validation failed:", validation.reason)
      return res.status(401).json({ error: validation.reason })
    }

    console.log("✅ Validation passed for client:", validation.clientName)

   // Call external API instead of mock responses
let aiResponse
try {
  console.log("🤖 Calling external AI API...")
  const apiResponse = await fetch("https://8f61b9da2b92.ngrok-free.app/query", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question: message  // Changed from "query" to "question"
    })
  })

  if (!apiResponse.ok) {
    throw new Error(`API responded with status: ${apiResponse.status}`)
  }

  const apiData = await apiResponse.json()
  aiResponse = apiData.answer || apiData.response || apiData.result || "I received your message but couldn't generate a proper response."
  
} catch (apiError) {
  console.error("❌ External API error:", apiError)
  aiResponse = "I'm sorry, I'm having trouble connecting to my AI service right now. Please try again later."
}

    // Calculate response time
    const responseTime = Date.now() - startTime

    // Log conversation to MongoDB
    try {
      const domain = origin ? new URL(origin).host : "unknown"

      const chatLog = new ChatLog({
        secretKey,
        clientName: validation.clientName,
        domain,
        message,
        response: aiResponse,
        metadata: {
          ipAddress,
          userAgent,
          responseTime,
          messageLength: message.length,
          responseLength: aiResponse.length,
        },
        sessionId: req.headers["x-session-id"] || `session-${Date.now()}`,
      })

      await chatLog.save()

      // Update key usage statistics
      const keyDoc = await SecretKey.findOne({ secretKey })
      if (keyDoc) {
        await keyDoc.incrementUsage(ipAddress, userAgent)
      }
    } catch (logError) {
      console.error("Failed to log conversation:", logError)
    }

    res.json({
      success: true,
      response: aiResponse,
      timestamp: new Date().toISOString(),
      client: validation.clientName,
      source: "External AI API via MERN Stack",
      responseTime: Date.now() - startTime,
    })
  } catch (error) {
    console.error("❌ Chat error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})
// Get chat statistics
router.get("/stats/:secretKey", async (req, res) => {
  try {
    const { secretKey } = req.params
    const { days = 30 } = req.query

    // Verify key exists
    const keyDoc = await SecretKey.findOne({ secretKey })
    if (!keyDoc) {
      return res.status(404).json({ error: "Secret key not found" })
    }

    const stats = await ChatLog.getStats(secretKey, Number.parseInt(days))

    res.json({
      success: true,
      secretKey,
      clientName: keyDoc.clientName,
      stats: stats[0] || {
        totalMessages: 0,
        uniqueDomainsCount: 0,
        avgResponseTime: 0,
        avgMessageLength: 0,
      },
    })
  } catch (error) {
    console.error("❌ Stats error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

module.exports = router
