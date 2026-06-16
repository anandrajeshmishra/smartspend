import Budget from '../models/Budget.js'

export async function getBudgets(req, res, next) {
  try {
    const budgets = await Budget.find({ userId: req.user._id }).sort('-year -month')
    res.json(budgets)
  } catch (err) { next(err) }
}

export async function createBudget(req, res, next) {
  try {
    const budget = await Budget.create({ ...req.body, userId: req.user._id })
    res.status(201).json(budget)
  } catch (err) { next(err) }
}

export async function updateBudget(req, res, next) {
  try {
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    )
    if (!budget) return res.status(404).json({ message: 'Budget not found' })
    res.json(budget)
  } catch (err) { next(err) }
}
