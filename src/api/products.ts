import type { Product } from '../types'

const BASE_URL = 'http://localhost:3000/products'

export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  return res.json()
}

export async function updateProduct(id: number, product: Partial<Product>): Promise<Product> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  return res.json()
}

export async function deleteProduct(id: number): Promise<void> {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
}
