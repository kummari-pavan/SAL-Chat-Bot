const Database = require("better-sqlite3")
const path = require("path")

const dbPath = path.join(__dirname, "../chatbot.db")
const db = new Database(dbPath)

function initDatabase() {
  console.log("🗄️ Initializing database...")

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS secret_keys (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      secret_key TEXT UNIQUE NOT NULL,
      client_name TEXT NOT NULL,
      allowed_domains TEXT NOT NULL,
      active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      usage_count INTEGER DEFAULT 0,
      last_used DATETIME
    );

    CREATE TABLE IF NOT EXISTS chat_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      secret_key TEXT NOT NULL,
      domain TEXT NOT NULL,
      message TEXT NOT NULL,
      response TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (secret_key) REFERENCES secret_keys (secret_key)
    );
  `)

  // Insert demo data if no keys exist
  const keyCount = db.prepare("SELECT COUNT(*) as count FROM secret_keys").get()

  if (keyCount.count === 0) {
    console.log("📝 Inserting demo data...")

    const insertKey = db.prepare(`
      INSERT INTO secret_keys (secret_key, client_name, allowed_domains)
      VALUES (?, ?, ?)
    `)

    insertKey.run("demo-key-123", "Demo Client", JSON.stringify(["localhost:3000", "localhost:3001", "127.0.0.1:3000"]))
    insertKey.run("client-abc-456", "Acme Corp", JSON.stringify(["acme.com", "www.acme.com"]))
    insertKey.run("test-key-789", "Test Company", JSON.stringify(["testsite.com", "www.testsite.com"]))
  }

  console.log("✅ Database initialized successfully")
}

module.exports = { db, initDatabase }
