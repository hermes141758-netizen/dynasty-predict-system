import axios from 'axios'

const request = axios.create({
  baseURL: 'http://127.0.0.1:5000/api',
  timeout: 10000,
})

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error?.response?.data || { message: '请求失败' })
)

export default request
