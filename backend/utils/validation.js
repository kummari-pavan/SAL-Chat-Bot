const SecretKey = require("../models/SecretKey")

async function validateSecretKey(secretKey, origin) {
  try {
    // Find active key in MongoDB
    const keyData = await SecretKey.findActiveKey(secretKey)

    if (!keyData) {
      return { valid: false, reason: "Invalid or inactive secret key" }
    }

    // Extract domain from origin
    let domain = ""
    if (origin) {
      try {
        const url = new URL(origin)
        domain = url.host
      } catch (e) {
        domain = origin.replace(/^https?:\/\//, "").split("/")[0]
      }
    }

    console.log("🔍 Checking domain:", domain)
    console.log("🔍 Allowed domains:", keyData.allowedDomains)

    // Check if domain is allowed
    const isDomainAllowed = keyData.allowedDomains.some((allowedDomain) => {
      if (domain === allowedDomain) return true
      if (allowedDomain.startsWith("*.")) {
        const baseDomain = allowedDomain.substring(2)
        return domain.endsWith("." + baseDomain) || domain === baseDomain
      }
      return false
    })

    if (!isDomainAllowed) {
      return {
        valid: false,
        reason: `Domain '${domain}' not allowed for this key. Allowed domains: ${keyData.allowedDomains.join(", ")}`,
      }
    }

    return {
      valid: true,
      clientName: keyData.clientName,
      keyData: keyData,
    }
  } catch (error) {
    console.error("❌ MongoDB validation error:", error)
    return { valid: false, reason: "Database error during validation" }
  }
}

module.exports = { validateSecretKey }
