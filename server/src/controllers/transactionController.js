import Transaction from '../models/Transaction.js'

export async function getTransactions(req, res, next) {
  try {
    const { type, category, startDate, endDate, search, sort = '-date', page = 1, limit = 20 } = req.query
    const filter = { userId: req.user._id }

    if (type)      filter.type     = type
    if (category)  filter.category = category
    if (startDate || endDate) {
      filter.date = {}
      if (startDate) filter.date.$gte = new Date(startDate)
      if (endDate)   filter.date.$lte = new Date(endDate)
    }
    if (search) filter.description = { $regex: search, $options: 'i' }

    const [transactions, total] = await Promise.all([
      Transaction.find(filter).sort(sort).skip((page - 1) * limit).limit(Number(limit)),
      Transaction.countDocuments(filter),
    ])

    res.json({ transactions, total, page: Number(page), pages: Math.ceil(total / limit) })
  } catch (err) { next(err) }
}

export async function createTransaction(req, res, next) {
  try {
    const transaction = await Transaction.create({ ...req.body, userId: req.user._id })
    res.status(201).json(transaction)
  } catch (err) { next(err) }
}

export async function updateTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' })
    res.json(transaction)
  } catch (err) { next(err) }
}

export async function deleteTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' })
    res.json({ message: 'Deleted' })
  } catch (err) { next(err) }
}
