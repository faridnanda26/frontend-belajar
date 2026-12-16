<script setup>
defineProps({
  prodi: String,
  tahun: Number,
  totalSks: Number,
})
</script>

<template>
  <section class="kurikulum">
    <h2>Kurikulum {{ tahun }}</h2>
    <p>{{ prodi }} - {{ totalSks }} SKS</p>
  </section>
</template>

<style scoped>
.kurikulum {
  background: #ecfeff;
  border-left: 4px solid #0891b2;
  border-radius: 8px;
  padding: 8px 16px;
  margin-bottom: 16px;
}

.kurikulum h2 {
  margin: 0 0 4px;
}

.kurikulum p {
  margin: 0;
  color: #4b5563;
}
</style>