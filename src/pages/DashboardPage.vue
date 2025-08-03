<template>
  <DefaultLayout>
    <h1>Dashboard</h1>
    <div class="stats">
      <div class="card">
        <h2>Total Produk</h2>
        <p>{{ totalProduk }}</p>
      </div>
      <div class="card">
        <h2>Token</h2>
        <p class="token">{{ token ? '✅ Tersimpan' : '❌ Tidak ada' }}</p>
      </div>
    </div>

    <button @click="logout" class="logout-button">Logout</button>
  </DefaultLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { useRouter } from 'vue-router'

const totalProduk = ref(0)
const token = ref(localStorage.getItem('token'))
const router = useRouter()

onMounted(async () => {
  try {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    totalProduk.value = data.length
  } catch (err) {
    console.error('Gagal ambil data produk:', err)
  }
})

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<style scoped>
.stats {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}
.card {
  background-color: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  flex: 1;
  text-align: center;
}
.token {
  font-family: monospace;
}
.logout-button {
  padding: 0.5rem 1rem;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>
