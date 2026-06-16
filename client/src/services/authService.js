import axiosClient from '../api/axiosClient'

export const authService = {
  register:   (data)  => axiosClient.post('/auth/register', data).then(r => r.data),
  login:      (data)  => axiosClient.post('/auth/login', data).then(r => r.data),
  getProfile: ()      => axiosClient.get('/auth/profile').then(r => r.data),
}
