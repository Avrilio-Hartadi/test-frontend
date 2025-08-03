<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Login</h2>
      <form @submit.prevent="handleLogin">
        <label for="username">Username</label>
        <input id="username" type="text" v-model="username" required />

        <label for="password">Password</label>
        <input id="password" type="password" v-model="password" required />

        <button type="submit">Submit</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

const handleLogin = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.value,
        password: password.value,
      }),
    })

    if (!response.ok) throw new Error('Login failed')

    const data = await response.json()
    localStorage.setItem('token', data.token)
    router.push('/dashboard')
  } catch (err) {
    alert('Login gagal. Cek username dan password!')
    console.error(err)
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #ffffff;
}

.login-box {
  background-color: #709c9d;
  padding: 2rem;
  border-radius: 16px;
  width: 300px;
  color: white;
  text-align: center;
}

.login-box h2 {
  margin-bottom: 1rem;
  font-size: 24px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

input {
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
}

input:focus {
  outline: none;
}

label {
  text-align: left;
}

button {
  margin-left: 70px;
  margin-top: 10px;
  width: 50%;
  background-color: white;
  color: #709c9d;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  justify-content: center;
}
</style>
