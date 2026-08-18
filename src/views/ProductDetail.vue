<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { Product } from '../types'
import { fetchJson } from '../api/fetchJson'

const route = useRoute()
const product = ref<Product | null>(null)
const error = ref<string | null>(null)

async function loadProduct(id: string | string[]) {
  try {
    product.value = await fetchJson<Product>(`http://localhost:3000/products/${id}`)
  } catch (err) {
    console.error('ProductDetail error:', err)
    error.value = 'Could not load this product.'
  }
}

watch(
  () => route.params.id,
  (id) => { if (id) loadProduct(id) },
  { immediate: true },
)
</script>

<template>
  <p v-if="error" class="error">{{ error }}</p>
  <div v-else-if="product">
    <h1>{{ product.name }}</h1>
    <p>SKU: {{ product.sku }}</p>
    <p>Price: ${{ product.price.toFixed(2) }}</p>
    <RouterLink to="/">← Back to products</RouterLink>
    <RouterLink :to="`/products/${product.id}/edit`">Edit</RouterLink>
  </div>
  <div v-else>
    <p>Loading...</p>
  </div>
</template>
