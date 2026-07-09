# InvestAI — Investment Research Agent

A full-stack MERN application that lets users research companies, generate AI-powered investment reports, track stocks, manage watchlists, and save research — built for placement interviews with a clean, explainable architecture.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React (Vite), React Router, Tailwind CSS, React Query, Axios, Recharts, Framer Motion |
| Backend | Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt |
| AI | Google Gemini API (server-side only) |
| Stock Data | Finnhub API (server-side only) |

## Project Structure

```
investment-research-agent/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Route pages
│       ├── layouts/        # Layout wrappers
│       ├── context/        # Auth context
│       ├── services/       # Axios API layer
│       ├── hooks/          # Custom hooks
│       └── utils/          # Helpers & constants
├── server/                 # Express backend
│   ├── config/             # DB connection
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Auth & validation
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   └── services/           # Gemini & stock APIs
└── package.json            # Root scripts (concurrently)
```

## Features

- **Authentication** — Signup, login, logout, remember me, JWT cookies, protected routes
- **AI Research** — Gemini-generated reports with SWOT, risks, news, and recommendations
- **Stock Data** — Live quotes, charts (1D–5Y), market overview via Finnhub
- **Watchlist** — Add/remove companies, favorite toggle
- **Search History** — Track, delete, and clear searches
- **Saved Reports** — Auto-save research, download as PDF
- **User Preferences** — Dark/light mode, notifications, language
- **Dashboard** — Market overview, recent activity, trending companies

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- [Google Gemini API key](https://aistudio.google.com/apikey)
- [Finnhub API key](https://finnhub.io/register) (free tier)

### 1. Clone & Install

```bash
cd investment-research-agent
npm run install:all
```

### 2. Configure Environment

**Server** — copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/investment-research-agent
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_gemini_api_key
STOCK_API_KEY=your_finnhub_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Client** — copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Development Servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health check: http://localhost:5000/api/health

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login (supports rememberMe) |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |

### Research
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/research` | Generate AI research report |
| GET | `/api/research/:id` | Get report by ID |
| GET | `/api/research/history` | Recent research |
| DELETE | `/api/research/:id` | Delete report |

### Stocks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stocks/search?q=` | Search symbols |
| GET | `/api/stocks/:symbol` | Stock quote |
| GET | `/api/stocks/:symbol/chart?range=` | Chart data |
| GET | `/api/stocks/market/overview` | Market overview |

### Watchlist, History, Reports, Preferences
See route files in `server/routes/` for full CRUD endpoints.

## Architecture Highlights (For Interviews)

1. **Separation of concerns** — Routes → Controllers → Services → Models
2. **Security** — API keys stay on the server; JWT in httpOnly cookies; bcrypt password hashing
3. **Frontend data layer** — Single Axios instance with interceptors; React Query for caching
4. **Auth flow** — Context API + protected/public route wrappers
5. **Validation** — express-validator on backend, Zod + React Hook Form on frontend

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both client & server |
| `npm run install:all` | Install all dependencies |
| `npm run build` | Build frontend for production |
| `npm start` | Start production server |

## License

MIT
