<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const hasError = ref(false)

onErrorCaptured((err, instance, info) => {
  console.error('Caught by ErrorBoundary:', err, info)
  hasError.value = true
  return false
})
</script>

<template>
  <div v-if="hasError" style="color: red">
    <p>Something went wrong displaying this section.</p>
  </div>
  <slot v-else />
</template>
