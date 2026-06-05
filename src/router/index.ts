import { createRouter, createWebHistory } from 'vue-router'
import About from '@/views/AboutPage.vue'
import Home from '@/views/HomePage.vue'
import Works from '@/views/WorksPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/works',
      name: 'works',
      component: Works,
    },
    {
      path: '/works/:id',
      name: 'work-detail',
      component: () => import('@/views/WorkDetail.vue'),
      props: true,
    },
    {
      path: '/about',
      name: 'about',
      component: About,
    },
  ],
})

export default router
