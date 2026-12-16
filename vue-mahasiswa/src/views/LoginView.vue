<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../auth.js'

const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref(null)
const mengirim = ref(false)

async function kirim() {
  mengirim.value = true
  error.value = null
  try {
    await login(email.value, password.value)
    router.push(route.query.dari ?? '/')
  } catch (e) {
    error.value = e.message
  } finally {
    mengirim.value = false
  }
}
</script>

<template>
  <form class="login" @submit.prevent="kirim">
    <h1>Login</h1>

    <p v-if="error" class="pesan-error">{{ error }}</p>

    <label>
      Email
      <input v-model.trim="email" type="email" required />
    </label>

    <label>
      Password
      <input v-model="password" type="password" required />
    </label>

    <button type="submit" :disabled="mengirim">{{ mengirim ? 'Memproses...' : 'Masuk' }}</button>
  </form>
</template>

<style scoped>
.login {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  display: grid;
  gap: 12px;
  max-width: 360px;
}

.login h1 {
  margin: 0;
}

label {
  display: grid;
  gap: 4px;
}

input {
  padding: 6px 8px;
}

.pesan-error {
  background: #fee2e2;
  color: #991b1b;
  border-radius: 8px;
  padding: 8px 12px;
  margin: 0;
}
</style>