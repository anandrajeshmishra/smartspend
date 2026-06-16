import Transaction from '../models/Transaction.js'

export async function getSummary(req, res, next) {
  try {
    const userId = req.user._id
    const [income, expense] = await Promise.all([
      Transaction.aggregate([
        { $match: { userId, type: 'income' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Transaction.aggregate([
        { $match: { userId, type: 'expense' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
    ])
    const totalIncome  = income[0]?.total  || 0
    const totalExpense = expense[0]?.total || 0
    res.json({ totalIncome, totalExpense, balance: totalIncome - totalExpense })
  } catch (err) { next(err) }
}

export async function getCategoryBreakdown(req, res, next) {
  try {
    const data = await Transaction.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: { type: '$type', category: '$category' }, total: { $sum: '$amount' } } },
      { $sort: { total: -1 } },
    ])
    res.json(data)
  } catch (err) { next(err) }
}

export async function getMonthly(req, res, next) {
  try {
    const data = await Transaction.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' }, type: '$type' },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ])
    res.json(data)
  } catch (err) { next(err) }
}
