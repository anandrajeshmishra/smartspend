import { format, parseISO } from 'date-fns'

export function formatCurrency(amount, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(amount)
}

export function formatDate(date, fmt = 'dd MMM yyyy') {
  return format(typeof date === 'string' ? parseISO(date) : date, fmt)
}

export function formatPercent(value, total) {
  if (!total) return '0%'
  return `${((value / total) * 100).toFixed(1)}%`
}
