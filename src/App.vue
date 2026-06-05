<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="site-brand">
        <span class="mono">C-lock-row</span>
        <span class="site-tag">official website</span>
      </div>
      <nav class="site-nav">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/works">Works</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </header>
    <main class="page">
      <RouterView />
    </main>
  </div>
</template>
