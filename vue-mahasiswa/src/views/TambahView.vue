<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../api.js'
import FormMahasiswa from '../components/FormMahasiswa.vue'

const router = useRouter()
const mengirim = ref(false)
const errorServer = ref(null)

async function simpan(data) {
  mengirim.value = true
  errorServer.value = null
  try {
    await api('/mahasiswa', { method: 'POST', body: data })
    router.push('/')
  } catch (e) {
    errorServer.value = e.message
  } finally {
    mengirim.value = false
  }
}
</script>

<template>
  <FormMahasiswa :mengirim="mengirim" :error-server="errorServer" @simpan="simpan" />
</template>