<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import type { DisplayWork } from '@/utils/workFormatter'
import StatusLabel from '@/components/ui/StatusLabel.vue'

defineProps<{
  work: DisplayWork
}>()

const isExpanded = ref(false)

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}
</script>

<template>
  <article class="interactive-card" :class="{ 'is-expanded': isExpanded }" @click="toggleExpand">
    <div class="layer-details">
      <div class="details-top-right">
        <h2 class="work-title">{{ work.info.title }}</h2>
        <p class="work-desc">{{ work.info.shortDescription }}</p>
        <div v-if="work.info.labels?.length" class="work-labels">
          <StatusLabel v-for="label in work.info.labels" :key="label" :text="label" />
        </div>
      </div>

      <template v-if="work.eventName">
        <div class="meta-label mono">EVENT</div>
        <div class="meta-value">{{ work.eventName }}</div>
      </template>

      <div class="meta-label mono">SCHEDULE</div>
      <div class="meta-value">{{ work.scheduleText }}</div>

      <template v-if="work.location">
        <div class="meta-label mono">LOCATION</div>
        <div class="meta-value">{{ work.location }}</div>
      </template>

      <template v-if="work.teamText">
        <div class="meta-label mono">TEAM</div>
        <div class="meta-value">{{ work.teamText }}</div>
      </template>

      <template v-if="work.requiredTimeText">
        <div class="meta-label mono">REQUIRED</div>
        <div class="meta-value">{{ work.requiredTimeText }}</div>
      </template>

      <div class="work-action">
        <RouterLink :to="`/works/${work.info.id}`" class="detail-link" @click.stop>
          詳細はこちら
        </RouterLink>
      </div>
    </div>

    <div class="layer-mv">
      <img v-if="work.info.mainVisualUrl" :src="work.info.mainVisualUrl" :alt="work.info.title" />
      <div v-else class="media-placeholder">
        <span class="mono">no image</span>
      </div>

      <div class="mv-overlay">
        <h3 class="overlay-title">{{ work.info.title }}</h3>
        <p class="mono click-hint">CLICK TO REVEAL</p>
      </div>
    </div>
  </article>
</template>

<style scoped>
.interactive-card {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  min-height: 480px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
}

.layer-details {
  position: absolute;
  inset: 0;
  padding: 24px;
  display: grid;
  grid-template-columns: 120px 1fr;
  column-gap: 20px;
  row-gap: 12px;
  align-content: start;
  opacity: 0;
  pointer-events: none;
}

.details-top-right {
  grid-column: 2;
  grid-row: 1;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.work-title {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 24px);
}
.work-desc {
  margin: 0;
  font-size: 13px;
  color: rgba(26, 26, 26, 0.72);
  line-height: 1.6;
}
.work-labels {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.meta-label {
  grid-column: 1;
  font-size: 11px;
  color: rgba(26, 26, 26, 0.6);
  padding-top: 2px;
}

.meta-value {
  grid-column: 2;
  font-size: 13px;
  color: var(--text);
}

.work-action {
  grid-column: 1 / -1;
  text-align: right;
  margin-top: 16px;
  padding-top: 16px;
}

.detail-link {
  font-size: 13px;
  color: var(--text);
  text-decoration: none;
}
.detail-link:hover {
  opacity: 0.6;
}

.layer-mv {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #050505;
  border-radius: var(--radius);
  transition: all 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  z-index: 2;
  overflow: hidden;
}

.layer-mv img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.4s ease;
}

.mv-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 24px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent 50%);
  color: white;
  transition: opacity 0.3s ease;
}

.overlay-title {
  margin: 0 0 8px;
  font-size: 24px;
}
.click-hint {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.1em;
  opacity: 0.8;
}

.interactive-card:not(.is-expanded):hover .layer-mv {
  transform: scale(0.96);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
}

.interactive-card.is-expanded .layer-details {
  opacity: 1;
  pointer-events: auto;
  transition: opacity 0.4s ease 0.3s;
}

.interactive-card.is-expanded .layer-mv {
  top: 24px;
  left: 24px;
  width: 120px;
  height: 120px;
  border-radius: 8px;
  box-shadow: var(--shadow);
}

.interactive-card.is-expanded .mv-overlay {
  opacity: 0;
  pointer-events: none;
}

@media (max-width: 640px) {
  .layer-details {
    grid-template-columns: 90px 1fr;
    column-gap: 16px;
    padding: 16px;
  }

  .interactive-card.is-expanded .layer-mv {
    top: 16px;
    left: 16px;
    width: 90px;
    height: 90px;
  }
}
</style>
