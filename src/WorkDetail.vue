<script setup lang="ts">
import { formatWorkMonth, formatWorkTitle, type Work } from './works'
import WorkPoster from './WorkPoster.vue'

defineProps<{ work: Work }>()
</script>

<template>
  <article>
    <RouterLink :to="{ path: '/works', query: $route.query, hash: '#work-' + work.id }">
      ← 作品一覧へ (仮)
    </RouterLink>
    <div class="detail">
      <WorkPoster :work="work" detail />
      <div>
        <div class="metadata">
          {{ formatWorkMonth(work.date) }}<span>{{ work.format }}</span
          ><b :class="{ ended: work.status.endsWith('終了') }">{{ work.status }} (仮)</b>
        </div>
        <h1>{{ formatWorkTitle(work) }}</h1>
        <p>{{ work.summary }}</p>
        <div v-if="work.links.length" class="out">
          <a
            v-for="link in work.links"
            :key="link.url"
            :class="{ 'primary-link': link.primary }"
            :href="link.url"
            >{{ link.label }}</a
          >
        </div>
        <dl v-if="Object.keys(work.facts).length">
          <div v-for="(value, key) in work.facts" :key="key">
            <dt>{{ key }}<small> (仮)</small></dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <section v-if="work.history?.length" class="work-history" aria-labelledby="work-history">
          <h2 id="work-history">開催・出展履歴 (仮)</h2>
          <div
            v-for="event in work.history"
            :key="event.date + event.edition"
            class="history-entry"
          >
            <time class="metadata" :datetime="event.date">{{ formatWorkMonth(event.date) }}</time>
            <h3>{{ event.edition }}{{ event.editionIsDraft ? ' (仮)' : '' }}</h3>
            <img v-if="event.image" :src="event.image" alt="" loading="lazy" />
            <dl v-if="event.facts">
              <div v-for="(value, key) in event.facts" :key="key">
                <dt>{{ key }}<small> (仮)</small></dt>
                <dd>{{ value }}</dd>
              </div>
            </dl>
            <div class="out">
              <a v-for="link in event.links" :key="link.url" :href="link.url">{{ link.label }}</a>
            </div>
          </div>
        </section>
        <details v-if="work.afterPlay" class="spoilers">
          <summary>参加者向けの解説（ネタバレあり） (仮)</summary>
          <div class="out">
            <a v-for="link in work.afterPlay" :key="link.url" :href="link.url">{{ link.label }}</a>
          </div>
        </details>
      </div>
    </div>
  </article>
</template>

<style scoped>
dt small {
  font-size: 0.75em;
  white-space: nowrap;
}
.work-history {
  display: block;
  padding: 0;
  border: 0;
  margin-top: 32px;
}
.history-entry {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.history-entry dl {
  margin: 12px 0 0;
}
.history-entry img {
  display: block;
  width: min(100%, 240px);
  margin-top: 12px;
}
</style>
