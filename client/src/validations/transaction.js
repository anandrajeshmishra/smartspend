import { z } from 'zod'

export const transactionSchema = z.object({
  type:          z.enum(['income', 'expense']),
  amount:        z.number().positive('Amount must be positive'),
  category:      z.string().min(1, 'Category is required'),
  description:   z.string().optional(),
  date:          z.string().min(1, 'Date is required'),
  paymentMethod: z.string().optional(),
})
