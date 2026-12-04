const API_URL = String(import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000')
    .trim()
    .replace(/\/$/, '')
const MERCADO_PAGO_HABILITADO = import.meta.env.VITE_MERCADO_PAGO_HABILITADO === 'true'

export { API_URL, MERCADO_PAGO_HABILITADO }
