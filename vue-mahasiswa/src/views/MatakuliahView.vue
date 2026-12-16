<script setup>
import { matakuliah, tambahMatakuliah } from '../store.js'
import FormMatakuliah from '../components/FormMatakuliah.vue'
</script>

<template>
  <h1>Matakuliah</h1>

  <ul>
    <li v-for="mk in matakuliah" :key="mk.id">{{ mk.nama }} ({{ mk.jumlah_sks }} SKS)</li>
  </ul>

  <FormMatakuliah @simpan="tambahMatakuliah" />
</template>