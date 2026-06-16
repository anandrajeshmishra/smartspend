import { Router } from 'express'
import { getSummary, getCategoryBreakdown, getMonthly } from '../controllers/analyticsController.js'
import { protect } from '../middleware/auth.js'

const router = Router()
router.use(protect)
router.get('/summary',    getSummary)
router.get('/categories', getCategoryBreakdown)
router.get('/monthly',    getMonthly)
export default router
