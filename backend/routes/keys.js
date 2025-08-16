const express = require("express")
const SecretKey = require("../models/SecretKey")
const ChatLog = require("../models/ChatLog")

const router = express.Router()

// Get all keys with statistics
router.get("/", async (req, res) => {
  try {
    const keys = await SecretKey.find().sort({ createdAt: -1 }).select("-__v").lean()

    // Add statistics for each key
    const keysWithStats = await Promise.all(
      keys.map(async (key) => {
        const recentChats = await ChatLog.countDocuments({
          secretKey: key.secretKey,
          createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }, // Last 7 days
        })

        return {
          ...key,
          recentActivity: recentChats,
        }
      }),
    )

    res.json({
      success: true,
      keys: keysWithStats,
      total: keys.length,
    })
  } catch (error) {
    console.error("❌ Database error:", error)
    res.status(500).json({ error: "Database error" })
  }
})

// Create new key
// router.post("/", async (req, res) => {
//   try {
//     const { clientName, domains } = req.body

//     if (!clientName || !domains || !Array.isArray(domains) || domains.length === 0) {
//       return res.status(400).json({
//         error: "Missing clientName or domains array",
//       })
//     }

//     // Validate domains
//     const validDomains = domains.filter((domain) => domain && domain.trim())
//     if (validDomains.length === 0) {
//       return res.status(400).json({
//         error: "At least one valid domain is required",
//       })
//     }

//     // Generate unique secret key
//     const secretKey = `${clientName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`

//     // Create new key document
//     const newKey = new SecretKey({
//       secretKey,
//       clientName: clientName.trim(),
//       allowedDomains: validDomains.map((d) => d.trim()),
//       active: true,
//     })

//     await newKey.save()

//     const embedCode = `<!-- Add this to ${clientName}'s website -->
// <script>
//   window.AIChatbotConfig = {
//     secretKey: '${secretKey}',
//     theme: 'light',
//     position: 'bottom-right',
//     primaryColor: '#667eea',
//     title: 'AI Assistant'
//   };
// </script>
// <script src="http://localhost:5000/widget.js"></script>`

//     res.status(201).json({
//       success: true,
//       secretKey,
//       clientName,
//       allowedDomains: validDomains,
//       embedCode,
//       createdAt: newKey.createdAt,
//     })
//   } catch (error) {
//     if (error.code === 11000) {
//       // Duplicate key error
//       return res.status(400).json({ error: "Secret key already exists" })
//     }
//     console.error("❌ Database error:", error)
//     res.status(500).json({ error: "Database error" })
//   }
// })

// Create new key
router.post("/", async (req, res) => {
  try {
    const { clientName, domains } = req.body

    if (!clientName || !domains || !Array.isArray(domains) || domains.length === 0) {
      return res.status(400).json({
        error: "Missing clientName or domains array",
      })
    }

    // Clean domains - remove protocols and trailing slashes
    const validDomains = domains
      .filter((domain) => domain && domain.trim())
      .map((domain) => domain.trim().replace(/^https?:\/\//, '').replace(/\/$/, ''))

    if (validDomains.length === 0) {
      return res.status(400).json({
        error: "At least one valid domain is required",
      })
    }

    // Generate unique secret key
    const secretKey = `${clientName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`

    // Create new key document
    const newKey = new SecretKey({
      secretKey,
      clientName: clientName.trim(),
      allowedDomains: validDomains,
      active: true,
    })

    await newKey.save()

    const embedCode = `<!-- Add this to ${clientName}'s website -->
<script>
  window.AIChatbotConfig = {
    secretKey: '${secretKey}',
    theme: 'light',
    position: 'bottom-right',
    primaryColor: '#667eea',
    title: 'AI Assistant'
  };
</script>
<script src="http://localhost:5000/widget.js"></script>`

    res.status(201).json({
      success: true,
      secretKey,
      clientName,
      allowedDomains: validDomains,
      embedCode,
      createdAt: newKey.createdAt,
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Secret key already exists" })
    }
    console.error("❌ Database error:", error)
    res.status(500).json({ error: "Database error" })
  }
})

// Update key status
router.patch("/:secretKey", async (req, res) => {
  try {
    const { secretKey } = req.params
    const { active, clientName, allowedDomains } = req.body

    const updateData = {}
    if (typeof active === "boolean") updateData.active = active
    if (clientName) updateData.clientName = clientName.trim()
    if (allowedDomains && Array.isArray(allowedDomains)) {
      updateData.allowedDomains = allowedDomains.filter((d) => d && d.trim()).map((d) => d.trim())
    }

    const updatedKey = await SecretKey.findOneAndUpdate({ secretKey }, updateData, {
      new: true,
      runValidators: true,
    })

    if (!updatedKey) {
      return res.status(404).json({ error: "Key not found" })
    }

    res.json({
      success: true,
      key: updatedKey,
    })
  } catch (error) {
    console.error("❌ Database error:", error)
    res.status(500).json({ error: "Database error" })
  }
})

// Delete key and associated chat logs
router.delete("/:secretKey", async (req, res) => {
  try {
    const { secretKey } = req.params

    // Delete the key
    const deletedKey = await SecretKey.findOneAndDelete({ secretKey })

    if (!deletedKey) {
      return res.status(404).json({ error: "Key not found" })
    }

    // Delete associated chat logs
    const deletedLogs = await ChatLog.deleteMany({ secretKey })

    res.json({
      success: true,
      message: `Key deleted successfully. ${deletedLogs.deletedCount} chat logs also removed.`,
    })
  } catch (error) {
    console.error("❌ Database error:", error)
    res.status(500).json({ error: "Database error" })
  }
})

// Get key details with chat history
router.get("/:secretKey", async (req, res) => {
  try {
    const { secretKey } = req.params
    const { limit = 50, page = 1 } = req.query

    const key = await SecretKey.findOne({ secretKey })
    if (!key) {
      return res.status(404).json({ error: "Key not found" })
    }

    // Get recent chat logs
    const chatLogs = await ChatLog.find({ secretKey })
      .sort({ createdAt: -1 })
      .limit(Number.parseInt(limit))
      .skip((Number.parseInt(page) - 1) * Number.parseInt(limit))
      .select("-__v")

    const totalChats = await ChatLog.countDocuments({ secretKey })

    res.json({
      success: true,
      key,
      chatLogs,
      pagination: {
        total: totalChats,
        page: Number.parseInt(page),
        limit: Number.parseInt(limit),
        pages: Math.ceil(totalChats / Number.parseInt(limit)),
      },
    })
  } catch (error) {
    console.error("❌ Database error:", error)
    res.status(500).json({ error: "Database error" })
  }
})

module.exports = router
