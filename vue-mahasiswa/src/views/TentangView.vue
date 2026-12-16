<script setup>
import InfoKurikulum from '../components/InfoKurikulum.vue'
</script>

<template>
  <h1>Tentang</h1>
  <p>Aplikasi latihan Pertemuan 11: daftar mahasiswa dan matakuliah.</p>

  <InfoKurikulum prodi="Teknik Informatika" :tahun="2024" :total-sks="144" />
</template>