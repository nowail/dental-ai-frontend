import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          window.location.href = '/login'
        }
        
        const message = error.response?.data?.message || 'An error occurred'
        throw new Error(message)
      }
    )
  }

  setAuthToken(token) {
    if (token) {
      this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete this.client.defaults.headers.common['Authorization']
    }
  }

  // Auth endpoints
  async login(email, password) {
    return this.client.post('/auth/login', { email, password })
  }

  async register(name, email, password) {
    return this.client.post('/auth/register', { name, email, password })
  }

  async getProfile() {
    return this.client.get('/auth/profile')
  }

  // Patient endpoints
  async getPatients(page = 1, limit = 10, search = '') {
    return this.client.get('/patients', {
      params: { page, limit, search }
    })
  }

  async getPatient(id) {
    return this.client.get(`/patients/${id}`)
  }

  async createPatient(patientData) {
    return this.client.post('/patients', patientData)
  }

  async updatePatient(id, patientData) {
    return this.client.put(`/patients/${id}`, patientData)
  }

  async deletePatient(id) {
    return this.client.delete(`/patients/${id}`)
  }

  // Chat endpoints
  async getChatHistory(patientId) {
    return this.client.get(`/chat/${patientId}`)
  }

  async sendMessage(patientId, message) {
    return this.client.post('/chat', { patientId, message })
  }

  async deleteChatHistory(patientId) {
    return this.client.delete(`/chat/${patientId}`)
  }
}

const api = new ApiService()
export default api

