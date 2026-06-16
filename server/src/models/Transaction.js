import mongoose from 'mongoose'

const transactionSchema = new mongoose.Schema({
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:          { type: String, enum: ['income', 'expense'], required: true },
  amount:        { type: Number, required: true, min: 0 },
  category:      { type: String, required: true },
  description:   { type: String, trim: true, default: '' },
  date:          { type: Date, required: true },
  paymentMethod: { type: String, default: 'Cash' },
}, { timestamps: true })

transactionSchema.index({ userId: 1, date: -1 })

export default mongoose.model('Transaction', transactionSchema)
