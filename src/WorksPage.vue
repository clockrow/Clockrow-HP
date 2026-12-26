<script setup lang="ts">
import WorkCard from './WorkCard.vue'
import { works } from './works'

// 元の掲載順を保つため、同月の作品は比較結果を 0 にする。
const sortedWorks = [...works].sort((a, b) => b.date.localeCompare(a.date))
</script>

<template>
  <div class="works-list">
    <h1>作品一覧</h1>
    <div class="entries">
      <WorkCard v-for="work in sortedWorks" :key="work.id" :work="work" in-list />
    </div>
  </div>
</template>
