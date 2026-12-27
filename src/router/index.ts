import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../HomePage.vue'
import WorkDetail from '../WorkDetail.vue'
import WorksPage from '../WorksPage.vue'
import { selectedWorkCategories } from '../workFilters'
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
          'C-lock-rowの謎解き作品一覧。公演、展示、街歩き、Web謎、持ち帰り謎を紹介します。 (仮)',
      },
    },
    ...works.map((work) => ({
      path: '/works/' + work.id,
      component: WorkDetail,
      props: { work },
      meta: { title: work.title, description: work.summary, workId: work.id },
    })),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  async scrollBehavior(to, from, saved) {
    // 同じ一覧内の移動、詳細からの履歴移動、該当カードへのリンクでは絞り込みを維持する。
    const withinWorks = to.name === 'works' && from.name === 'works' && (to.hash || saved)
    const returningFromDetail =
      to.name === 'works' && from.meta.workId && (saved || to.hash === '#work-' + from.meta.workId)
    if (
      !to.meta.workId &&
      !withinWorks &&
      !returningFromDetail &&
      selectedWorkCategories.value.length
    ) {
      selectedWorkCategories.value = []
      await nextTick()
    }
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

const defaultTitle = document.title
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')!
const defaultDescription = description.content
router.afterEach(({ meta }) => {
  document.title = meta.title ? meta.title + '｜C-lock-row (仮)' : defaultTitle
  description.content = String(meta.description ?? defaultDescription)
  document.querySelector<HTMLMetaElement>('meta[property="og:title"]')!.content = document.title
})
export default router
