<template>
  <div class="product-page">
    <button @click="goBack" class="back-button"> Back to Dashboard</button>
    <div class="filters">
      <input v-model="search" type="text" placeholder="Search product..." />
      
      <select v-model="selectedCategory">
        <option value="">All Categories</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
      
      <select v-model="sortOrder">
        <option value="">Sort by</option>
        <option value="asc">Harga: Rendah → Tinggi</option>
        <option value="desc">Harga: Tinggi → Rendah</option>
      </select>
    </div>
    
    <div class="products">
      <div v-for="product in paginatedProducts" :key="product.id" class="card" @click="goToDetail(product.id)">
        <img :src="product.image" alt="product image" />
        <h3>{{ product.title }}</h3>
        <p>${{ product.price }}</p>
      </div>
    </div>

    <div class="pagination">
      <button @click="prevPage" :disabled="page === 1">Prev</button>
      <span>Page {{ page }} of {{ totalPages }}</span>
      <button @click="nextPage" :disabled="page === totalPages">Next</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const allProducts = ref([])
const categories = ref([])


const search = ref('')
const selectedCategory = ref('')
const sortOrder = ref('')

const page = ref(1)
const itemsPerPage = 6

const goBack = () => {
  router.push('/dashboard')
}

onMounted(async () => {
  const res = await fetch('https://fakestoreapi.com/products')
  allProducts.value = await res.json()

  const catRes = await fetch('https://fakestoreapi.com/products/categories')
  categories.value = await catRes.json()
})

const filteredProducts = computed(() => {
  let result = allProducts.value

  if (search.value) {
    result = result.filter(p =>
      p.title.toLowerCase().includes(search.value.toLowerCase())
    )
  }

  if (selectedCategory.value) {
    result = result.filter(p => p.category === selectedCategory.value)
  }

  if (sortOrder.value === 'asc') {
    result = result.sort((a, b) => a.price - b.price)
  } else if (sortOrder.value === 'desc') {
    result = result.sort((a, b) => b.price - a.price)
  }

  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage)
})

const paginatedProducts = computed(() => {
  const start = (page.value - 1) * itemsPerPage
  return filteredProducts.value.slice(start, start + itemsPerPage)
})

const nextPage = () => {
  if (page.value < totalPages.value) page.value++
}

const prevPage = () => {
  if (page.value > 1) page.value--
}

const goToDetail = (id) => {
  router.push(`/products/${id}`)
}
</script>

<style scoped>
.product-page {
  padding: 2rem;
  background-color: #709c9d;
}

.back-button {
  background-color: #709c9d;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  cursor: pointer;
  font-weight: bold;
}

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.filters input,
.filters select {
  padding: 0.5rem;
  border-radius: 8px;
  border: 1px solid #ccc;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

.card {
  background-color: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  cursor: pointer;
  text-align: center;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}

.card img {
    width: 100%;
  height: 150px;
  object-fit: contain;
  display: block;
  margin: 0 auto 0.5rem auto;
}

.pagination {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  align-items: center;
}

.pagination button {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  background-color: #709c9d;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
