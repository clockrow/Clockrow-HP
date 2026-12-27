<script setup lang="ts">
import { formatWorkTitle, performance } from './works'
import WorkPoster from './WorkPoster.vue'

defineProps<{ showLineup: boolean }>()
</script>

<template>
  <section v-if="showLineup" id="performance">
    <h2>今後の公演 (仮)</h2>
    <RouterLink class="feature" :to="{ path: '/works/' + performance.id, query: $route.query }">
      <WorkPoster :work="performance" featured />
      <div>
        <div class="metadata">
          <b>{{ performance.status }} (仮)</b>
          {{ performance.format }}<span>{{ performance.facts.エリア }}</span>
        </div>
        <h3>{{ formatWorkTitle(performance) }}</h3>
        <div class="partner">{{ performance.facts.共同制作 }}</div>
        <div class="schedule">{{ performance.facts.開催期間 }}</div>
        <div class="duration">
          {{ performance.facts.プレイ人数 }}　／　{{ performance.facts.所要時間 }}
        </div>
        <p>{{ performance.summary }}</p>
        <span class="feature-link">公演の詳細を見る (仮) <span aria-hidden="true">→</span></span>
      </div>
    </RouterLink>
  </section>
  <div id="archive" class="works-link-row">
    <RouterLink class="works-link" :to="{ path: '/works', query: $route.query }">
      これまでの作品を見る (仮) <span aria-hidden="true">→</span>
    </RouterLink>
  </div>
</template>
