import mongoose from 'mongoose'

const budgetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  month:  { type: Number, required: true, min: 1, max: 12 },
  year:   { type: Number, required: true },
  limit:  { type: Number, required: true, min: 0 },
  spent:  { type: Number, default: 0 },
}, { timestamps: true })

budgetSchema.index({ userId: 1, month: 1, year: 1 }, { unique: true })

export default mongoose.model('Budget', budgetSchema)
