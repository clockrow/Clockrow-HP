import { ref } from 'vue'
import type { WorkCategory } from './works'

export const selectedWorkCategories = ref<WorkCategory[]>([])
