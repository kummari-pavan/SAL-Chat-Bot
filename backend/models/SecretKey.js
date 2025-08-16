const mongoose = require("mongoose")

const secretKeySchema = new mongoose.Schema(
  {
    secretKey: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    clientName: {
      type: String,
      required: true,
      trim: true,
    },
    allowedDomains: {
      type: [String],
      required: true,
      validate: {
        validator: (domains) => domains && domains.length > 0,
        message: "At least one domain is required",
      },
    },
    active: {
      type: Boolean,
      default: true,
      index: true,
    },
    usageCount: {
      type: Number,
      default: 0,
    },
    lastUsed: {
      type: Date,
    },
    metadata: {
      ipAddresses: [String],
      userAgents: [String],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  },
)

// Index for efficient queries
secretKeySchema.index({ secretKey: 1, active: 1 })
secretKeySchema.index({ clientName: 1 })
secretKeySchema.index({ createdAt: -1 })

// Instance method to increment usage
secretKeySchema.methods.incrementUsage = function (ipAddress, userAgent) {
  this.usageCount += 1
  this.lastUsed = new Date()

  // Track unique IPs and user agents
  if (ipAddress && !this.metadata.ipAddresses.includes(ipAddress)) {
    this.metadata.ipAddresses.push(ipAddress)
  }
  if (userAgent && !this.metadata.userAgents.includes(userAgent)) {
    this.metadata.userAgents.push(userAgent)
  }

  return this.save()
}

// Static method to find active key
secretKeySchema.statics.findActiveKey = function (secretKey) {
  return this.findOne({ secretKey, active: true })
}

// Virtual for formatted creation date
secretKeySchema.virtual("formattedCreatedAt").get(function () {
  return this.createdAt.toLocaleDateString()
})

// Ensure virtual fields are serialized
secretKeySchema.set("toJSON", { virtuals: true })

module.exports = mongoose.model("SecretKey", secretKeySchema)
