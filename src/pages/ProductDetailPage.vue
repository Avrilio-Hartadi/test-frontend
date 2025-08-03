<template>
  <div class="detail-container">
    <div class="detail-card" v-if="product">
      <img :src="product.image" alt="product image" />
      <h2>{{ product.title }}</h2>
      <p><strong>Category:</strong> {{ product.category }}</p>
      <p><strong>Price:</strong> ${{ product.price }}</p>
      <p class="description">{{ product.description }}</p>
      <button @click="goBack">Back to Products</button>
    </div>
    <div v-else>
      <p>Loading product...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const product = ref(null)

const fetchProduct = async () => {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${route.params.id}`)
    product.value = await res.json()
  } catch (err) {
    console.error('Failed to fetch product:', err)
  }
}

const goBack = () => {
  router.push('/products')
}

onMounted(() => {
  fetchProduct()
})
</script>

<style scoped>
.detail-container {
  display: flex;
  justify-content: center;
  padding: 2rem;
  background-color: #f9f9f9;
}

.detail-card {
  background-color: #fff;
  padding: 2rem;
  border-radius: 16px;
  width: 400px;
  text-align: center;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.detail-card img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  margin-bottom: 1rem;
}

.detail-card h2 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.description {
  margin: 1rem 0;
  color: #555;
  font-size: 0.95rem;
}

button {
  padding: 0.6rem 1.2rem;
  background-color: #709c9d;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
