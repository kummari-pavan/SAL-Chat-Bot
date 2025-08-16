# Domain-Restricted Chatbot - MERN Stack (MongoDB)

A complete **MERN stack** application for managing domain-restricted chatbot widgets that can be embedded on any website. Built with **MongoDB**, Express.js, React.js, and Node.js.

## 🚀 Why MongoDB for MERN?

**MERN = MongoDB + Express + React + Node.js**

- **MongoDB**: NoSQL document database, perfect for JSON-like data
- **Scalability**: Horizontal scaling and flexible schema
- **Performance**: Fast queries with proper indexing
- **Developer Experience**: Native JSON support, no ORM complexity
- **Cloud Ready**: Easy deployment with MongoDB Atlas

## 🚀 Features

- **Domain Restriction**: Each secret key only works on specified domains
- **Easy Integration**: 2-line embed code for any website
- **Admin Panel**: Manage keys, clients, and view analytics
- **Real-time Chat**: Instant messaging with typing indicators
- **Usage Tracking**: Monitor key usage and client activity
- **Secure API**: Rate limiting and CORS protection
- **Responsive Design**: Works on desktop and mobile

## 📁 Project Structure

\`\`\`
chat-bot/
├── backend/                 # Express.js + MongoDB API
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoints
│   ├── database/           # MongoDB connection
│   ├── utils/              # Helper functions
│   └── server.js           # Main server
├── frontend/               # React.js client
│   ├── src/
│   │   ├── services/       # API calls (MongoDB operations)
│   │   ├── pages/          # React components
│   │   └── components/     # Reusable UI components
│   └── public/
│       └── widget.js       # Embeddable widget
└── package.json            # Root package.json
\`\`\`

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup Instructions

1. **Clone and Install**
\`\`\`bash
git clone <repository-url>
cd chat-bot
npm run install-all
\`\`\`

2. **MongoDB Setup**

**Option A: Local MongoDB**
\`\`\`bash
# Install MongoDB locally
# macOS: brew install mongodb-community
# Ubuntu: sudo apt install mongodb
# Windows: Download from mongodb.com

# Start MongoDB
mongod
\`\`\`

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create cluster
3. Get connection string
4. Update `.env` file

3. **Environment Setup**
\`\`\`bash
# Backend environment
cd backend
cp .env.example .env
# Edit .env with your settings
\`\`\`

4. **Start Development**
\`\`\`bash
# From root directory
npm run dev

# Or start individually:
# Backend: npm run server
# Frontend: npm run client
\`\`\`

## 🌐 Usage

### For Developers (Service Providers)

1. **Start the Application**
   - Backend runs on `http://localhost:5000`
   - Frontend runs on `http://localhost:3000`

2. **Generate Client Keys**
   - Visit `/admin` to create new secret keys
   - Specify client name and allowed domains
   - Copy the generated embed code

3. **Provide to Clients**
   - Share the embed code with your clients
   - Keys only work on specified domains

### For Clients (Website Owners)

Simply add this code to your website:

\`\`\`html
<script>
  window.AIChatbotConfig = {
    secretKey: 'your-unique-key',
    theme: 'light',
    position: 'bottom-right',
    primaryColor: '#667eea',
    title: 'AI Assistant'
  };
</script>
<script src="https://your-domain.com/widget.js"></script>
\`\`\`

## 🔧 API Endpoints

### Chat API
- `POST /api/chat` - Send message (validates domain)
- `GET /api/chat/stats/:key` - Get usage statistics

### Keys Management
- `GET /api/keys` - List all keys with stats
- `POST /api/keys` - Create new key
- `PATCH /api/keys/:key` - Update key
- `DELETE /api/keys/:key` - Delete key + logs
- `GET /api/keys/:key` - Get key details + chat history

### Health Check
- `GET /api/health` - Service + MongoDB status

## 🗄️ MongoDB Schema Design

### SecretKey Collection
\`\`\`javascript
{
  _id: ObjectId,
  secretKey: String (unique, indexed),
  clientName: String,
  allowedDomains: [String],
  active: Boolean (indexed),
  usageCount: Number,
  lastUsed: Date,
  metadata: {
    ipAddresses: [String],
    userAgents: [String]
  },
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

### ChatLog Collection
\`\`\`javascript
{
  _id: ObjectId,
  secretKey: String (indexed),
  clientName: String,
  domain: String,
  message: String,
  response: String,
  metadata: {
    ipAddress: String,
    userAgent: String,
    responseTime: Number,
    messageLength: Number,
    responseLength: Number
  },
  sessionId: String (indexed),
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

## 🔒 Security Features

- **Domain Validation**: MongoDB queries for authorized domains
- **Rate Limiting**: Express middleware protection
- **Input Validation**: Mongoose schema validation
- **Indexed Queries**: Fast MongoDB lookups
- **CORS Protection**: Configurable origins

## 📊 MongoDB Advantages

### Performance
- **Indexes**: Fast key lookups and domain validation
- **Aggregation**: Real-time analytics pipelines
- **Horizontal Scaling**: Sharding support

### Flexibility
- **Schema Evolution**: Add fields without migrations
- **JSON Native**: Perfect for JavaScript applications
- **Rich Queries**: Complex filtering and sorting

### Developer Experience
- **Mongoose ODM**: Type safety and validation
- **Atlas Cloud**: Managed hosting and monitoring
- **Compass GUI**: Visual database management

## 🚀 Deployment

### Backend (MongoDB + Express)
\`\`\`bash
# Build and deploy
npm run build
# Set production environment variables
export MONGODB_URI="mongodb+srv://..."
export NODE_ENV="production"
# Deploy to Heroku, AWS, etc.
\`\`\`

### Frontend (React)
\`\`\`bash
cd frontend
npm run build
# Deploy to Netlify, Vercel, etc.
\`\`\`

### MongoDB Atlas Setup
1. Create cluster
2. Configure network access
3. Create database user
4. Get connection string
5. Update production environment

## 📈 Monitoring & Analytics

### MongoDB Compass
- Visual query builder
- Index performance analysis
- Real-time metrics

### Application Metrics
- Key usage statistics
- Response time tracking
- Domain activity monitoring
- Chat log analysis

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Test with MongoDB
4. Submit pull request

## 📄 Environment Variables

\`\`\`env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/chatbot
# or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/chatbot

# Server
PORT=5000
NODE_ENV=development

# Security
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
JWT_SECRET=your-secret-key
\`\`\`

## 🆘 Troubleshooting

### MongoDB Connection Issues
\`\`\`bash
# Check MongoDB status
mongod --version
# Test connection
mongo mongodb://localhost:27017/chatbot
\`\`\`

### Common Errors
- **Connection refused**: Start MongoDB service
- **Authentication failed**: Check credentials
- **Network timeout**: Configure firewall/network

---

**This is a production-ready MERN stack chatbot with proper MongoDB integration!** 🍃⚡

The MongoDB implementation provides better scalability, performance, and developer experience compared to SQL databases for this use case.
