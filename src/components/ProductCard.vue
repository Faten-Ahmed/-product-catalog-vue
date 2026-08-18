<script setup lang="ts">
import type { Product } from '../types'

interface Props {
  product: Product
  inStock?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  inStock: true,
})

const emit = defineEmits<{
  select: [product: Product]
  addToCart: [product: Product]
  remove: [product: Product]
}>()
</script>

<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p v-if="props.inStock">${{ product.price.toFixed(2) }}</p>
    <p v-else>Out of stock</p>
    <button @click="emit('select', product)">View</button>
    <button @click="emit('addToCart', product)">Add to cart</button>
    <button @click="emit('remove', product)">Remove</button>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 1rem;
  margin-bottom: 0.5rem;
  border-radius: 4px;
}
</style>
