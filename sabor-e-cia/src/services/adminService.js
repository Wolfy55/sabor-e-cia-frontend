import { API_URL } from './api'

async function readResponse(response) {
    if (response.status === 204) return null

    let data = null
    try {
        data = await response.json()
    } catch {
        // A mensagem padrão abaixo cobre respostas sem JSON.
    }

    if (!response.ok) {
        const detail = data?.detail
        const message = Array.isArray(detail)
            ? detail.map((issue) => issue.msg).filter(Boolean).join(' ')
            : detail
        throw new Error(message || 'Não foi possível concluir a operação. Tente novamente.')
    }

    return data
}

async function loginOwner(username, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    })
    return readResponse(response)
}

async function getOwnerProfile(token) {
    const response = await fetch(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
    })
    return readResponse(response)
}

async function getAdminCatalog(token) {
    const headers = { Authorization: `Bearer ${token}` }
    const [productsResponse, categoriesResponse] = await Promise.all([
        fetch(`${API_URL}/products/`, { headers }),
        fetch(`${API_URL}/categories/`, { headers }),
    ])
    const [products, categories] = await Promise.all([
        readResponse(productsResponse),
        readResponse(categoriesResponse),
    ])
    return { products, categories }
}

async function saveProduct(token, product, productId = null) {
    const response = await fetch(
        productId ? `${API_URL}/products/${productId}` : `${API_URL}/products/`,
        {
            method: productId ? 'PATCH' : 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        },
    )
    return readResponse(response)
}

async function deleteProduct(token, productId) {
    const response = await fetch(`${API_URL}/products/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
    })
    return readResponse(response)
}

async function saveCategory(token, category, categoryId = null) {
    const response = await fetch(
        categoryId ? `${API_URL}/categories/${categoryId}` : `${API_URL}/categories/`,
        {
            method: categoryId ? 'PATCH' : 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(category),
        },
    )
    return readResponse(response)
}

async function deleteCategory(token, categoryId) {
    const response = await fetch(`${API_URL}/categories/${categoryId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
    })
    return readResponse(response)
}

export {
    deleteProduct,
    deleteCategory,
    getAdminCatalog,
    getOwnerProfile,
    loginOwner,
    saveProduct,
    saveCategory,
}
