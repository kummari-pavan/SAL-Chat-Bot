# Domain-Restricted Chatbot - MERN Stack

A complete **MERN stack** application for managing domain-restricted chatbot widgets that can be embedded on any website. Built with **MongoDB**, Express.js, React.js, and Node.js with external AI API integration.

## Project Overview

This project provides a **white-label chatbot solution** that allows you to:

- Generate domain-restricted secret keys for clients
- Embed chatbots on any website with just 2 lines of code
- Manage clients and monitor usage through an admin panel
- Integrate with external AI APIs for intelligent responses
- Track analytics and chat logs in MongoDB


## ️ Architecture

```plaintext
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Website │    │   MERN Backend  │    │  External AI    │
│  (Any Domain)    │◄──►│   MongoDB +     │◄──►│     API         │
│                  │    │   Express.js    │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         │              ┌─────────────────┐
         └─────────────►│  React Admin    │
                        │     Panel       │
                        └─────────────────┘
```

## Project Structure

```plaintext
chat-bot/
├── backend/                 # Express.js + MongoDB API
│   ├── models/             # Mongoose schemas
│   │   ├── SecretKey.js    # Secret key model
│   │   └── ChatLog.js      # Chat log model
│   ├── routes/             # API endpoints
│   │   ├── chat.js         # Chat API with external AI integration
│   │   └── keys.js         # Key management API
│   ├── database/           # MongoDB connection
│   ├── utils/              # Helper functions
│   ├── server.js           # Main Express server
│   └── .env                # Environment variables
├── frontend/               # React.js client (Vite)
│   ├── src/
│   │   ├── services/       # API calls
│   │   ├── pages/          # React components
│   │   └── components/     # Reusable UI components
│   └── public/
│       └── widget.js       # Embeddable chatbot widget
├── package.json            # Root package.json
└── README.md              # This file
```

## ️ Tech Stack

- **Frontend**: React.js + Vite, Axios, CSS3
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Local or Atlas)
- **Widget**: Vanilla JavaScript (embeddable)
- **AI Integration**: External API via HTTP requests
- **Security**: CORS, Helmet, Rate limiting, Domain validation


## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local installation or Atlas account) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)
- **npm** or **yarn** package manager


## Installation & Setup

### 1. Clone the Repository

```shellscript
git clone <repository-url>
cd chat-bot
```

### 2. Install Dependencies

```shellscript
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root directory
cd ..
```

### 3. MongoDB Setup

#### Option A: Local MongoDB

```shellscript
# Install MongoDB locally
# macOS: brew install mongodb-community
# Ubuntu: sudo apt install mongodb
# Windows: Download from mongodb.com

# Start MongoDB service
mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Create account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `.env` file with your connection string


### 4. Environment Configuration

```shellscript
# Backend environment setup
cd backend
cp .env.example .env
```

Edit `backend/.env` with your settings:

```plaintext
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/chatbot
# For Atlas: mongodb+srv://username:password@cluster.mongodb.net/chatbot

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Origins
CORS_ORIGINS=http://localhost:3000,http://localhost:3001

# External AI API (Update with your API endpoint)
AI_API_URL=https://your-ai-api-endpoint.com/query
```

### 5. Frontend Environment (Optional)

```shellscript
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:

```plaintext
VITE_API_URL=http://localhost:5000/api
```

## ‍️ Running the Application

### Development Mode

#### Option 1: Run All Services Together

```shellscript
# From root directory
npm run dev
```

#### Option 2: Run Services Individually

**Terminal 1 - Backend:**

```shellscript
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**

```shellscript
cd frontend
npm run dev
# Frontend runs on http://localhost:3000
```

### Production Mode

```shellscript
# Build frontend
cd frontend
npm run build

# Start backend in production
cd ../backend
npm start
```

## Application URLs

- **Admin Panel**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Demo Page**: [http://localhost:3000/demo](http://localhost:3000/demo)
- **Test Integration**: [http://localhost:3000/test](http://localhost:3000/test)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
- **Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)
- **Widget File**: [http://localhost:5000/widget.js](http://localhost:5000/widget.js)


## Usage Guide

### For Developers (Service Providers)

1. **Start the Application**