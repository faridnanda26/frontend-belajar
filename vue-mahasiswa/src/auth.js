import { ref, computed } from 'vue'
import {
  api,
  ambilToken,
  simpanToken,
  hapusToken,
  ambilRefreshToken,
  simpanRefreshToken,
  hapusRefreshToken,
} from './api.js'

const token = ref(ambilToken())

function bacaPayload(jwt) {
  if (!jwt) return null
  try {
    const base64 = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

export const sudahLogin = computed(() => token.value !== null)
export const user = computed(() => bacaPayload(token.value))
export const adalahAdmin = computed(() => user.value?.role === 'admin')

export async function login(email, password) {
  const hasil = await api('/auth/login', { method: 'POST', body: { email, password } })
  simpanToken(hasil.data.accessToken)
  simpanRefreshToken(hasil.data.refreshToken)
  token.value = hasil.data.accessToken
}

export async function logout() {
  const refreshToken = ambilRefreshToken()

  // Hapus state lokal lebih dulu agar UI langsung logout
  hapusToken()
  hapusRefreshToken()
  token.value = null

  // Beri tahu backend untuk mencabut refreshToken dari database
  if (refreshToken) {
    await api('/auth/logout', {
      method: 'POST',
      body: { refreshToken },
    }).catch(() => {})
  }
}