<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api.js'

const route = useRoute()
const mhs = ref(null)
const memuat = ref(true)
const error = ref(null)

async function muat(id) {
  memuat.value = true
  error.value = null
  try {
    const hasil = await api(`/mahasiswa/${id}`)
    mhs.value = hasil.data
  } catch (e) {
    error.value = e
  } finally {
    memuat.value = false
  }
}

watch(() => route.params.id, muat, { immediate: true })
</script>

<template>
  <p v-if="memuat">Memuat data...</p>

  <p v-else-if="error" class="pesan-error">{{ error.message }}</p>

  <section v-else>
    <h1>{{ mhs.nama }}</h1>
    <p>NIM: {{ mhs.nim }}</p>
    <p>Semester {{ mhs.semester }} - IPK {{ mhs.ipk.toFixed(2) }}</p>
  </section>

  <RouterLink to="/">&larr; Kembali ke daftar</RouterLink>
</template>

<style scoped>
.pesan-error {
  background: #fee2e2;
  color: #991b1b;
  border-radius: 8px;
  padding: 12px 16px;
}
</style>