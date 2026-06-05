<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <span class="status-label">{{ text }}</span>
</template>

<style scoped>
.status-label {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
</style>
