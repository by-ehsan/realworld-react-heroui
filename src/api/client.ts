import axios from 'axios'
import { API_ROUTES } from './api_routes'

export const axiosClient = axios.create({
  baseURL: API_ROUTES.main,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
})
