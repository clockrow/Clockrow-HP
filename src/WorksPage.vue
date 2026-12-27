<script setup lang="ts">
import { computed } from 'vue'
import WorkCard from './WorkCard.vue'
import { selectedWorkCategories } from './workFilters'
import { workCategoryByFormat, works, type WorkCategory } from './works'

// 最も早い開催回の初日を基準にし、同日の作品は元の掲載順を保つ。
const sortedWorks = works
  .map((work) => ({ work, date: work.history?.at(-1)?.date ?? work.date }))
  .sort((a, b) => b.date.localeCompare(a.date))
const categories = [...new Set(Object.values(workCategoryByFormat))]
const categoryLabels: Partial<Record<WorkCategory, string>> = {
  '展示・公演': '展示・公演 (仮)',
  '周遊・街歩き': '周遊・街歩き (仮)',
}
const showAll = computed(() => selectedWorkCategories.value.length === 0)
const visibleWorks = computed(() =>
  showAll.value
    ? sortedWorks
    : sortedWorks.filter(({ work }) =>
        selectedWorkCategories.value.includes(workCategoryByFormat[work.format]),
      ),
)

function toggleCategory(category: WorkCategory) {
  const selected = selectedWorkCategories.value
  selectedWorkCategories.value = selected.includes(category)
    ? selected.filter((item) => item !== category)
    : [...selected, category]
}
</script>

<template>
  <div class="works-list">
    <h1>作品一覧 (仮)</h1>
    <div class="work-filters" role="group" aria-label="作品の分類 (仮)">
      <button type="button" :aria-pressed="showAll" @click="selectedWorkCategories = []">
        <span aria-hidden="true">✓</span>すべて (仮)
      </button>
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :aria-pressed="selectedWorkCategories.includes(category)"
        @click="toggleCategory(category)"
      >
        <span aria-hidden="true">✓</span>{{ categoryLabels[category] ?? category }}
      </button>
    </div>
    <p class="work-count" role="status">{{ visibleWorks.length }}件／全{{ works.length }}件 (仮)</p>
    <div class="entries">
      <WorkCard v-for="{ work, date } in visibleWorks" :key="work.id" :work="work" :date="date" />
    </div>
  </div>
</template>

<style scoped>
.work-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.work-filters button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: white;
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.work-filters button[aria-pressed='true'] {
  background: var(--blue);
}
.work-filters button:hover {
  border-color: var(--muted);
}
.work-filters button[aria-pressed='false'] span {
  visibility: hidden;
}
.work-count {
  margin: 14px 0 24px;
  color: var(--muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
</style>
