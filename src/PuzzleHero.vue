<script setup lang="ts">
const blocks = []
for (let z = 0; z < 3; z++) {
  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 3; y++) {
      const lifted = x === 2 && y === 0 && z === 2
      const loose = x === 0 && y === 2 && z === 1
      blocks.push({
        x: 210 + (x - y) * 42 + (lifted ? 54 : loose ? -60 : 0),
        y: 155 + (x + y - 2) * 24 - (z - 1) * 48 + (lifted ? -38 : loose ? 22 : 0),
        piece: lifted ? 'lifted' : loose ? 'loose' : '',
      })
    }
  }
}
</script>

<template>
  <div class="intro">
    <div>
      <h1>日常に、<span>謎</span>を。</h1>
      <p>
        東京科学大学の学生を中心に活動する<br class="intro-break" />謎解き制作集団 C-lock-row
        です。<br />公演や展示、街歩き、Web謎を作っています。
      </p>
      <div class="intro-actions">
        <RouterLink :to="{ query: $route.query, hash: '#performance' }"
          >今後の公演<span aria-hidden="true">↓</span></RouterLink
        >
        <RouterLink :to="{ query: $route.query, hash: '#home-play' }"
          >自宅で遊ぶ<span aria-hidden="true">↓</span></RouterLink
        >
      </div>
    </div>
    <svg viewBox="0 0 420 360" aria-hidden="true">
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1" fill="#ccc" />
        </pattern>
      </defs>
      <rect x="0" y="26" width="420" height="308" fill="url(#dots)" />
      <g stroke="currentColor" stroke-width="2" stroke-linejoin="round">
        <g v-for="(block, i) in blocks" :key="i" :transform="`translate(${block.x} ${block.y})`">
          <g :class="block.piece" fill="white">
            <path d="M0 -24 42 0 0 24 -42 0Z" />
            <path d="M-42 0 0 24V72L-42 48Z" />
            <path d="M42 0 0 24V72L42 48Z" fill="currentColor" stroke="#fff" stroke-width="1" />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>
