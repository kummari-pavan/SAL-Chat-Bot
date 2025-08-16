const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")
const mongoose = require("mongoose")
const path = require("path")
require("dotenv").config()

const chatRoutes = require("./routes/chat")
const keyRoutes = require("./routes/keys")
const { connectDB } = require("./database/connection")

const app = express()
const PORT = process.env.PORT || 5000

// Connect to MongoDB
connectDB()

// Add this BEFORE your helmet middleware
app.get('/widget.js', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/javascript');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.sendFile(path.join(__dirname, '../frontend/public/widget.js'));
});

// Security middleware
app.use(helmet())
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? process.env.CORS_ORIGINS?.split(",") || []
        : ["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000"],
    credentials: true,
  }),
)


// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
})
app.use("/api/", limiter)

// Body parsing middleware
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/chat", chatRoutes)
app.use("/api/keys", keyRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    service: "MERN Chatbot API",
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
  })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err)
  res.status(500).json({
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? err.message : "Something went wrong",
  })
})

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Route not found" })
})

app.listen(PORT, () => {
  console.log(`🚀 MERN Server running on port ${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`)
  console.log(`🗄️ MongoDB Status: ${mongoose.connection.readyState === 1 ? "Connected" : "Connecting..."}`)
})
