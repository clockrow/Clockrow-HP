import { computed } from 'vue'
import { useRoute } from 'vue-router'

export function useDesign() {
  const route = useRoute()
  return computed(() => {
    if (import.meta.env.DEV) {
      if (route.query.design === 'a') return 'cards'
      if (route.query.design === 'b') return 'minimal'
      if (route.query.design === 'c') return 'sidebar'
    }
    return 'mono'
  })
}
