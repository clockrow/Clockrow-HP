<script setup lang="ts">
import { archive } from './works'
</script>

<template>
  <details class="archive">
    <summary>ほかの開催・出展記録<span aria-hidden="true"></span></summary>
    <div class="archive-links">
      <a v-for="record in archive" :key="record.url" :href="record.url">
        <img :src="record.image" alt="" loading="lazy" decoding="async" width="88" height="80" />
        <time :datetime="record.date.replace('.', '-')">{{ record.date }}</time>
        <span>{{ record.format }}</span>
        <strong>{{ record.title }}</strong>
        <span>{{ record.edition }}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  </details>
</template>
