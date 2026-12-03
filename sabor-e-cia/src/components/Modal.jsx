import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react' 
import { createPortal } from 'react-dom'
import styles from '../styles/components/Modal.module.css'

function Modal({ open, onClose, title, size = 'md', children }){
        const titleId = useId()
        const dialogRef = useRef(null)
        const previouslyFocusedRef = useRef(null)
        // Guarda a versão mais recente do onClose. Assim o efeito de baixo não precisa
        // depender dele: uma função inline no pai muda a cada render e faria o efeito rodar
        // de novo, devolvendo o foco para o diálogo a cada letra digitada nos campos.
        const onCloseRef = useRef(onClose)
        useEffect(() => {
            onCloseRef.current = onClose
        })
        useEffect(() => {
            if(!open) return
            previouslyFocusedRef.current = document.activeElement
            dialogRef.current?.focus()
            const overflowAnterior = document.body.style.overflow
            document.body.style.overflow = 'hidden'
            function whileTyping(event){
                if(event.key === "Escape") onCloseRef.current()
                if(event.key === "Tab") manterFocoDentro(event)
            }
            // Trava de foco: o Tab dá a volta dentro do diálogo em vez de sair para a página de trás
            function manterFocoDentro(event){
                const dialogo = dialogRef.current
                if(!dialogo) return
                const focaveis = dialogo.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
                if(focaveis.length === 0) return
                const primeiro = focaveis[0]
                const ultimo = focaveis[focaveis.length - 1]
                const atual = document.activeElement
                const dentro = dialogo.contains(atual)
                if(event.shiftKey && (atual === primeiro || atual === dialogo || !dentro)){
                    event.preventDefault()
                    ultimo.focus()
                } else if(!event.shiftKey && (atual === ultimo || !dentro)){
                    event.preventDefault()
                    primeiro.focus()
                }
            }
            document.addEventListener('keydown', whileTyping)
            return () => {
                document.removeEventListener('keydown', whileTyping)
                document.body.style.overflow = overflowAnterior
                previouslyFocusedRef.current?.focus?.()
            }
        }, [open])
        if(!open) return null
        return createPortal(
            <div className={styles.overlay} onClick={onClose}>
                <div
                 ref={dialogRef}
                 role='dialog'
                 aria-modal='true'
                 aria-labelledby={titleId}
                 tabIndex={-1}
                 className={`${styles.dialog} ${size === 'lg' ? styles.dialogLg : ''}`}
                 onClick={(event) => event.stopPropagation()}>
                    <div className={styles.header}>
                        <h2 id={titleId} className={styles.title}>
                            {title}
                        </h2>
                        <button type='button' onClick={onClose} aria-label='Fechar' className={styles.closeButton}>
                            <X size={16} aria-hidden="true"/>
                        </button>
                    </div>
                    {children}
                 </div>
            </div>,
            document.body,
        )
}

export {Modal}