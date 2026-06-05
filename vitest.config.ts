import { fileURLToPath } from 'node:url'
import { mergeConfig } from 'vite'
import { defineConfig as defineConfigVitest } from 'vitest/config'
import viteConfig from './vite.config'

// vite.config.ts の設定と、Vitest 独自の設定をマージする
export default mergeConfig(
  viteConfig,
  defineConfigVitest({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.ts', 'src/**/*.spec.ts'],
      root: fileURLToPath(new URL('./', import.meta.url)), // 必要に応じてルートを設定
    },
  }),
)
