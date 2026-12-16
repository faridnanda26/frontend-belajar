import { ref } from 'vue'
import { mahasiswaAwal } from './data/mahasiswa.js'
import { matakuliahAwal } from './data/matakuliah.js'

export const daftar = ref([...mahasiswaAwal])
export const matakuliah = ref([...matakuliahAwal])

export function hapusCard(id) {
  daftar.value = daftar.value.filter((m) => m.id !== id)
}

export function tambahMatakuliah(data) {
  matakuliah.value.push({ id: Date.now(), ...data })
}