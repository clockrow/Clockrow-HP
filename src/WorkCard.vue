<script setup lang="ts">
import WorkPoster from './WorkPoster.vue'
import type { Work } from './works'

defineProps<{ work: Work; inList?: boolean; showSummary?: boolean }>()
</script>

<template>
  <RouterLink
    :id="inList ? 'work-' + work.id : undefined"
    :to="{ path: '/works/' + work.id, query: $route.query }"
    class="entry"
  >
    <WorkPoster :work="work" />
    <div class="caption">
      <div class="metadata">
        <time :datetime="work.date.replace('.', '-')">{{ work.date }}</time>
        <span>{{ work.format }}</span>
      </div>
      <component :is="inList ? 'h2' : 'h3'" class="entry-title">
        <span v-for="part in work.title.split(/(?=〜[^〜])/)" :key="part" class="title-part">{{
          part
        }}</span>
      </component>
      <p v-if="inList || showSummary">{{ work.summary }}</p>
    </div>
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path d="m7 3 7 7-7 7" />
    </svg>
  </RouterLink>
</template>
