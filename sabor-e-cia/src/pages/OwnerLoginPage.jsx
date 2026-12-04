import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useOwnerAuth } from '../context/OwnerAuthContext'
import { Button } from '../components/Button'
import styles from '../styles/pages/OwnerLoginPage.module.css'

function OwnerLoginPage() {
    const { owner, login } = useOwnerAuth()
    const location = useLocation()
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    if (owner) return <Navigate to='/admin/produtos' replace />

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setSubmitting(true)
        try {
            await login(username, password)
            const destination = location.state?.from?.pathname || '/admin/produtos'
            navigate(destination, { replace: true })
        } catch (loginError) {
            setError(loginError.message || 'Não foi possível entrar. Confira seus dados.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <main className={styles.page}>
            <section className={styles.card} aria-labelledby='login-title'>
                <p className={styles.eyebrow}>Sabor e Cia</p>
                <h1 id='login-title' className={styles.title}>Acesso dos proprietários</h1>
                <p className={styles.description}>Entre com sua conta para gerenciar os produtos.</p>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <label className={styles.field}>
                        <span>Nome de usuário</span>
                        <input
                            type='text'
                            autoComplete='username'
                            required
                            minLength={3}
                            maxLength={32}
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                        />
                    </label>
                    <label className={styles.field}>
                        <span>Senha</span>
                        <input
                            type='password'
                            autoComplete='current-password'
                            required
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </label>
                    {error && <p className={styles.error} role='alert'>{error}</p>}
                    <Button type='submit' disabled={submitting}>
                        {submitting ? 'Entrando...' : 'Entrar'}
                    </Button>
                </form>
            </section>
        </main>
    )
}

export { OwnerLoginPage }
