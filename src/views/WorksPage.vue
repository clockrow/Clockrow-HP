<script setup lang="ts">
import { computed } from 'vue'
import { works } from '@/data/works'
import { formatWorkData } from '@/utils/workFormatter'
import WorkCard from '@/components/ui/WorkCard.vue'

const displayWorks = computed(() => {
  return works.map(formatWorkData).sort((a, b) => b.timestamp - a.timestamp)
})
</script>

<template>
  <section class="works-page">
    <header class="works-header">
      <h1 class="mono">Works</h1>
      <p>公演・イベントの最新情報をまとめています。</p>
    </header>

    <div class="works-list">
      <WorkCard v-for="work in displayWorks" :key="work.info.id" :work="work" />
    </div>
  </section>
</template>

<style scoped>
.works-page {
  display: grid;
  gap: 32px;
}

.works-header {
  display: grid;
  gap: 8px;
}

.works-header h1 {
  margin: 0;
  font-size: clamp(24px, 3vw, 36px);
}

.works-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

@media (min-width: 1400px) {
  .works-list {
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  }
}
</style>
