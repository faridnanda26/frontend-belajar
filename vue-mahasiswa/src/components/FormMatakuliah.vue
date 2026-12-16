<script setup>
import { reactive, ref } from 'vue'

const emit = defineEmits(['simpan'])

const form = reactive({ nama: '', jumlah_sks: 3 })
const error = ref({})

function validasi() {
  const e = {}
  if (form.nama.length < 3) e.nama = 'Nama minimal 3 karakter'
  if (!Number.isInteger(form.jumlah_sks) || form.jumlah_sks < 1 || form.jumlah_sks > 6) {
    e.jumlah_sks = 'SKS harus bilangan bulat 1 sampai 6'
  }
  return e
}

function kirim() {
  error.value = validasi()
  if (Object.keys(error.value).length > 0) return
  emit('simpan', { ...form })

  form.nama = ''
  form.jumlah_sks = 3

  console.log({ ...form })
}
</script>

<template>
  <form class="form" @submit.prevent="kirim" novalidate>
    <h3>Tambah Matakuliah</h3>

    <label>
      Nama
      <input v-model.trim="form.nama" />
      <small v-if="error.nama" class="salah">{{ error.nama }}</small>
    </label>

    <label>
      Jumlah SKS
      <input v-model.number="form.jumlah_sks" type="number" />
      <small v-if="error.jumlah_sks" class="salah">{{ error.jumlah_sks }}</small>
    </label>

    <button type="submit">Simpan</button>
  </form>
</template>

<style scoped>
.form {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
  display: grid;
  gap: 12px;
  max-width: 420px;
}

.form h3 {
  margin: 0;
}

label {
  display: grid;
  gap: 4px;
}

input {
  padding: 6px 8px;
}

.salah {
  color: #b91c1c;
}
</style>