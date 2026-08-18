<script setup lang="ts">
import ErrorBoundary from './components/ErrorBoundary.vue'
</script>

<template>
  <nav>
    <RouterLink to="/">Products</RouterLink>
    <RouterLink to="/products/new">New Product</RouterLink>
    <RouterLink to="/suspense-demo">Suspense Demo</RouterLink>
  </nav>
  <main>
    <ErrorBoundary>
      <RouterView />
    </ErrorBoundary>
  </main>
</template>

<style scoped>
nav {
  padding: 1rem;
  border-bottom: 1px solid #ccc;
}
nav a {
  margin-right: 1rem;
  text-decoration: none;
  color: #333;
}
nav a.router-link-active {
  font-weight: bold;
}
main {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
}
</style>
