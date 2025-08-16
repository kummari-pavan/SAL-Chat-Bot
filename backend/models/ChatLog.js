const mongoose = require("mongoose")

const chatLogSchema = new mongoose.Schema(
  {
    secretKey: {
      type: String,
      required: true,
      index: true,
    },
    clientName: {
      type: String,
      required: true,
    },
    domain: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    response: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    metadata: {
      ipAddress: String,
      userAgent: String,
      responseTime: Number, // in milliseconds
      messageLength: Number,
      responseLength: Number,
    },
    sessionId: {
      type: String,
      index: true,
    },
  },
  {
    timestamps: true,
  },
)

// Indexes for efficient queries
chatLogSchema.index({ secretKey: 1, createdAt: -1 })
chatLogSchema.index({ domain: 1, createdAt: -1 })
chatLogSchema.index({ createdAt: -1 })
chatLogSchema.index({ sessionId: 1 })

// Static method to get chat statistics
chatLogSchema.statics.getStats = function (secretKey, days = 30) {
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)

  return this.aggregate([
    {
      $match: {
        secretKey: secretKey,
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: null,
        totalMessages: { $sum: 1 },
        uniqueDomains: { $addToSet: "$domain" },
        avgResponseTime: { $avg: "$metadata.responseTime" },
        avgMessageLength: { $avg: "$metadata.messageLength" },
      },
    },
    {
      $project: {
        _id: 0,
        totalMessages: 1,
        uniqueDomainsCount: { $size: "$uniqueDomains" },
        avgResponseTime: { $round: ["$avgResponseTime", 2] },
        avgMessageLength: { $round: ["$avgMessageLength", 2] },
      },
    },
  ])
}

// Virtual for formatted timestamp
chatLogSchema.virtual("formattedTimestamp").get(function () {
  return this.createdAt.toLocaleString()
})

chatLogSchema.set("toJSON", { virtuals: true })

module.exports = mongoose.model("ChatLog", chatLogSchema)
