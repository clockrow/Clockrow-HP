<script setup lang="ts">
import BentoPanel from '@/components/layout/BentoPanel.vue'
</script>

<template>
  <section class="about-page">
    <div class="bento-container">
      <BentoPanel class="panel-large about-hero">
        <h1 class="hero-title mono">LOGIC <br />& SYSTEM</h1>
        <p class="hero-subtitle">日常に潜むバグを抽出し、新たな謎へと再構築する。</p>
      </BentoPanel>

      <BentoPanel class="panel-wide about-concept">
        <h2 class="mono panel-heading">CONCEPT</h2>
        <p>
          C-lock-row（しろくろ）は、論理的なパズルとシステム設計を組み合わせた体験を生み出す謎解き制作集団です。<br />
          「ただ解くだけ」の謎ではなく、世界観に没入できる美しいUI/UXと、驚きのあるギミックを追求しています。
        </p>
      </BentoPanel>

      <BentoPanel class="activity-panel">
        <h3 class="mono activity-title">OFFLINE EVENTS</h3>
        <p class="activity-desc">
          ホール型公演や周遊型など、リアルな場を活かした重厚な謎解きイベントを企画・制作します。
        </p>
      </BentoPanel>

      <BentoPanel class="activity-panel">
        <h3 class="mono activity-title">WEB & SYSTEM</h3>
        <p class="activity-desc">
          モダンなWeb技術を活用したインタラクティブなWeb謎や、独自のシステムを組み込んだオンライン謎解きを開発します。
        </p>
      </BentoPanel>

      <BentoPanel class="panel-wide recruit-section">
        <div class="recruit-content">
          <h2 class="mono panel-heading">RECRUIT</h2>
          <p>
            C-lock-rowでは、共に「バグ」を抽出し、新たな体験を創り出してくれるメンバーを募集しています。<br />
            謎制作・ディレクションはもちろん、Webフロントエンドやシステム開発が得意なエンジニア、デザイナーの方も大歓迎です。
          </p>
          <a href="#" class="action-btn mono">APPLY NOW</a>
        </div>
      </BentoPanel>
    </div>
  </section>
</template>

<style scoped>
.about-page {
  display: grid;
  gap: 24px;
}

.panel-heading {
  margin: 0 0 16px;
  font-size: 14px;
  color: var(--accent);
}

.about-hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #050505;
  color: #fff;
  padding: clamp(24px, 5vw, 48px);
}

.hero-title {
  margin: 0 0 16px;
  font-size: clamp(48px, 8vw, 84px);
  line-height: 1;
  letter-spacing: -0.02em;
}

.hero-subtitle {
  margin: 0;
  font-size: clamp(14px, 2vw, 18px);
  opacity: 0.8;
}

.about-concept {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.about-concept p {
  margin: 0;
  line-height: 2;
}

.activity-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-title {
  margin: 0;
  font-size: 18px;
}

.activity-desc {
  margin: 0;
  font-size: 14px;
  color: rgba(26, 26, 26, 0.72);
  line-height: 1.6;
}

.recruit-section {
  display: flex;
  align-items: center;
  padding: 32px;
  border: 1px dashed var(--border);
  background: transparent;
  box-shadow: none;
}

.recruit-content {
  max-width: 600px;
}

.recruit-content p {
  margin: 0 0 24px;
  line-height: 1.8;
  font-size: 15px;
}

.action-btn {
  display: inline-block;
  padding: 12px 24px;
  background: var(--text);
  color: var(--surface);
  text-decoration: none;
  font-size: 14px;
  border-radius: 4px;
  transition: opacity 0.2s;
}

.action-btn:hover {
  opacity: 0.8;
}
</style>
