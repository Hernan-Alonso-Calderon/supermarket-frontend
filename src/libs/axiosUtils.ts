import axios from 'axios'

export function isAxiosError(error: unknown): error is import('axios').AxiosError {
  return axios.isAxiosError(error) // ✅ Método oficial, sin any
}
