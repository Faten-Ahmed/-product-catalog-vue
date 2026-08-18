<script setup lang="ts">
import ProductDetailSuspense from '../components/ProductDetailSuspense.vue'
import ErrorBoundary from '../components/ErrorBoundary.vue'
</script>

<template>
  <h1>Suspense Demo</h1>
  <ErrorBoundary>
    <Suspense>
      <ProductDetailSuspense :id="1" />
      <template #fallback>
        <p>Loading product...</p>
      </template>
    </Suspense>
  </ErrorBoundary>
  <RouterLink to="/">← Back</RouterLink>
</template>
