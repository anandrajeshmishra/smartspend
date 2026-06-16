# SmartSpend 💸

A full-stack MERN expense tracking platform with authentication, analytics, and budget management.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Framer Motion
- **Backend**: Node.js, Express.js, MongoDB Atlas
- **Auth**: JWT + bcrypt

## Quick Start

### 1. Clone & install dependencies

```bash
# Frontend
cd client && npm install

# Backend
cd server && npm install
```

### 2. Configure environment

```bash
# In server/
cp .env.example .env
# Fill in: MONGODB_URI, JWT_SECRET, CLIENT_URL
```

### 3. Run locally

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Frontend → http://localhost:5173  
Backend  → http://localhost:5000

## Project Structure

```
smartspend/
├── client/          # React + Vite frontend
│   └── src/
│       ├── api/          # Axios client
│       ├── components/   # UI components
│       ├── context/      # Auth + Theme context
│       ├── pages/        # Route pages
│       ├── services/     # API service calls
│       ├── utils/        # Helpers, constants
│       └── validations/  # Zod schemas
│
└── server/          # Node.js + Express backend
    └── src/
        ├── config/       # DB connection
        ├── controllers/  # Route handlers
        ├── middleware/   # Auth guard, error handler
        ├── models/       # Mongoose schemas
        └── routes/       # Express routers
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Sign in |
| GET | /api/auth/profile | Get profile |
| GET | /api/transactions | List transactions |
| POST | /api/transactions | Create transaction |
| PUT | /api/transactions/:id | Update transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/analytics/summary | Income/expense totals |
| GET | /api/analytics/categories | Category breakdown |
| GET | /api/analytics/monthly | Monthly trend data |
| GET | /api/budgets | List budgets |
| POST | /api/budgets | Create budget |
| PUT | /api/budgets/:id | Update budget |

## Deployment

- **Frontend**: Vercel (set `VITE_API_URL` env var)
- **Backend**: Render or Railway (set all `.env` vars)
- **Database**: MongoDB Atlas

## Development Phases
- [x] Phase 1: Project scaffold & config
- [ ] Phase 2: Authentication (API + UI)
- [ ] Phase 3: Transactions CRUD
- [ ] Phase 4: Dashboard & charts
- [ ] Phase 5: Budget management
- [ ] Phase 6: Deployment
