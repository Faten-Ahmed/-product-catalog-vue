<script setup lang="ts">
import { fetchJson } from '../api/fetchJson'
import type { Product } from '../types'

const props = defineProps<{ id: number }>()
const product = await fetchJson<Product>(`http://localhost:3000/products/${props.id}`)
</script>

<template>
  <h2>{{ product.name }}</h2>
  <p>SKU: {{ product.sku }}</p>
  <p>Price: ${{ product.price.toFixed(2) }}</p>
</template>
