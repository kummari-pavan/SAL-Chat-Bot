"use client"

import { useState, useEffect } from "react"
import { keysAPI, chatAPI } from "../services/api"
import "./AdminPanel.css"

const AdminPanel = () => {
  const [keys, setKeys] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Form state
  const [clientName, setClientName] = useState("")
  const [domains, setDomains] = useState("")
  const [generatedKey, setGeneratedKey] = useState(null)
  const [creating, setCreating] = useState(false)

  // Statistics state
  const [selectedKeyStats, setSelectedKeyStats] = useState({})
  const [loadingStats, setLoadingStats] = useState({})

  useEffect(() => {
    fetchKeys()
  }, [])

  const fetchKeys = async () => {
    try {
      setLoading(true)
      const response = await keysAPI.getAllKeys()
      setKeys(response.keys)
      setError("")
    } catch (err) {
      setError("Failed to fetch keys: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchKeyStats = async (secretKey) => {
    try {
      setLoadingStats((prev) => ({ ...prev, [secretKey]: true }))
      const response = await chatAPI.getStats(secretKey, 30)
      setSelectedKeyStats((prev) => ({ ...prev, [secretKey]: response.stats }))
    } catch (err) {
      console.error("Failed to fetch stats:", err)
    } finally {
      setLoadingStats((prev) => ({ ...prev, [secretKey]: false }))
    }
  }

  const handleCreateKey = async (e) => {
    e.preventDefault()

    if (!clientName.trim() || !domains.trim()) {
      setError("Please fill in both client name and domains")
      return
    }

    setCreating(true)
    try {
      const domainsArray = domains
        .split(",")
        .map((d) => d.trim())
        .filter((d) => d)

      if (domainsArray.length === 0) {
        setError("Please provide at least one valid domain")
        return
      }

      const response = await keysAPI.createKey(clientName.trim(), domainsArray)

      setGeneratedKey(response)
      setClientName("")
      setDomains("")
      setError("")

      // Refresh keys list
      await fetchKeys()
    } catch (err) {
      setError("Failed to create key: " + err.message)
    } finally {
      setCreating(false)
    }
  }

  const handleToggleKey = async (secretKey, currentStatus) => {
    try {
      await keysAPI.updateKeyStatus(secretKey, !currentStatus)
      await fetchKeys() // Refresh list
    } catch (err) {
      setError("Failed to update key: " + err.message)
    }
  }

  const handleDeleteKey = async (secretKey) => {
    if (!window.confirm("Are you sure you want to delete this key? This will also delete all associated chat logs.")) {
      return
    }

    try {
      await keysAPI.deleteKey(secretKey)
      await fetchKeys() // Refresh list

      // Remove from stats
      setSelectedKeyStats((prev) => {
        const newStats = { ...prev }
        delete newStats[secretKey]
        return newStats
      })
    } catch (err) {
      setError("Failed to delete key: " + err.message)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert("Copied to clipboard!")
  }

  if (loading) {
    return (
      <div className="admin-panel">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading MongoDB data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>🔐 MongoDB Admin Panel</h1>
        <p>Manage domain-restricted secret keys with MongoDB backend</p>
        <div className="tech-badge-container">
          <span className="tech-badge mongodb">🍃 MongoDB</span>
          <span className="tech-badge express">⚡ Express</span>
          <span className="tech-badge react">⚛️ React + Vite</span>
          <span className="tech-badge node">🟢 Node.js</span>
        </div>
      </div>

      {error && <div className="error-message">❌ {error}</div>}

      {/* Key Generator Form */}
      <div className="card">
        <h2>➕ Generate New Secret Key</h2>
        <form onSubmit={handleCreateKey} className="key-form">
          <div className="form-row">
            <div className="form-group">
              <label>Client Name</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Acme Corporation"
                required
              />
            </div>

            <div className="form-group">
              <label>Allowed Domains (comma-separated)</label>
              <input
                type="text"
                value={domains}
                onChange={(e) => setDomains(e.target.value)}
                placeholder="e.g., example.com, www.example.com, app.example.com"
                required
              />
              <small>Supports wildcards: *.example.com for all subdomains</small>
            </div>
          </div>

          <button type="submit" disabled={creating} className="btn btn-primary">
            {creating ? "Generating..." : "🔑 Generate Secret Key"}
          </button>
        </form>
      </div>

      {/* Generated Key Result */}
      {generatedKey && (
        <div className="card success-card">
          <h2>✅ New Key Generated Successfully</h2>
          <div className="generated-key-info">
            <div className="key-details-grid">
              <div className="detail-item">
                <strong>Client:</strong>
                <span>{generatedKey.clientName}</span>
              </div>
              <div className="detail-item">
                <strong>Created:</strong>
                <span>{new Date(generatedKey.createdAt).toLocaleString()}</span>
              </div>
            </div>

            <div className="detail-item full-width">
              <strong>Secret Key:</strong>
              <code className="secret-key">{generatedKey.secretKey}</code>
            </div>

            <div className="detail-item full-width">
              <strong>Allowed Domains:</strong>
              <div className="domains-list">
                {generatedKey.allowedDomains.map((domain, idx) => (
                  <span key={idx} className="domain-tag">
                    {domain}
                  </span>
                ))}
              </div>
            </div>

            <div className="embed-code-section">
              <div className="embed-header">
                <strong>Embed Code:</strong>
                <button onClick={() => copyToClipboard(generatedKey.embedCode)} className="btn btn-secondary btn-sm">
                  📋 Copy Code
                </button>
              </div>
              <pre className="embed-code">{generatedKey.embedCode}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Existing Keys */}
      <div className="card">
        <div className="keys-header">
          <h2>🔑 MongoDB Secret Keys ({keys.length})</h2>
          <button onClick={fetchKeys} className="btn btn-secondary btn-sm">
            🔄 Refresh
          </button>
        </div>

        {keys.length === 0 ? (
          <div className="no-keys">
            <p>No keys found in MongoDB. Create your first key above.</p>
          </div>
        ) : (
          <div className="keys-grid">
            {keys.map((key) => (
              <div key={key.secretKey} className="key-card">
                <div className="key-header">
                  <div className="key-info">
                    <h3>{key.clientName}</h3>
                    <code className="key-code">{key.secretKey}</code>
                  </div>
                  <div className="key-status">
                    <span className={`status-badge ${key.active ? "active" : "inactive"}`}>
                      {key.active ? "✅ Active" : "❌ Inactive"}
                    </span>
                  </div>
                </div>

                <div className="key-details">
                  <div className="domains-section">
                    <strong>Allowed Domains:</strong>
                    <div className="domains-list">
                      {key.allowedDomains.map((domain, idx) => (
                        <span key={idx} className="domain-tag">
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="key-stats-row">
                    <div className="stat-item">
                      <span className="stat-label">📊 Usage:</span>
                      <span className="stat-value">{key.usageCount || 0}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">📅 Created:</span>
                      <span className="stat-value">{new Date(key.createdAt).toLocaleDateString()}</span>
                    </div>
                    {key.lastUsed && (
                      <div className="stat-item">
                        <span className="stat-label">🕒 Last Used:</span>
                        <span className="stat-value">{new Date(key.lastUsed).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="stat-item">
                      <span className="stat-label">🔥 Recent (7d):</span>
                      <span className="stat-value">{key.recentActivity || 0}</span>
                    </div>
                  </div>

                  {/* Statistics Section */}
                  {selectedKeyStats[key.secretKey] && (
                    <div className="detailed-stats">
                      <h4>📈 30-Day Statistics</h4>
                      <div className="stats-grid">
                        <div className="stat-card">
                          <div className="stat-number">{selectedKeyStats[key.secretKey].totalMessages}</div>
                          <div className="stat-label">Total Messages</div>
                        </div>
                        <div className="stat-card">
                          <div className="stat-number">{selectedKeyStats[key.secretKey].uniqueDomainsCount}</div>
                          <div className="stat-label">Unique Domains</div>
                        </div>
                        <div className="stat-card">
                          <div className="stat-number">{selectedKeyStats[key.secretKey].avgResponseTime}ms</div>
                          <div className="stat-label">Avg Response Time</div>
                        </div>
                        <div className="stat-card">
                          <div className="stat-number">{selectedKeyStats[key.secretKey].avgMessageLength}</div>
                          <div className="stat-label">Avg Message Length</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="key-actions">
                    <button
                      onClick={() => handleToggleKey(key.secretKey, key.active)}
                      className={`btn btn-sm ${key.active ? "btn-warning" : "btn-success"}`}
                    >
                      {key.active ? "⏸️ Deactivate" : "▶️ Activate"}
                    </button>
                    <button
                      onClick={() => fetchKeyStats(key.secretKey)}
                      className="btn btn-secondary btn-sm"
                      disabled={loadingStats[key.secretKey]}
                    >
                      {loadingStats[key.secretKey] ? "⏳" : "📊"} Stats
                    </button>
                    <button onClick={() => handleDeleteKey(key.secretKey)} className="btn btn-danger btn-sm">
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MongoDB Info */}
      <div className="card info-card">
        <h2>🍃 MERN Stack with MongoDB Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🔒 Security & Validation</h3>
            <ul>
              <li>MongoDB document-based key storage</li>
              <li>Mongoose schema validation</li>
              <li>Indexed queries for fast lookups</li>
              <li>Atomic operations for consistency</li>
            </ul>
          </div>
          <div className="feature-card">
            <h3>📊 Analytics & Insights</h3>
            <ul>
              <li>Real-time usage statistics</li>
              <li>MongoDB aggregation pipelines</li>
              <li>Chat log analysis and reporting</li>
              <li>Performance metrics tracking</li>
            </ul>
          </div>
          <div className="feature-card">
            <h3>⚡ Performance & Scalability</h3>
            <ul>
              <li>Optimized MongoDB indexes</li>
              <li>Efficient document queries</li>
              <li>Horizontal scaling support</li>
              <li>Connection pooling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
