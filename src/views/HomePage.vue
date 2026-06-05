<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { works } from '@/data/works'
import BentoPanel from '@/components/layout/BentoPanel.vue'
import { formatSchedule, getLatestWork, getPrimaryEvent } from '@/utils/workFormatter'

const latestWork = computed(() => getLatestWork(works))
const latestWorkSchedule = computed(() => formatSchedule(getPrimaryEvent(latestWork.value)))

const newsItems = [
  {
    id: 'news-001',
    date: '2026-05-20',
    text: 'Prototype site is now live for internal review.',
  },
  {
    id: 'news-002',
    date: '2026-05-02',
    text: 'New collaboration briefs are being drafted.',
  },
  {
    id: 'news-003',
    date: '2026-04-18',
    text: 'Recruitment intake opens soon for summer staff.',
  },
]
</script>

<template>
  <section class="bento-container home-bento">
    <BentoPanel class="panel-large hero-panel">
      <div class="media-frame hero-media">
        <img
          v-if="latestWork?.mainVisualUrl"
          :src="latestWork.mainVisualUrl"
          :alt="latestWork.title"
        />
        <div v-else class="media-placeholder">
          <span class="mono">no image</span>
        </div>
      </div>
      <div class="hero-content">
        <p class="mono hero-label">LATEST WORK</p>
        <h2 class="hero-title">
          {{ latestWork?.title ?? 'No works yet' }}
        </h2>
        <p class="hero-desc">
          {{ latestWork?.shortDescription ?? 'New productions will be announced soon.' }}
        </p>
        <p class="hero-meta">
          <span class="mono">SCHEDULE</span>
          {{ latestWorkSchedule }}
        </p>
      </div>
    </BentoPanel>

    <BentoPanel class="panel-about">
      <h3 class="mono panel-title">ABOUT</h3>
      <p class="about-text">
        論理とシステムが交差する。我々はC-lock-row。日常に潜むバグを抽出し、新たな謎へと再構築する制作集団。
      </p>
      <RouterLink class="panel-link mono" to="/about">READ MORE →</RouterLink>
    </BentoPanel>

    <BentoPanel class="panel-works">
      <h3 class="mono panel-title">WORKS</h3>
      <p class="works-text">Past and upcoming puzzle experiences.</p>
      <RouterLink class="panel-link mono" to="/works">VIEW WORKS →</RouterLink>
    </BentoPanel>

    <BentoPanel class="panel-wide">
      <h3 class="mono panel-title">NEWS</h3>
      <ul class="news-list">
        <li v-for="item in newsItems" :key="item.id" class="news-item">
          <span class="mono news-date">{{ item.date }}</span>
          <span class="news-text">{{ item.text }}</span>
        </li>
      </ul>
    </BentoPanel>

    <BentoPanel class="panel-recruit accent-panel">
      <h3 class="mono panel-title">RECRUIT</h3>
      <p>謎制作・エンジニアなど新規メンバーを募集しています。</p>
      <a href="#" class="panel-link mono">JOIN US →</a>
    </BentoPanel>

    <BentoPanel class="panel-contact">
      <h3 class="mono panel-title">CONTACT</h3>
      <p>公演の依頼やお問い合わせはこちらから。</p>
      <a href="#" class="panel-link mono">GET IN TOUCH →</a>
    </BentoPanel>
  </section>
</template>

<style scoped>
.home-bento {
  align-items: stretch;
}

.hero-panel {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 24px;
  align-items: center;
}

.hero-media {
  --media-max-width: 100%;
  --media-max-height: 400px;
  --media-justify: center;
  aspect-ratio: 3/4;
}

.hero-content {
  display: grid;
  gap: 12px;
}

.hero-label {
  font-size: 12px;
  color: var(--accent);
}
.hero-title {
  margin: 0;
  font-size: clamp(24px, 2.8vw, 36px);
  line-height: 1.2;
}
.hero-desc {
  margin: 0;
  color: rgba(26, 26, 26, 0.72);
  font-size: 14px;
}
.hero-meta {
  margin: 0;
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 12px;
}

.panel-title {
  margin: 0 0 12px 0;
  font-size: 14px;
  opacity: 0.5;
}
.panel-link {
  display: inline-block;
  margin-top: auto;
  padding-top: 16px;
  font-size: 12px;
  transition: opacity 0.2s ease;
}
.panel-link:hover {
  opacity: 0.6;
}

.about-text,
.works-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
}

.news-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}
.news-item {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 16px;
  font-size: 14px;
  border-bottom: 1px dashed var(--border);
  padding-bottom: 12px;
}
.news-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.news-date {
  color: rgba(26, 26, 26, 0.6);
  font-size: 12px;
}

.accent-panel {
  background: #111;
  color: #fff;
  border-color: #111;
}
.accent-panel .panel-title {
  color: var(--accent);
  opacity: 1;
}
.accent-panel .panel-link {
  color: var(--accent);
}

@media (max-width: 960px) {
  .hero-panel {
    grid-template-columns: 1fr;
  }
  .hero-media {
    --media-max-height: 320px;
  }
  .news-item {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
