# 🌍 GlobalNews Hub

A modern, full-stack news aggregation platform with real-time news, continent-based filtering, AI summarization, and social sharing.

![GlobalNews Hub](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-20-green)

---

## ✨ Features

- 🌐 **Continent-based news filtering** (Asia, Europe, Americas, Africa, Australia)
- 🏷️ **Category tags**: Finance, Sports, Entertainment, Defence, Polity, Health, Environment
- 🤖 **AI-powered summarization** via Claude API
- 📤 **Social sharing**: WhatsApp, Twitter/X, Copy Link + share count tracking
- 🔖 **Bookmarks** for logged-in users
- 🌙 **Dark/Light mode**
- 🔍 **Search & multi-filter**
- ♾️ **Infinite scroll with lazy-loaded images**
- 💾 **Backend**: Node.js + Express + SQLite (zero-config)
- 🚀 **Deploy-ready** for Vercel (frontend) + Railway/Render (backend)

---

## 📁 Project Structure

```
globalnews-hub/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── backend/           # Express API
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── middleware/
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- A [NewsAPI](https://newsapi.org) key (free tier works)
- (Optional) Anthropic API key for AI summaries

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/globalnews-hub.git
cd globalnews-hub

# Install backend
cd backend && npm install

# Install frontend
cd ../frontend && npm install
```

### 2. Configure Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
NEWS_API_KEY=your_newsapi_key_here
ANTHROPIC_API_KEY=your_anthropic_key_here   # optional, for AI summaries
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=GlobalNews Hub
```

### 3. Run Locally

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

Visit `http://localhost:5173`

---

## 🌐 Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
# Push to GitHub, import repo in vercel.com
# Set VITE_API_URL to your deployed backend URL
```

### Backend → Railway / Render

1. Push to GitHub
2. Create new project on [railway.app](https://railway.app) or [render.com](https://render.com)
3. Set all environment variables from `backend/.env.example`
4. Deploy — Railway auto-detects Node.js

### GitHub Pages (Frontend Only)

```bash
cd frontend
npm run build
# Enable GitHub Pages from /dist folder or use gh-pages package
```

---

## 🔑 API Keys Setup

### NewsAPI (Required)
1. Go to [newsapi.org](https://newsapi.org)
2. Sign up for free
3. Copy your API key to `NEWS_API_KEY`

### Anthropic (Optional - for AI summaries)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Copy to `ANTHROPIC_API_KEY`
- If not set, the app uses extractive summarization (still works great!)

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/news` | Fetch news (query, continent, category params) |
| POST | `/api/share` | Track share event |
| GET | `/api/share/:articleId` | Get share count |
| POST | `/api/users/register` | Register user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users/bookmarks` | Get bookmarks (auth required) |
| POST | `/api/users/bookmarks` | Add bookmark (auth required) |
| DELETE | `/api/users/bookmarks/:id` | Remove bookmark (auth required) |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS |
| State | Context API + useReducer |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Auth | JWT |
| News Source | NewsAPI.org |
| AI Summaries | Anthropic Claude API |
| Deployment | Vercel + Railway |

---

## 📜 License

MIT — free to use, modify, and deploy.
