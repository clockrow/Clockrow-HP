<script setup lang="ts">
import { computed } from 'vue'
import { useDesign } from './design'
import { atHome, performance, type Work } from './works'
import WorkPoster from './WorkPoster.vue'
const props = defineProps<{ work: Work }>()
const design = useDesign()
const back = computed(() => {
  if (design.value !== 'mono') return '#works'
  if (props.work.id === performance.id) return '#performance'
  return atHome.some((item) => item.id === props.work.id) ? '#home-play' : '#archive'
})
</script>

<template>
  <article>
    <RouterLink :to="{ path: '/', query: $route.query, hash: back }">←　作品一覧へ</RouterLink>
    <div class="detail">
      <WorkPoster :work="work" detail />
      <div>
        <div class="metadata">
          {{ work.date }}<span>{{ work.format }}</span
          ><b :class="{ ended: work.status === '開催終了' }">{{ work.status }}</b>
        </div>
        <h1>{{ work.title }}</h1>
        <p>{{ work.summary }}</p>
        <div class="out">
          <a
            v-for="link in work.links"
            :key="link.url"
            :class="{ 'primary-link': link.primary }"
            :href="link.url"
            >{{ link.label }}</a
          >
        </div>
        <dl>
          <div v-for="(value, key) in work.facts" :key="key">
            <dt>{{ key }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <details v-if="work.afterPlay" class="spoilers">
          <summary>参加者向けの解説（ネタバレあり）</summary>
          <div class="out">
            <a v-for="link in work.afterPlay" :key="link.url" :href="link.url">{{ link.label }}</a>
          </div>
        </details>
      </div>
    </div>
  </article>
</template>
