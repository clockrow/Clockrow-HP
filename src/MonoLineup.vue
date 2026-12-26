<script setup lang="ts">
import { atHome, performance } from './works'
import WorkPoster from './WorkPoster.vue'

defineProps<{ showLineup: boolean }>()
</script>

<template>
  <section v-if="showLineup" id="performance">
    <h2>今後の公演</h2>
    <RouterLink class="feature" :to="{ path: '/works/' + performance.id, query: $route.query }">
      <WorkPoster :work="performance" featured />
      <div>
        <div class="metadata">
          <b>{{ performance.status }}</b>
          {{ performance.format }}<span>{{ performance.facts.エリア }}</span>
        </div>
        <h3>{{ performance.title }}</h3>
        <div class="partner">{{ performance.facts.共同制作 }}</div>
        <div class="schedule">{{ performance.facts.開催期間 }}</div>
        <div class="duration">
          {{ performance.facts.プレイ人数 }}　／　{{ performance.facts.所要時間 }}
        </div>
        <p>{{ performance.summary }}</p>
        <span class="feature-link">公演の詳細を見る <span aria-hidden="true">→</span></span>
      </div>
    </RouterLink>
  </section>
  <div id="archive" class="works-link-row">
    <RouterLink class="works-link" :to="{ path: '/works', query: $route.query }">
      これまでの作品を見る <span aria-hidden="true">→</span>
    </RouterLink>
  </div>
  <section v-if="showLineup" id="home-play">
    <h2>自宅で遊べる作品</h2>
    <div class="home-grid">
      <RouterLink
        v-for="work in atHome"
        :key="work.id"
        class="home-item"
        :to="{ path: '/works/' + work.id, query: $route.query }"
      >
        <WorkPoster :work="work" />
        <div class="caption">
          <div class="metadata">
            {{ work.format }}<span>{{ work.facts.所要時間 ?? work.status }}</span>
          </div>
          <h3>{{ work.title }}<span aria-hidden="true">→</span></h3>
          <p>
            {{ work.facts.プレイ人数 ?? work.facts.料金 }}・<span class="guide">{{
              work.guide
            }}</span>
          </p>
        </div>
      </RouterLink>
    </div>
    <div class="out">
      <a href="https://clockrow.github.io/crowd/">Web謎サイト CROWD</a>
      <a href="https://c-lock-row.booth.pm/">公式ショップ BOOTH</a>
    </div>
  </section>
</template>
