import axiosClient from '../api/axiosClient'

export const analyticsService = {
  getSummary:    () => axiosClient.get('/analytics/summary').then(r => r.data),
  getCategories: () => axiosClient.get('/analytics/categories').then(r => r.data),
  getMonthly:    () => axiosClient.get('/analytics/monthly').then(r => r.data),
}
