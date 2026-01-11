import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
})

export const createJob = (data) => api.post('/jobs', data)
export const getJobs = (params = {}) => api.get('/jobs', { params })
export const getJobById = (id) => api.get(`/jobs/${id}`)
export const runJob = (id) => api.post(`/run-job/${id}`)