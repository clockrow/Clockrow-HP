<script setup lang="ts">
import type { Work } from './works'

defineProps<{ work: Work; detail?: boolean; featured?: boolean }>()
</script>

<template>
  <img
    class="poster"
    :src="detail ? work.image : (work.cardImage ?? work.image)"
    :alt="
      detail
        ? work.image === '/logo.png'
          ? 'C-lock-rowのロゴ (仮)'
          : work.title + 'のメインビジュアル (仮)'
        : ''
    "
    :loading="detail || featured ? 'eager' : 'lazy'"
    :fetchpriority="featured ? 'high' : 'auto'"
  />
</template>

<style scoped>
.poster {
  display: block;
  width: 100%;
  min-width: 0;
  object-fit: contain;
  aspect-ratio: 16 / 9;
  border-radius: 6px;
}
.detail .poster {
  aspect-ratio: auto;
  max-height: 70vh;
}
</style>
