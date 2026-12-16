<script setup>
import { ref, onMounted, watch } from 'vue'
import { api } from '../api.js'
import { adalahAdmin } from '../auth.js'
import KartuMahasiswa from '../components/KartuMahasiswa.vue'

const daftar = ref([])
const total = ref(0)
const filterSemester = ref(null)
const memuat = ref(true)
const error = ref(null)
const pesanAksi = ref(null)

async function muat() {
  memuat.value = true
  error.value = null
  try {
    const query = filterSemester.value === null ? '' : `?semester=${filterSemester.value}`
    const hasil = await api('/mahasiswa' + query)
    daftar.value = hasil.data
    total.value = hasil.meta.total
  } catch (e) {
    error.value = e
  } finally {
    memuat.value = false
  }
}

async function hapus(id) {
  if (!confirm('Hapus mahasiswa ini?')) return
  pesanAksi.value = null
  try {
    await api(`/mahasiswa/${id}`, { method: 'DELETE' })
    await muat()
  } catch (e) {
    pesanAksi.value = e.message
  }
}

onMounted(muat)
watch(filterSemester, muat)
</script>

<template>
  <h1>Daftar Mahasiswa</h1>

  <div class="filter">
    <button @click="filterSemester = null" :class="{ aktif: filterSemester === null }">Semua</button>
    <button @click="filterSemester = 1" :class="{ aktif: filterSemester === 1 }">Semester 1</button>
    <button @click="filterSemester = 2" :class="{ aktif: filterSemester === 2 }">Semester 2</button>
    <button @click="filterSemester = 3" :class="{ aktif: filterSemester === 3 }">Semester 3</button>
    <button @click="filterSemester = 4" :class="{ aktif: filterSemester === 4 }">Semester 4</button>
    <button @click="filterSemester = 5" :class="{ aktif: filterSemester === 5 }">Semester 5</button>
    <button @click="filterSemester = 6" :class="{ aktif: filterSemester === 6 }">Semester 6</button>
    <button @click="filterSemester = 7" :class="{ aktif: filterSemester === 7 }">Semester 7</button>
    <button @click="filterSemester = 14" :class="{ aktif: filterSemester === 14 }">Semester 14</button>
  </div>

  <p v-if="pesanAksi" class="pesan-error">{{ pesanAksi }}</p>
  <p v-if="memuat" class="info">Memuat data...</p>

  <div v-else-if="error" class="pesan-error">
    <p>{{ error.message }}</p>
    <button @click="muat">Coba lagi</button>
  </div>

  <p v-else-if="daftar.length === 0" class="info">Belum ada data mahasiswa.</p>

  <template v-else>
    <p class="info">Menampilkan {{ daftar.length }} dari {{ total }} mahasiswa</p>
    <div class="daftar">
      <KartuMahasiswa v-for="m in daftar" :key="m.id" v-bind="m" :bisa-hapus="adalahAdmin" @hapus="hapus" />
    </div>
  </template>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.filter .aktif {
  background: #0891b2;
  color: #fff;
}

.daftar {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.info {
  color: #6b7280;
}

.pesan-error {
  background: #fee2e2;
  color: #991b1b;
  border-radius: 8px;
  padding: 12px 16px;
}
</style>