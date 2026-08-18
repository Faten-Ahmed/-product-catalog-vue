<script setup lang="ts">
import { reactive, computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { createProduct, updateProduct } from '../api/products'

const route = useRoute()
const router = useRouter()
const submitting = ref(false)
const submitError = ref<string | null>(null)

const formData = reactive({
  name: '',
  sku: '',
  price: 0,
})

onMounted(async () => {
  if (!route.params.id) return
  const res = await fetch(`http://localhost:3000/products/${route.params.id}`)
  const { name, sku, price } = await res.json()
  Object.assign(formData, { name, sku, price })
})

const errors = computed(() => {
  const e: Partial<Record<'name' | 'sku' | 'price', string>> = {}
  if (!formData.name.trim()) e.name = 'Name is required.'
  if (!/^[A-Z]{2}-\d+$/.test(formData.sku)) e.sku = 'SKU must look like XX-123.'
  if (formData.price <= 0) e.price = 'Price must be greater than 0.'
  return e
})

const isValid = computed(() => Object.keys(errors.value).length === 0)

async function handleSubmit() {
  if (!isValid.value) return
  submitting.value = true
  submitError.value = null
  try {
    if (route.params.id) {
      await updateProduct(Number(route.params.id), formData)
      router.push(`/products/${route.params.id}`)
    } else {
      const created = await createProduct(formData)
      router.push(`/products/${created.id}`)
    }
  } catch {
    submitError.value = 'Could not save this product.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <h1>{{ route.params.id ? 'Edit Product' : 'New Product' }}</h1>
  <form @submit.prevent="handleSubmit">
    <label>
      Name
      <input v-model="formData.name" />
      <span v-if="errors.name" class="error">{{ errors.name }}</span>
    </label>

    <label>
      SKU
      <input v-model="formData.sku" />
      <span v-if="errors.sku" class="error">{{ errors.sku }}</span>
    </label>

    <label>
      Price
      <input v-model.number="formData.price" type="number" step="0.01" min="0" />
      <span v-if="errors.price" class="error">{{ errors.price }}</span>
    </label>

    <button type="submit" :disabled="!isValid || submitting">
      {{ submitting ? 'Saving...' : 'Save' }}
    </button>
    <p v-if="submitError" class="error">{{ submitError }}</p>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.error {
  color: red;
  font-size: 0.875rem;
}
</style>
