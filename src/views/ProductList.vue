<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { useProducts } from '../composables/useProducts'
import type { Product } from '../types'

const router = useRouter()
const { products, loading, error } = useProducts()
const cartCount = ref(0)

function goToProduct(product: Product) {
  router.push(`/products/${product.id}`)
}

function handleAddToCart(product: Product) {
  cartCount.value++
}

function handleRemove(product: Product) {
  products.value = products.value.filter((p) => p.id !== product.id)
}
</script>

<template>
  <h1>Product Catalog</h1>
  <p>Cart: {{ cartCount }} items</p>
  <p v-if="error" style="color: red">{{ error }}</p>
  <p v-else-if="loading">Loading...</p>
  <template v-else>
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @select="goToProduct"
      @add-to-cart="handleAddToCart"
      @remove="handleRemove"
    />
  </template>
</template>
