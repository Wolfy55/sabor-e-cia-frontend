import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { useOwnerAuth } from '../context/OwnerAuthContext'
import {
    deleteCategory,
    deleteProduct,
    getAdminCatalog,
    saveCategory,
    saveProduct,
} from '../services/adminService'
import { formatarPreco } from '../utils/formatarPreco'
import { obterFotoPadraoProduto } from '../services/produtoService'
import styles from '../styles/pages/AdminProductsPage.module.css'

const EMPTY_PRODUCT = {
    name: '',
    description: '',
    price: '',
    image: '',
    available: true,
    category_id: '',
}

const EMPTY_CATEGORY = { name: '', description: '' }

function AdminProductsPage() {
    const { token, owner, logout } = useOwnerAuth()
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [form, setForm] = useState(EMPTY_PRODUCT)
    const [categoryForm, setCategoryForm] = useState(EMPTY_CATEGORY)
    const [editingCategoryId, setEditingCategoryId] = useState(null)
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [savingCategory, setSavingCategory] = useState(false)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    const loadCatalog = useCallback(async () => {
        setLoading(true)
        setError('')
        try {
            const catalog = await getAdminCatalog(token)
            setProducts(catalog.products)
            setCategories(catalog.categories)
        } catch (loadError) {
            setError(loadError.message || 'Não foi possível carregar os produtos.')
        } finally {
            setLoading(false)
        }
    }, [token])

    useEffect(() => {
        loadCatalog()
    }, [loadCatalog])

    function updateField(event) {
        const { name, value, type, checked } = event.target
        setForm((current) => ({
            ...current,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    function startEditing(product) {
        setEditingId(product.id)
        setForm({
            name: product.name,
            description: product.description ?? '',
            price: String(product.price),
            image: product.image || obterFotoPadraoProduto(product.name) || '',
            available: product.available,
            category_id: String(product.category_id),
        })
        setMessage('')
        setError('')
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function resetForm() {
        setEditingId(null)
        setForm({ ...EMPTY_PRODUCT, category_id: categories[0] ? String(categories[0].id) : '' })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setSaving(true)
        setError('')
        setMessage('')
        const payload = {
            name: form.name.trim(),
            description: form.description.trim() || null,
            price: Number(form.price),
            image: form.image.trim() || null,
            available: form.available,
            category_id: Number(form.category_id),
        }

        try {
            await saveProduct(token, payload, editingId)
            setMessage(editingId ? 'Produto atualizado.' : 'Produto adicionado.')
            resetForm()
            await loadCatalog()
        } catch (saveError) {
            setError(saveError.message || 'Não foi possível salvar o produto.')
        } finally {
            setSaving(false)
        }
    }

    async function handleDelete(product) {
        if (!window.confirm(`Remover o produto “${product.name}”?`)) return
        setError('')
        setMessage('')
        try {
            await deleteProduct(token, product.id)
            setMessage('Produto removido.')
            await loadCatalog()
        } catch (deleteError) {
            setError(deleteError.message || 'Não foi possível remover o produto.')
        }
    }

    async function handleCategorySubmit(event) {
        event.preventDefault()
        setSavingCategory(true)
        setError('')
        setMessage('')
        try {
            await saveCategory(token, {
                name: categoryForm.name.trim(),
                description: categoryForm.description.trim() || null,
            }, editingCategoryId)
            setMessage(editingCategoryId ? 'Categoria atualizada.' : 'Categoria adicionada.')
            setCategoryForm(EMPTY_CATEGORY)
            setEditingCategoryId(null)
            await loadCatalog()
        } catch (categoryError) {
            setError(categoryError.message || 'Não foi possível salvar a categoria.')
        } finally {
            setSavingCategory(false)
        }
    }

    async function handleDeleteCategory(category) {
        if (!window.confirm(`Remover a categoria “${category.name}”?`)) return
        setError('')
        setMessage('')
        try {
            await deleteCategory(token, category.id)
            setMessage('Categoria removida.')
            if (editingCategoryId === category.id) {
                setCategoryForm(EMPTY_CATEGORY)
                setEditingCategoryId(null)
            }
            await loadCatalog()
        } catch (categoryError) {
            setError(categoryError.message || 'Não foi possível remover a categoria.')
        }
    }

    function handleLogout() {
        logout()
    }

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <div>
                    <p className={styles.eyebrow}>Sabor e Cia · Administração</p>
                    <h1 className={styles.title}>Produtos</h1>
                    <p className={styles.owner}>Conectado como {owner?.username}</p>
                </div>
                <div className={styles.headerActions}>
                    <Link to='/cardapio' className={styles.publicLink}>Ver cardápio</Link>
                    <Button variant='ghost' onClick={handleLogout}>Sair</Button>
                </div>
            </header>

            <section className={styles.editor} aria-labelledby='editor-title'>
                <h2 id='editor-title' className={styles.sectionTitle}>
                    {editingId ? 'Editar produto' : 'Adicionar produto'}
                </h2>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <label className={styles.field}>
                        <span>Nome</span>
                        <input name='name' value={form.name} onChange={updateField} required maxLength={120} />
                    </label>
                    <label className={styles.field}>
                        <span>Categoria</span>
                        <select name='category_id' value={form.category_id} onChange={updateField} required>
                            <option value='' disabled>Selecione</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                        </select>
                    </label>
                    <label className={styles.field}>
                        <span>Preço (R$)</span>
                        <input
                            name='price'
                            type='number'
                            min='0.01'
                            step='0.01'
                            value={form.price}
                            onChange={updateField}
                            required
                        />
                    </label>
                    <label className={styles.field}>
                        <span>Imagem (URL, opcional)</span>
                        <input name='image' type='text' value={form.image} onChange={updateField} maxLength={500} placeholder='/produtos/cappuccino.jpg' />
                    </label>
                    <label className={`${styles.field} ${styles.fullWidth}`}>
                        <span>Descrição</span>
                        <textarea name='description' value={form.description} onChange={updateField} maxLength={255} rows={3} />
                    </label>
                    <label className={`${styles.available} ${styles.fullWidth}`}>
                        <input name='available' type='checkbox' checked={form.available} onChange={updateField} />
                        <span>Disponível no cardápio</span>
                    </label>
                    {error && <p className={`${styles.notice} ${styles.error}`} role='alert'>{error}</p>}
                    {message && <p className={`${styles.notice} ${styles.success}`} role='status'>{message}</p>}
                    <div className={`${styles.formActions} ${styles.fullWidth}`}>
                        <Button type='submit' disabled={saving || categories.length === 0}>
                            {saving ? 'Salvando...' : editingId ? 'Salvar alterações' : 'Adicionar produto'}
                        </Button>
                        {editingId && <Button type='button' variant='ghost' onClick={resetForm}>Cancelar edição</Button>}
                    </div>
                    {categories.length === 0 && !loading && (
                        <p className={`${styles.notice} ${styles.error}`} role='alert'>Cadastre uma categoria antes de adicionar produtos.</p>
                    )}
                </form>
            </section>

            <section className={styles.editor} aria-labelledby='categories-title'>
                <h2 id='categories-title' className={styles.sectionTitle}>Categorias</h2>
                <p className={styles.categoryHelp}>As categorias salvas aparecem automaticamente no cardápio público.</p>
                <form className={styles.form} onSubmit={handleCategorySubmit}>
                    <label className={styles.field}>
                        <span>Nome da categoria</span>
                        <input
                            value={categoryForm.name}
                            onChange={(event) => setCategoryForm((current) => ({ ...current, name: event.target.value }))}
                            required
                            maxLength={100}
                        />
                    </label>
                    <label className={styles.field}>
                        <span>Descrição (opcional)</span>
                        <input
                            value={categoryForm.description}
                            onChange={(event) => setCategoryForm((current) => ({ ...current, description: event.target.value }))}
                            maxLength={255}
                        />
                    </label>
                    <div className={`${styles.formActions} ${styles.fullWidth}`}>
                        <Button type='submit' disabled={savingCategory}>
                            {savingCategory ? 'Salvando...' : editingCategoryId ? 'Salvar categoria' : 'Adicionar categoria'}
                        </Button>
                        {editingCategoryId && (
                            <Button type='button' variant='ghost' onClick={() => { setCategoryForm(EMPTY_CATEGORY); setEditingCategoryId(null) }}>
                                Cancelar edição
                            </Button>
                        )}
                    </div>
                </form>
                {categories.length > 0 && (
                    <ul className={styles.categoryList}>
                        {categories.map((category) => (
                            <li key={category.id} className={styles.categoryItem}>
                                <span>{category.name}</span>
                                <div className={styles.rowActions}>
                                    <Button size='sm' variant='secondary' onClick={() => { setCategoryForm({ name: category.name, description: category.description ?? '' }); setEditingCategoryId(category.id); setMessage(''); setError('') }}>Editar</Button>
                                    <Button size='sm' variant='danger' onClick={() => handleDeleteCategory(category)}>Remover</Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
                {error && <p className={`${styles.notice} ${styles.error}`} role='alert'>{error}</p>}
                {message && <p className={`${styles.notice} ${styles.success}`} role='status'>{message}</p>}
            </section>

            <section className={styles.catalog} aria-labelledby='catalog-title'>
                <div className={styles.catalogHeader}>
                    <h2 id='catalog-title' className={styles.sectionTitle}>Catálogo</h2>
                    <Button variant='secondary' onClick={loadCatalog} disabled={loading}>
                        {loading ? 'Carregando...' : 'Atualizar lista'}
                    </Button>
                </div>
                {loading ? (
                    <p role='status'>Carregando produtos...</p>
                ) : products.length === 0 ? (
                    <p>Nenhum produto cadastrado.</p>
                ) : (
                    <div className={styles.tableWrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Disponibilidade</th><th>Ações</th></tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        <td data-label='Produto'>{product.name}</td>
                                        <td data-label='Categoria'>{product.category_name}</td>
                                        <td data-label='Preço'>{formatarPreco(Number(product.price))}</td>
                                        <td data-label='Disponibilidade'>{product.available ? 'Disponível' : 'Indisponível'}</td>
                                        <td data-label='Ações' className={styles.rowActions}>
                                            <Button size='sm' variant='secondary' onClick={() => startEditing(product)}>Editar</Button>
                                            <Button size='sm' variant='danger' onClick={() => handleDelete(product)}>Remover</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    )
}

export { AdminProductsPage }
