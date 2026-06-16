import axiosClient from '../api/axiosClient'

export const budgetService = {
  getAll:  ()       => axiosClient.get('/budgets').then(r => r.data),
  create:  (data)   => axiosClient.post('/budgets', data).then(r => r.data),
  update:  (id, data) => axiosClient.put(`/budgets/${id}`, data).then(r => r.data),
}
