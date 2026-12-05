import { defineConfig } from 'astro/config';

// 原点计划官网
// 部署：GitHub Pages（base 视仓库名调整）
export default defineConfig({
  site: 'https://fafu-origin-program.github.io',
  // 部署在 https://fafu-origin-program.github.io/Origin-Program/ 下
  base: '/Origin-Program',
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
