import { createRouter, createWebHistory } from 'vue-router'
import Armari from '../views/Armari.vue'
import Provador from '../views/Provador.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/armari',
    },
    {
      path: '/armari',
      name: 'armari',
      component: Armari,
    },
    {
      path: '/provador',
      name: 'provador',
      component: Provador,
    },
  ],
})

export default router