<script setup lang="ts">
import WorkPoster from './WorkPoster.vue'
import { formatWorkMonth, formatWorkTitle, type Work } from './works'

defineProps<{ work: Work; date: string }>()
</script>

<template>
  <RouterLink
    :id="'work-' + work.id"
    :to="{ path: '/works/' + work.id, query: $route.query }"
    class="entry"
  >
    <WorkPoster :work="work" />
    <div class="caption">
      <div class="metadata">
        <time :datetime="date">{{ formatWorkMonth(date) }}</time>
        <span>{{ work.format }}</span>
      </div>
      <h2 class="entry-title">
        <span
          v-for="part in formatWorkTitle(work).split(/(?=〜[^〜])/)"
          :key="part"
          class="title-part"
          >{{ part }}</span
        >
      </h2>
      <p>{{ work.summary }}</p>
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
