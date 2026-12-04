import { createContext, useContext, useEffect, useState } from 'react'
import { getOwnerProfile, loginOwner } from '../services/adminService'

const STORAGE_KEY = 'sabor-e-cia:owner-session'
const OwnerAuthContext = createContext(null)

function readSavedToken() {
    try {
        return sessionStorage.getItem(STORAGE_KEY)
    } catch {
        return null
    }
}

function OwnerAuthProvider({ children }) {
    const [token, setToken] = useState(readSavedToken)
    const [owner, setOwner] = useState(null)
    const [loading, setLoading] = useState(Boolean(readSavedToken()))

    useEffect(() => {
        let active = true

        if (!token) {
            setOwner(null)
            setLoading(false)
            return () => { active = false }
        }

        setLoading(true)
        getOwnerProfile(token)
            .then((profile) => {
                if (active) setOwner(profile)
            })
            .catch(() => {
                try {
                    sessionStorage.removeItem(STORAGE_KEY)
                } catch {
                    // A sessão em memória também será apagada abaixo.
                }
                if (active) {
                    setToken(null)
                    setOwner(null)
                }
            })
            .finally(() => {
                if (active) setLoading(false)
            })

        return () => { active = false }
    }, [token])

    async function login(username, password) {
        const session = await loginOwner(username, password)
        try {
            sessionStorage.setItem(STORAGE_KEY, session.access_token)
        } catch {
            // A sessão continua válida enquanto esta página estiver aberta.
        }
        setOwner(session.owner)
        setToken(session.access_token)
        return session.owner
    }

    function logout() {
        try {
            sessionStorage.removeItem(STORAGE_KEY)
        } catch {
            // A sessão em memória será apagada abaixo.
        }
        setOwner(null)
        setToken(null)
    }

    const value = { token, owner, loading, login, logout }
    return <OwnerAuthContext.Provider value={value}>{children}</OwnerAuthContext.Provider>
}

function useOwnerAuth() {
    const context = useContext(OwnerAuthContext)
    if (context === null) {
        throw new Error('useOwnerAuth precisa ser usado dentro de OwnerAuthProvider.')
    }
    return context
}

export { OwnerAuthProvider, useOwnerAuth }
