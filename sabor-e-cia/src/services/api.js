const API_URL = String(import.meta.env.VITE_API_URL || 'https://sabor-e-cia-backend.vercel.app').replace(/\/$/, '')
    .trim()
    .replace(/\/$/, '')
const MERCADO_PAGO_HABILITADO = import.meta.env.VITE_MERCADO_PAGO_HABILITADO === 'true'

export { API_URL, MERCADO_PAGO_HABILITADO }
