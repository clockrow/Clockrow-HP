<script setup lang="ts">
import PuzzleHero from './PuzzleHero.vue'
import { computed } from 'vue'
import { useDesign } from './design'
import MonoLineup from './MonoLineup.vue'

const design = useDesign()
const mono = computed(() => design.value === 'mono')
const social = 'https://x.com/C_lock_row'
</script>

<template>
  <PuzzleHero v-if="mono" />
  <h1 v-else class="sr-only">C-lock-row｜東京科学大学 謎解き制作集団 (仮)</h1>
  <div id="works">
    <MonoLineup :show-lineup="mono" />
  </div>
  <section id="about">
    <h2><span>団体紹介 (仮)</span></h2>
    <div>
      <p>
        C-lock-row（シーロックロー）は、東京科学大学の学生を中心に活動する謎解き制作集団です。
        (仮)<br />公演や展示、街を巡る謎解き、Web謎や持ち帰り謎を制作しています。 (仮)
      </p>
      <p v-if="mono">
        大岡山のまちを歩く「飛びまち」や、工大祭実行委員会とのキャンパス周遊企画など、地域や学内の団体とも謎解きを作っています。
        (仮)
      </p>
      <div class="out">
        <a v-if="mono" href="https://note.com/oooshirumachi/n/ne2085e0e35ae">大岡山での活動 (仮)</a>
        <a v-if="!mono" href="https://clockrow.github.io/crowd/">Web謎を遊ぶ（CROWD） (仮)</a>
        <a href="https://note.com/c_lock_row">解説記事（note・ネタバレあり） (仮)</a>
        <a :href="social">最新情報（公式X） (仮)</a>
      </div>
    </div>
  </section>
  <section id="join">
    <h2><span>新歓・入会案内 (仮)</span></h2>
    <div>
      <p>
        大学から謎解きを始めたメンバーもいます。作品を作ったり、公演を運営したり、仲間と一緒に謎解きイベントに参加したりしています。
        (仮)<br />募集時期や入会条件は、公式Xの最新の案内をご確認ください。 (仮)
      </p>
      <div class="out"><a :href="social">公式Xを見る (仮)</a></div>
    </div>
  </section>
  <section id="contact">
    <h2><span>お問い合わせ (仮)</span></h2>
    <div>
      <p>
        作品についてのご質問には、作品名と参加日をお書きください。チケットについては、各公演の主催者や販売元にお問い合わせください。
        (仮)<br />制作や取材のご相談の際は、企画の概要とご希望の時期をお知らせください。 (仮)
      </p>
      <div class="out">
        <a :href="social">公式Xを見る (仮)</a
        ><a v-if="mono" href="https://c-lock-row.booth.pm/"
          >通販に関するお問い合わせ（BOOTH） (仮)</a
        >
      </div>
    </div>
  </section>
</template>
