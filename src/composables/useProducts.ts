import { ref, onMounted } from 'vue'
import type { Product } from '../types'
import { fetchJson } from '../api/fetchJson'

export function useProducts() {
  const products = ref<Product[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  onMounted(async () => {
    try {
      products.value = await fetchJson<Product[]>('http://localhost:3000/products')
    } catch (err) {
      console.error('useProducts error:', err)
      error.value = 'Could not load products.'
    } finally {
      loading.value = false
    }
  })

  return { products, loading, error }
}
