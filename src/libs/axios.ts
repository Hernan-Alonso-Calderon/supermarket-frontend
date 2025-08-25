import axios from 'axios'
import type { IResponseAuthToken } from '@/types/authentication'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // URL base
  timeout: 9000, // Timeout después de 9 segundos
  headers: {
    'Content-Type': 'application/json',
    // Aquí puedes añadir headers comunes como tokens de auth
  },
})

api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config

    // Si es error 401 y no es una solicitud de refresh
    if (
      error.response?.status === 401 &&
      !originalRequest.url.includes('/login') &&
      !originalRequest.url.includes('/refresh') &&
      localStorage.getItem('auth_token') &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true // Marcamos para evitar loops

      try {
        // Intentamos refrescar el token
        const res: IResponseAuthToken = await api.post('/refresh')
        const { token } = res

        localStorage.setItem('auth_token', token)

        // Reintentamos la solicitud original con el nuevo token
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        return api(originalRequest)
      } catch (refreshError) {
        // Si falla el refresh, limpiamos y redirigimos
        localStorage.removeItem('auth_token')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  },
)

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
