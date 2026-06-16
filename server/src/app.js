import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import 'dotenv/config'

import authRoutes        from './routes/auth.js'
import transactionRoutes from './routes/transactions.js'
import analyticsRoutes   from './routes/analytics.js'
import budgetRoutes      from './routes/budgets.js'
import { errorHandler }  from './middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

app.use('/api/auth',         authRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/analytics',    analyticsRoutes)
app.use('/api/budgets',      budgetRoutes)

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

app.use(errorHandler)

export default app
