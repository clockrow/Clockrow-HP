<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import BentoPanel from '@/components/layout/BentoPanel.vue'
import StatusLabel from '@/components/ui/StatusLabel.vue'
import { works } from '@/data/works'
import { formatSchedule, formatWorkData } from '@/utils/workFormatter'

const props = defineProps<{
  id: string | string[]
}>()

const resolvedId = computed(() => (Array.isArray(props.id) ? props.id[0] : props.id))
const rawWork = computed(() => works.find((entry) => entry.id === resolvedId.value))
const displayWork = computed(() => (rawWork.value ? formatWorkData(rawWork.value) : undefined))
const events = computed(() => rawWork.value?.eventSchedule ?? [])
const credits = computed(() => rawWork.value?.credits ?? [])
</script>

<template>
  <section class="work-detail">
    <header class="work-detail-header">
      <RouterLink class="work-detail-back" to="/works">Worksへ戻る</RouterLink>
    </header>

    <div v-if="displayWork" class="bento-container work-detail-grid">
      <BentoPanel class="work-detail-hero">
        <div class="media-frame work-detail-media">
          <img
            v-if="displayWork.info.mainVisualUrl"
            :src="displayWork.info.mainVisualUrl"
            :alt="displayWork.info.title"
          />
          <div v-else class="media-placeholder">
            <span class="mono">no image</span>
          </div>
        </div>
        <div class="work-detail-hero-content">
          <p class="mono work-detail-type">{{ displayWork.typeLabel }}</p>
          <h1 class="work-detail-title">{{ displayWork.info.title }}</h1>
          <p class="work-detail-short">{{ displayWork.info.shortDescription }}</p>

          <div v-if="displayWork.info.labels?.length" class="work-detail-labels">
            <StatusLabel v-for="label in displayWork.info.labels" :key="label" :text="label" />
          </div>

          <div class="work-detail-meta">
            <div v-if="displayWork.eventName" class="work-detail-meta-item">
              <span class="mono">event</span>
              <a
                v-if="displayWork.eventUrl"
                :href="displayWork.eventUrl"
                target="_blank"
                rel="noopener"
              >
                {{ displayWork.eventName }}
              </a>
              <span v-else>{{ displayWork.eventName }}</span>
            </div>
            <div class="work-detail-meta-item">
              <span class="mono">schedule</span>
              <span>{{ displayWork.scheduleText }}</span>
            </div>
            <div v-if="displayWork.location" class="work-detail-meta-item">
              <span class="mono">location</span>
              <span>{{ displayWork.location }}</span>
            </div>
            <div v-if="displayWork.teamText" class="work-detail-meta-item">
              <span class="mono">team</span>
              <span>{{ displayWork.teamText }}</span>
            </div>
            <div v-if="displayWork.requiredTimeText" class="work-detail-meta-item">
              <span class="mono">required</span>
              <span>{{ displayWork.requiredTimeText }}</span>
            </div>
            <div v-if="displayWork.timeLimitText" class="work-detail-meta-item">
              <span class="mono">limit</span>
              <span>{{ displayWork.timeLimitText }}</span>
            </div>
          </div>
        </div>
      </BentoPanel>

      <BentoPanel class="work-detail-description">
        <h2 class="mono work-detail-panel-title">story</h2>
        <p class="work-detail-description-text">{{ displayWork.info.description }}</p>
        <p class="work-detail-hashtag">#{{ displayWork.info.hashtag }}</p>
      </BentoPanel>

      <BentoPanel class="work-detail-schedule panel-wide">
        <h2 class="mono work-detail-panel-title">schedule</h2>
        <ul v-if="events.length" class="work-detail-schedule-list">
          <li v-for="(event, index) in events" :key="`${event.eventName}-${index}`">
            <div class="work-detail-schedule-row">
              <span class="mono">event</span>
              <span>{{ event.eventName }}</span>
            </div>
            <div class="work-detail-schedule-row">
              <span class="mono">schedule</span>
              <span>{{ formatSchedule(event) }}</span>
            </div>
            <div v-if="event.location" class="work-detail-schedule-row">
              <span class="mono">location</span>
              <span>{{ event.location }}</span>
            </div>
            <div v-if="event.eventUrl || event.ticketSiteUrl" class="work-detail-schedule-row">
              <span class="mono">link</span>
              <span class="work-detail-schedule-links">
                <a v-if="event.eventUrl" :href="event.eventUrl" target="_blank" rel="noopener">
                  official
                </a>
                <a
                  v-if="event.ticketSiteUrl"
                  :href="event.ticketSiteUrl"
                  target="_blank"
                  rel="noopener"
                >
                  tickets
                </a>
              </span>
            </div>
          </li>
        </ul>
        <p v-else class="work-detail-empty">TBD</p>
      </BentoPanel>

      <BentoPanel class="work-detail-credits panel-wide">
        <h2 class="mono work-detail-panel-title">credits</h2>
        <ul v-if="credits.length" class="work-detail-credits-list">
          <li v-for="credit in credits" :key="credit.role" class="work-detail-credits-row">
            <span class="mono">{{ credit.role }}</span>
            <span>{{ credit.names.join(' / ') }}</span>
          </li>
        </ul>
        <p v-else class="work-detail-empty">TBD</p>
      </BentoPanel>
    </div>

    <div v-else class="work-detail-not-found">
      <p>公演が見つかりません。</p>
      <RouterLink class="work-detail-back" to="/works">Worksへ戻る</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.work-detail {
  display: grid;
  gap: 24px;
}

.work-detail-header {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.work-detail-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 2px;
  border-bottom: 1px solid var(--border);
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.work-detail-back:hover {
  border-color: var(--accent);
}

.work-detail-grid {
  align-items: stretch;
}

.work-detail-hero {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 24px;
  align-items: center;
}

.work-detail-media {
  --media-max-width: 320px;
  --media-max-height: 460px;
  --media-justify: center;
}

.work-detail-hero-content {
  display: grid;
  gap: 12px;
  align-content: start;
}

.work-detail-type {
  margin: 0;
  font-size: 12px;
  color: rgba(26, 26, 26, 0.6);
}

.work-detail-title {
  margin: 0;
  font-size: clamp(26px, 3vw, 40px);
}

.work-detail-short {
  margin: 0;
  color: rgba(26, 26, 26, 0.72);
}

.work-detail-labels {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.work-detail-meta {
  display: grid;
  gap: 10px;
  font-size: 14px;
}

.work-detail-meta-item {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 12px;
}

.work-detail-meta-item a {
  text-decoration: underline;
  text-decoration-color: rgba(26, 26, 26, 0.3);
  text-underline-offset: 4px;
}

.work-detail-description {
  grid-column: 1 / -1;
  display: grid;
  gap: 12px;
}

.work-detail-description-text {
  margin: 0;
  white-space: pre-line;
  color: rgba(26, 26, 26, 0.78);
}

.work-detail-hashtag {
  margin: 0;
  font-size: 14px;
  color: rgba(26, 26, 26, 0.6);
}

.work-detail-panel-title {
  margin: 0;
  font-size: 14px;
}

.work-detail-schedule-list,
.work-detail-credits-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}

.work-detail-schedule-list li {
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: rgba(0, 0, 0, 0.02);
  display: grid;
  gap: 8px;
}

.work-detail-schedule-row,
.work-detail-credits-row {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 12px;
  font-size: 14px;
}

.work-detail-schedule-links {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 12px;
}

.work-detail-schedule-links a {
  text-decoration: underline;
  text-decoration-color: rgba(26, 26, 26, 0.3);
  text-underline-offset: 4px;
}

.work-detail-empty {
  margin: 0;
  font-size: 14px;
  color: rgba(26, 26, 26, 0.6);
}

.work-detail-not-found {
  display: grid;
  gap: 12px;
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

@media (max-width: 960px) {
  .work-detail-hero {
    grid-template-columns: 1fr;
  }

  .work-detail-media {
    --media-max-width: 360px;
  }
}

@media (max-width: 640px) {
  .work-detail-media {
    --media-max-width: 100%;
  }

  .work-detail-meta-item,
  .work-detail-schedule-row,
  .work-detail-credits-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
