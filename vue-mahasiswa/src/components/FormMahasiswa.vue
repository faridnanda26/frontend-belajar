<script setup>
import { reactive, ref } from 'vue'

defineProps({
  mengirim: Boolean,
  errorServer: String,
})

const emit = defineEmits(['simpan'])

const form = reactive({ nim: '', nama: '', ipk: 0, semester: 1 })
const error = ref({})

function validasi() {
  const e = {}
  if (form.nim.length !== 9) e.nim = 'NIM harus 9 karakter'
  if (form.nama.length < 3) e.nama = 'Nama minimal 3 karakter'
  if (typeof form.ipk !== 'number' || form.ipk < 0 || form.ipk > 4) e.ipk = 'IPK harus angka antara 0 dan 4'
  if (!Number.isInteger(form.semester) || form.semester < 1 || form.semester > 14) {
    e.semester = 'Semester harus bilangan bulat 1 sampai 14'
  }
  return e
}

function kirim() {
  error.value = validasi()
  if (Object.keys(error.value).length > 0) return
  emit('simpan', { ...form })

  console.log({ ...form })
}
</script>

<template>
  <form class="form" @submit.prevent="kirim" novalidate>
    <h3>Tambah Mahasiswa</h3>

    <p v-if="errorServer" class="salah">{{ errorServer }}</p>

    <label>
      NIM
      <input v-model.trim="form.nim" />
      <small v-if="error.nim" class="salah">{{ error.nim }}</small>
    </label>

    <label>
      Nama
      <input v-model.trim="form.nama" />
      <small v-if="error.nama" class="salah">{{ error.nama }}</small>
    </label>

    <label>
      IPK
      <input v-model.number="form.ipk" type="number" step="0.01" />
      <small v-if="error.ipk" class="salah">{{ error.ipk }}</small>
    </label>

    <label>
      Semester
      <input v-model.number="form.semester" type="number" />
      <small v-if="error.semester" class="salah">{{ error.semester }}</small>
    </label>

    <button type="submit" :disabled="mengirim">{{ mengirim ? 'Menyimpan...' : 'Simpan' }}</button>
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