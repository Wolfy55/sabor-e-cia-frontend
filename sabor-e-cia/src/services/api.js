const API_URL = String(import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000')
    .trim()
    .replace(/\/$/, '')

export { API_URL }
