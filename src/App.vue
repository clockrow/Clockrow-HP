<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useDesign } from './design'
import '@fontsource-variable/noto-sans-jp'
import '@fontsource/outfit/latin-700.css'
import './style.css'
import './mono.css'

const route = useRoute()
const open = ref(false)
const design = useDesign()
const sections = [
  ['作品一覧', '/works'],
  ['団体紹介', '/', '#about'],
  ['新歓・入会', '/', '#join'],
  ['お問い合わせ', '/', '#contact'],
] as const
</script>

<template>
  <div
    id="top"
    :class="[design, { still: route.query.motion === 'off' }]"
    @keydown.esc="open = false"
  >
    <header>
      <RouterLink class="brand" :to="{ path: '/', query: route.query }" @click="open = false">
        <span v-if="design === 'mono'" class="wordmark">
          <img src="/logo.png" alt="" width="36" height="36" />C-lock-row
        </span>
        <span v-else class="wordmark" aria-label="C-lock-row"
          >C-l<img src="/clock.svg" alt="o" />ck-row</span
        >
        <span class="tagline">東京科学大学 謎解き制作集団</span>
      </RouterLink>
      <button
        v-if="design !== 'cards'"
        type="button"
        aria-controls="links"
        :aria-expanded="open"
        class="menu"
        aria-label="メニュー"
        @click="open = !open"
      >
        <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
          <path :d="open ? 'M4 4L20 20M4 20L20 4' : 'M1 8H23M1 16H23'" />
        </svg>
      </button>
      <nav id="links" :class="{ open }" aria-label="メイン">
        <RouterLink
          v-for="[label, path, hash] in sections"
          :key="label"
          :to="{ path, query: route.query, hash }"
          @click="open = false"
          >{{ label }}</RouterLink
        >
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
    <footer><small>© C-lock-row</small><a href="#top">ページ上部へ　↑</a></footer>
  </div>
</template>
