const mongoose = require("mongoose")

const connectDB = async () => {
  try {
    console.log("🔌 Connecting to MongoDB...")

    const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/chatbot", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`)

    // Seed demo data if no keys exist
    await seedDemoData()
  } catch (error) {
    console.error("❌ MongoDB connection error:", error)
    process.exit(1)
  }
}

// const seedDemoData = async () => {
//   try {
//     const SecretKey = require("../models/SecretKey")
//     const keyCount = await SecretKey.countDocuments()

//     if (keyCount === 0) {
//       console.log("📝 Seeding demo data...")

//       const demoKeys = [
//         {
//           secretKey: "demo-key-123",
//           clientName: "Demo Client",
//           allowedDomains: ["localhost:3000", "localhost:3001", "127.0.0.1:3000"],
//           active: true,
//         },
//         {
//           secretKey: "client-abc-456",
//           clientName: "Acme Corp",
//           allowedDomains: ["acme.com", "www.acme.com"],
//           active: true,
//         },
//         {
//           secretKey: "test-key-789",
//           clientName: "Test Company",
//           allowedDomains: ["testsite.com", "www.testsite.com"],
//           active: true,
//         },
//       ]

//       await SecretKey.insertMany(demoKeys)
//       console.log("✅ Demo data seeded successfully")
//     }
//   } catch (error) {
//     console.error("❌ Error seeding demo data:", error)
//   }
// }

const seedDemoData = async () => {
  try {
    const SecretKey = require("../models/SecretKey")
    const keyCount = await SecretKey.countDocuments()

    if (keyCount === 0) {
      console.log("📝 Seeding demo data...")

      const demoKeys = [
        {
          secretKey: "demo-key-123",
          clientName: "Demo Client",
          allowedDomains: ["localhost:3000", "localhost:3001", "127.0.0.1:3000", "127.0.0.1:3001"],
          active: true,
        },
        {
          secretKey: "localhost-1755264554927-efcphv",
          clientName: "FastAPI Client",
          allowedDomains: ["localhost:3001", "127.0.0.1:3001"],
          active: true,
        },
        {
          secretKey: "client-abc-456",
          clientName: "Acme Corp",
          allowedDomains: ["acme.com", "www.acme.com"],
          active: true,
        },
        {
          secretKey: "test-key-789",
          clientName: "Test Company",
          allowedDomains: ["testsite.com", "www.testsite.com"],
          active: true,
        },
      ]

      await SecretKey.insertMany(demoKeys)
      console.log("✅ Demo data seeded successfully")
    }
  } catch (error) {
    console.error("❌ Error seeding demo data:", error)
  }
}

module.exports = { connectDB }
