<script setup>
import { useRouter } from 'vue-router'
import { sudahLogin, logout } from './auth.js'

const router = useRouter()

function keluar() {
  logout()
  router.push('/login')
}
</script>

<template>
  <header class="menu">
    <RouterLink to="/">Mahasiswa</RouterLink>
    <RouterLink to="/tambah">Tambah</RouterLink>
    <RouterLink to="/matakuliah">Matakuliah</RouterLink>
    <RouterLink to="/tentang">Tentang</RouterLink>
    <button v-if="sudahLogin" class="keluar" @click="keluar">Logout</button>
    <RouterLink v-else to="/login" class="keluar">Login</RouterLink>
  </header>

  <RouterView />
</template>

<style>
.menu {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.menu a {
  color: #4b5563;
  text-decoration: none;
}

.menu a.router-link-exact-active {
  color: #0891b2;
  font-weight: bold;
}

.menu .keluar {
  margin-left: auto;
}
</style>