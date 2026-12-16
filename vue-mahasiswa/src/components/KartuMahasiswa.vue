<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: Number,
  nama: String,
  nim: String,
  ipk: Number,
  semester: Number,
  bisaHapus: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['hapus'])

const sangatMemuaskan = computed(() => props.ipk >= 3.5)

</script>

<template>
  <article class="kartu">
    <h3>{{ nama }}</h3>
    <p>NIM: {{ nim }}</p>
    <p>Semester {{ semester }} - IPK {{ ipk.toFixed(2) }}</p>
    <span v-if="sangatMemuaskan" class="badge">Sangat Memuaskan</span>

    <div class="aksi">
      <RouterLink :to="`/mahasiswa/${id}`">Detail</RouterLink>
      <button v-if="bisaHapus" @click="emit('hapus', props.id)">Hapus</button>
    </div>
  </article>
</template>

<style scoped>
.kartu {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.kartu h3 {
  margin: 0 0 4px;
}

.kartu p {
  margin: 2px 0;
  color: #4b5563;
}

.badge {
  display: inline-block;
  margin-top: 6px;
  padding: 2px 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #065f46;
  background-color: #d1fae5;
  border-radius: 9999px;
}

.kartu button {
  margin-top: 8px;
}

.aksi {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}
</style>