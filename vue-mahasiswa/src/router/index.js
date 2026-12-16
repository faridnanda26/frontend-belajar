import { createRouter, createWebHistory } from 'vue-router'
import { sudahLogin } from '../auth.js'
import DaftarView from '../views/DaftarView.vue'
import LoginView from '../views/LoginView.vue'
import MatakuliahView from '../views/MatakuliahView.vue'
import TambahView from '../views/TambahView.vue'
import TentangView from '../views/TentangView.vue'
import DetailView from '../views/DetailView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: DaftarView, meta: { butuhLogin: true } },
    { path: '/matakuliah', component: MatakuliahView },
    { path: '/tambah', component: TambahView, meta: { butuhLogin: true } },
    { path: '/login', component: LoginView },
    { path: '/tentang', component: TentangView },
    { path: '/mahasiswa/:id', component: DetailView, meta: { butuhLogin: true } },
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
})

router.beforeEach((to) => {
  if (to.meta.butuhLogin && !sudahLogin.value) {
    return { path: '/login', query: { dari: to.fullPath } }
  }
})

export default router