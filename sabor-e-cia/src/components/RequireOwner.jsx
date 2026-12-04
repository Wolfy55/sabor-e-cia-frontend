import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useOwnerAuth } from '../context/OwnerAuthContext'

function RequireOwner() {
    const { owner, loading } = useOwnerAuth()
    const location = useLocation()

    if (loading) return <p role='status'>Verificando acesso...</p>
    if (!owner) return <Navigate to='/admin/login' replace state={{ from: location }} />
    return <Outlet />
}

export { RequireOwner }
