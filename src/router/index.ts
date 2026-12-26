import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../HomePage.vue'
import WorkDetail from '../WorkDetail.vue'
import WorksPage from '../WorksPage.vue'
import { works } from '../works'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    {
      path: '/works',
      name: 'works',
      component: WorksPage,
      meta: {
        title: '作品一覧',
        description:
          'C-lock-rowの謎解き作品一覧。公演、展示、街歩き、Web謎、持ち帰り謎を紹介します。',
      },
    },
    ...works.map((work) => ({
      path: '/works/' + work.id,
      component: WorkDetail,
      props: { work },
      meta: { title: work.title, description: work.summary },
    })),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

const defaultTitle = document.title
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')!
const defaultDescription = description.content
router.afterEach(({ meta }) => {
  document.title = meta.title ? meta.title + '｜C-lock-row' : defaultTitle
  description.content = String(meta.description ?? defaultDescription)
  document.querySelector<HTMLMetaElement>('meta[property="og:title"]')!.content = document.title
})
export default router
