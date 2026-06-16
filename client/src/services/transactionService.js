import axiosClient from '../api/axiosClient'

export const transactionService = {
  getAll:   (params) => axiosClient.get('/transactions', { params }).then(r => r.data),
  create:   (data)   => axiosClient.post('/transactions', data).then(r => r.data),
  update:   (id, data) => axiosClient.put(`/transactions/${id}`, data).then(r => r.data),
  remove:   (id)     => axiosClient.delete(`/transactions/${id}`).then(r => r.data),
}
